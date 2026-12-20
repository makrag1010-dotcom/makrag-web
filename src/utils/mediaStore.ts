import type { MediaAssetRecord } from '../types';

const DB_NAME = 'makrageh_media_db';
const DB_VERSION = 1;
const STORE_NAME = 'assets';
const FALLBACK_KEY = 'makrageh_media_fallback_v1';

// In-memory cache so synchronous lookups remain fast across renders
const memoryCache = new Map<string, MediaAssetRecord>();

function hasIndexedDB(): boolean {
  return typeof window !== 'undefined' && typeof window.indexedDB !== 'undefined';
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('IndexedDB failed'));
  });
}

function readFallbackMap(): Record<string, MediaAssetRecord> {
  try {
    const raw = window.localStorage.getItem(FALLBACK_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, MediaAssetRecord>;
  } catch {
    return {};
  }
}

function writeFallbackMap(map: Record<string, MediaAssetRecord>): void {
  try {
    window.localStorage.setItem(FALLBACK_KEY, JSON.stringify(map));
  } catch {
    // Quota exceeded: keep in memoryCache safely without throwing
  }
}

export async function loadAllMediaAssets(): Promise<Record<string, MediaAssetRecord>> {
  const result: Record<string, MediaAssetRecord> = {};
  if (typeof window === 'undefined') return result;

  if (hasIndexedDB()) {
    try {
      const db = await openDatabase();
      const records = await new Promise<MediaAssetRecord[]>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.getAll();
        req.onsuccess = () => resolve((req.result as MediaAssetRecord[]) ?? []);
        req.onerror = () => reject(req.error);
      });
      db.close();
      for (const rec of records) {
        if (rec?.id) {
          result[rec.id] = rec;
          memoryCache.set(rec.id, rec);
        }
      }
      return result;
    } catch {
      // Fall through to safe localStorage/memory fallback
    }
  }

  const fallback = readFallbackMap();
  for (const [id, rec] of Object.entries(fallback)) {
    result[id] = rec;
    memoryCache.set(id, rec);
  }
  return result;
}

export async function saveMediaAsset(record: MediaAssetRecord): Promise<void> {
  memoryCache.set(record.id, record);
  if (typeof window === 'undefined') return;

  if (hasIndexedDB()) {
    try {
      const db = await openDatabase();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        store.put(record);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      db.close();
      return;
    } catch {
      // Fall back cleanly
    }
  }

  const fallback = readFallbackMap();
  fallback[record.id] = record;
  writeFallbackMap(fallback);
}

export async function deleteMediaAsset(id: string): Promise<void> {
  memoryCache.delete(id);
  if (typeof window === 'undefined') return;

  if (hasIndexedDB()) {
    try {
      const db = await openDatabase();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        store.delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      db.close();
      return;
    } catch {
      // Fall back cleanly
    }
  }

  const fallback = readFallbackMap();
  delete fallback[id];
  writeFallbackMap(fallback);
}

export async function clearAllMediaAssets(): Promise<void> {
  memoryCache.clear();
  if (typeof window === 'undefined') return;

  if (hasIndexedDB()) {
    try {
      const db = await openDatabase();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        store.clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      db.close();
    } catch {
      // Ignore cleanup errors
    }
  }

  try {
    window.localStorage.removeItem(FALLBACK_KEY);
  } catch {
    // Ignore
  }
}

export async function bulkRestoreMediaAssets(
  assets: Record<string, MediaAssetRecord>,
): Promise<void> {
  for (const record of Object.values(assets)) {
    if (record?.id && record?.dataUrl) {
      await saveMediaAsset(record);
    }
  }
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(reader.error ?? new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

function compressImageViaCanvas(
  dataUrl: string,
  maxWidth: number,
  quality: number,
  outputMime: string,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const scale = img.width > maxWidth ? maxWidth / img.width : 1;
      const width = Math.max(1, Math.round(img.width * scale));
      const height = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(dataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      try {
        resolve(canvas.toDataURL(outputMime, quality));
      } catch {
        resolve(dataUrl);
      }
    };
    img.onerror = () => reject(new Error('Image decode failed'));
    img.src = dataUrl;
  });
}

export async function processUploadedImage(
  file: File,
  options: { compress?: boolean; maxWidth?: number; quality?: number } = {},
): Promise<MediaAssetRecord> {
  const { compress = true, maxWidth = 1400, quality = 0.82 } = options;
  const rawDataUrl = await fileToDataUrl(file);
  const isSvg = file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg');

  let finalDataUrl = rawDataUrl;
  let finalMime = file.type || 'image/png';

  if (compress && !isSvg && file.type.startsWith('image/')) {
    try {
      // Preserve PNG alpha for logos or compress photos as WebP
      const isTransparentType = file.type === 'image/png' || file.type === 'image/webp';
      const targetMime = isTransparentType ? 'image/webp' : 'image/jpeg';
      const compressed = await compressImageViaCanvas(
        rawDataUrl,
        maxWidth,
        quality,
        targetMime,
      );
      if (compressed.length < rawDataUrl.length) {
        finalDataUrl = compressed;
        finalMime = targetMime;
      }
    } catch {
      finalDataUrl = rawDataUrl;
    }
  }

  const approxBytes = Math.round((finalDataUrl.length * 3) / 4);
  const record: MediaAssetRecord = {
    id: `media-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    name: file.name,
    mimeType: finalMime,
    dataUrl: finalDataUrl,
    sizeBytes: approxBytes,
    createdAt: new Date().toISOString(),
  };

  await saveMediaAsset(record);
  return record;
}

export function resolveBaseAssetUrl(
  rawUrl: string | undefined,
  baseUrl?: string,
): string {
  const trimmed = rawUrl?.trim() ?? '';
  if (!trimmed) return '';
  if (trimmed.startsWith('/src/assets/')) {
    const resolvedBase =
      baseUrl ??
      (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL
        ? import.meta.env.BASE_URL
        : './');
    const normalizedBase = resolvedBase.endsWith('/')
      ? resolvedBase
      : `${resolvedBase}/`;
    return `${normalizedBase}${trimmed.slice(1)}`;
  }
  return trimmed;
}

export function resolveMediaSrc(
  mediaMap: Record<string, MediaAssetRecord>,
  mediaId?: string,
  fallbackUrl?: string,
): string {
  if (mediaId && mediaMap[mediaId]?.dataUrl) {
    return mediaMap[mediaId].dataUrl;
  }
  return resolveBaseAssetUrl(fallbackUrl);
}
