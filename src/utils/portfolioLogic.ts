import type {
  ExportBundle,
  Language,
  LocalizedText,
  MediaAssetRecord,
  PortfolioData,
  ProjectItem,
  SectionConfig,
} from '../types';
import { DEFAULT_PORTFOLIO_DATA } from '../data/defaultData';
import { normalizeThemeConfig } from './themeEngine';

export function t(value: LocalizedText | undefined, lang: Language): string {
  if (!value) return '';
  const primary = value[lang]?.trim();
  if (primary) return primary;
  const fallback = lang === 'ar' ? value.en : value.ar;
  return fallback?.trim() ?? '';
}

export function moveSection(
  sections: SectionConfig[],
  index: number,
  direction: 'up' | 'down',
): SectionConfig[] {
  const target = direction === 'up' ? index - 1 : index + 1;
  if (index < 0 || index >= sections.length) return sections;
  if (target < 0 || target >= sections.length) return sections;
  const copy = [...sections];
  const [moved] = copy.splice(index, 1);
  copy.splice(target, 0, moved);
  return copy;
}

export function toggleSectionVisibility(
  sections: SectionConfig[],
  sectionId: SectionConfig['id'],
): SectionConfig[] {
  return sections.map((section) =>
    section.id === sectionId ? { ...section, visible: !section.visible } : section,
  );
}

export function filterProjects(
  projects: ProjectItem[],
  categoryKey: string,
): ProjectItem[] {
  if (!categoryKey || categoryKey === 'all') return projects;
  return projects.filter((project) => project.categoryKey === categoryKey);
}

export function safeUrl(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('/') || trimmed.startsWith('./')) return trimmed;
  if (trimmed.startsWith('data:image/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      parsed.protocol === 'mailto:'
    ) {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function parseVideoEmbedUrl(raw: string | undefined): string | null {
  const cleaned = safeUrl(raw);
  if (!cleaned || cleaned.startsWith('/')) return null;
  try {
    const url = new URL(cleaned);
    const host = url.hostname.replace(/^www\./, '');
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const v = url.searchParams.get('v');
      if (v && /^[\w-]{6,}$/.test(v)) {
        return `https://www.youtube.com/embed/${v}`;
      }
      const match = url.pathname.match(/^\/(embed|shorts)\/([\w-]{6,})/);
      if (match) return `https://www.youtube.com/embed/${match[2]}`;
    }
    if (host === 'youtu.be') {
      const id = url.pathname.replace(/^\//, '').split('/')[0];
      if (id && /^[\w-]{6,}$/.test(id)) {
        return `https://www.youtube.com/embed/${id}`;
      }
    }
    if (host === 'vimeo.com') {
      const id = url.pathname.replace(/^\//, '').split('/')[0];
      if (id && /^\d+$/.test(id)) {
        return `https://player.vimeo.com/video/${id}`;
      }
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Simple deterministic string hash for optional client-side CMS passcode gate.
 * Note: Client-side lock is a light editing safeguard, not server authentication.
 */
export function hashPasscode(code: string): string {
  const normalized = `makrageh::${code.trim()}`;
  let h = 2166136261;
  for (let i = 0; i < normalized.length; i += 1) {
    h ^= normalized.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `hash_${(h >>> 0).toString(10)}`;
}

export function verifyPasscode(input: string, storedHash: string): boolean {
  if (!input.trim()) return false;
  return hashPasscode(input) === storedHash;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<'name' | 'email' | 'serviceKey' | 'message', string>>;
}

export function validateContactForm(
  values: { name: string; email: string; serviceKey: string; message: string },
  lang: Language,
): ContactValidationResult {
  const errors: ContactValidationResult['errors'] = {};
  if (values.name.trim().length < 2) {
    errors.name =
      lang === 'ar' ? 'يرجى إدخال الاسم الكامل.' : 'Please enter your name.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(values.email.trim())) {
    errors.email =
      lang === 'ar'
        ? 'يرجى إدخال بريد إلكتروني صحيح.'
        : 'Please enter a valid email address.';
  }
  if (!values.serviceKey.trim()) {
    errors.serviceKey =
      lang === 'ar' ? 'يرجى اختيار الخدمة المطلوبة.' : 'Please choose a service.';
  }
  if (values.message.trim().length < 10) {
    errors.message =
      lang === 'ar'
        ? 'يرجى كتابة وصف مختصر لا يقل عن 10 أحرف.'
        : 'Please write at least 10 characters about your project.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function buildWhatsappLink(phone: string, text: string): string {
  const digits = phone.replace(/[^\d]/g, '');
  if (!digits) return '#';
  const query = text.trim() ? `?text=${encodeURIComponent(text.trim())}` : '';
  return `https://wa.me/${digits}${query}`;
}

export function createCategorySlug(label: string, existingKeys: string[]): string {
  const base =
    label
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'category';
  if (!existingKeys.includes(base)) return base;
  let counter = 2;
  while (existingKeys.includes(`${base}-${counter}`)) {
    counter += 1;
  }
  return `${base}-${counter}`;
}

export function normalizePortfolioData(raw: unknown): PortfolioData {
  if (!raw || typeof raw !== 'object') {
    return structuredClone(DEFAULT_PORTFOLIO_DATA);
  }
  const candidate = raw as Partial<PortfolioData>;
  const defaults = structuredClone(DEFAULT_PORTFOLIO_DATA);

  const sections =
    Array.isArray(candidate.sections) && candidate.sections.length > 0
      ? candidate.sections.filter((s) => s && typeof s.id === 'string')
      : defaults.sections;

  // Ensure every canonical section exists even when importing older backups.
  // Insert newly introduced 'about' right after 'hero' without disturbing existing order.
  const existingIds = new Set(sections.map((s) => s.id));
  const mergedSections = [...sections];
  for (const defSec of defaults.sections) {
    if (!existingIds.has(defSec.id)) {
      if (defSec.id === 'about') {
        const heroIdx = mergedSections.findIndex((s) => s.id === 'hero');
        if (heroIdx >= 0) {
          mergedSections.splice(heroIdx + 1, 0, defSec);
        } else {
          mergedSections.unshift(defSec);
        }
      } else {
        mergedSections.push(defSec);
      }
    }
  }

  const rawAvatarSize = Number(candidate.about?.avatarSize);
  const defaultAbout = defaults.about!;

  return {
    version: typeof candidate.version === 'number' ? candidate.version : defaults.version,
    updatedAt:
      typeof candidate.updatedAt === 'string'
        ? candidate.updatedAt
        : new Date().toISOString(),
    identity: {
      ...defaults.identity,
      ...(candidate.identity ?? {}),
    },
    hero: {
      ...defaults.hero,
      ...(candidate.hero ?? {}),
      stats:
        Array.isArray(candidate.hero?.stats) && candidate.hero.stats.length > 0
          ? candidate.hero.stats
          : defaults.hero.stats,
    },
    about: {
      ...defaultAbout,
      ...(candidate.about ?? {}),
      avatarSize: Number.isFinite(rawAvatarSize)
        ? Math.min(320, Math.max(110, rawAvatarSize))
        : defaultAbout.avatarSize,
      facts:
        Array.isArray(candidate.about?.facts) && candidate.about.facts.length > 0
          ? candidate.about.facts
          : defaultAbout.facts,
    },
    sections: mergedSections,
    categories:
      Array.isArray(candidate.categories) && candidate.categories.length > 0
        ? candidate.categories
        : defaults.categories,
    clients: Array.isArray(candidate.clients) ? candidate.clients : defaults.clients,
    services:
      Array.isArray(candidate.services) && candidate.services.length > 0
        ? candidate.services
        : defaults.services,
    projects: Array.isArray(candidate.projects) ? candidate.projects : defaults.projects,
    process:
      Array.isArray(candidate.process) && candidate.process.length > 0
        ? candidate.process
        : defaults.process,
    contact: {
      ...defaults.contact,
      ...(candidate.contact ?? {}),
      whatsappButtonLabel:
        candidate.contact?.whatsappButtonLabel ?? defaults.contact.whatsappButtonLabel,
      whatsappMessage:
        candidate.contact?.whatsappMessage ?? defaults.contact.whatsappMessage,
      socialLinks: Array.isArray(candidate.contact?.socialLinks)
        ? candidate.contact.socialLinks
        : defaults.contact.socialLinks,
    },
    security: {
      passcodeEnabled: Boolean(candidate.security?.passcodeEnabled),
      passcodeHash:
        typeof candidate.security?.passcodeHash === 'string' &&
        candidate.security.passcodeHash.startsWith('hash_')
          ? candidate.security.passcodeHash
          : defaults.security.passcodeHash,
    },
    theme: normalizeThemeConfig(candidate.theme),
  };
}

export function createExportBundle(
  data: PortfolioData,
  media: Record<string, MediaAssetRecord>,
): ExportBundle {
  return {
    format: 'makrageh-portfolio-backup',
    version: 1,
    exportedAt: new Date().toISOString(),
    data,
    media,
  };
}

export function parseImportBundle(rawJson: string): {
  ok: true;
  data: PortfolioData;
  media: Record<string, MediaAssetRecord>;
} | {
  ok: false;
  error: string;
} {
  try {
    const parsed = JSON.parse(rawJson) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: 'Invalid JSON object.' };
    }
    if (parsed.format === 'makrageh-portfolio-backup' && parsed.data) {
      const media =
        parsed.media && typeof parsed.media === 'object'
          ? (parsed.media as Record<string, MediaAssetRecord>)
          : {};
      return {
        ok: true,
        data: normalizePortfolioData(parsed.data),
        media,
      };
    }
    // Also support direct PortfolioData JSON imports gracefully
    if (parsed.identity || parsed.services || parsed.projects) {
      return {
        ok: true,
        data: normalizePortfolioData(parsed),
        media: {},
      };
    }
    return { ok: false, error: 'Unrecognized backup format.' };
  } catch {
    return { ok: false, error: 'Could not parse JSON file.' };
  }
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
