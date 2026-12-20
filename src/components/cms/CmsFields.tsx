import { useRef, useState } from 'react';
import { Loader2, Trash2, Upload } from 'lucide-react';
import type { Language, LocalizedText, MediaAssetRecord } from '../../types';
import { formatBytes, t } from '../../utils/portfolioLogic';

interface BilingualFieldProps {
  label: string;
  value: LocalizedText;
  onChange: (next: LocalizedText) => void;
  multiline?: boolean;
  rows?: number;
}

export function BilingualField({
  label,
  value,
  onChange,
  multiline = false,
  rows = 2,
}: BilingualFieldProps) {
  const inputClass =
    'w-full px-3 py-2 text-sm rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-white dark:bg-[#09090B] text-[#0D0E11] dark:text-[#F4F4F5] focus:outline-none focus:ring-2 focus:ring-[#2563EB]';

  return (
    <div className="space-y-1.5">
      <p className="text-xs font-semibold text-[#0D0E11] dark:text-[#F4F4F5]">
        {label}
      </p>
      <div className="grid sm:grid-cols-2 gap-2.5 min-w-0">
        <div className="min-w-0">
          <span
            dir="rtl"
            className="block text-[11px] text-[#71717A] dark:text-[#A1A1AA] mb-1 text-start"
          >
            العربية (AR)
          </span>
          {multiline ? (
            <textarea
              rows={rows}
              dir="rtl"
              value={value.ar}
              onChange={(e) => onChange({ ...value, ar: e.target.value })}
              className={`${inputClass} resize-y`}
            />
          ) : (
            <input
              type="text"
              dir="rtl"
              value={value.ar}
              onChange={(e) => onChange({ ...value, ar: e.target.value })}
              className={inputClass}
            />
          )}
        </div>
        <div className="min-w-0">
          <span
            dir="ltr"
            className="block text-[11px] text-[#71717A] dark:text-[#A1A1AA] mb-1 text-start"
          >
            English (EN)
          </span>
          {multiline ? (
            <textarea
              rows={rows}
              dir="ltr"
              value={value.en}
              onChange={(e) => onChange({ ...value, en: e.target.value })}
              className={`${inputClass} resize-y`}
            />
          ) : (
            <input
              type="text"
              dir="ltr"
              value={value.en}
              onChange={(e) => onChange({ ...value, en: e.target.value })}
              className={inputClass}
            />
          )}
        </div>
      </div>
    </div>
  );
}

interface MediaUploadControlProps {
  label: string;
  lang: Language;
  previewSrc: string;
  urlValue: string;
  mediaId?: string;
  mediaMap: Record<string, MediaAssetRecord>;
  accept?: string;
  compress: boolean;
  onUploadFile: (file: File) => Promise<void>;
  onUrlChange: (url: string) => void;
  onClearMedia: () => void;
}

export function MediaUploadControl({
  label,
  lang,
  previewSrc,
  urlValue,
  mediaId,
  mediaMap,
  accept = 'image/png,image/jpeg,image/webp,image/svg+xml',
  compress,
  onUploadFile,
  onUrlChange,
  onClearMedia,
}: MediaUploadControlProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const storedAsset = mediaId ? mediaMap[mediaId] : undefined;

  const handleFileChange = async (file: File | undefined) => {
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      await onUploadFile(file);
    } catch {
      setError(
        lang === 'ar' ? 'تعذّر قراءة أو حفظ الملف.' : 'Failed to process file.',
      );
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="p-3.5 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-[#F8F8F6] dark:bg-[#111114] space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#0D0E11] dark:text-[#F4F4F5]">
          {label}
        </span>
        {storedAsset && (
          <span className="text-[11px] text-[#71717A] dark:text-[#A1A1AA] tabular-nums">
            {t({ ar: 'محفوظ محلياً', en: 'Stored locally' }, lang)} ·{' '}
            {formatBytes(storedAsset.sizeBytes)}
          </span>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="w-20 h-16 rounded-lg overflow-hidden border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#09090B] flex items-center justify-center shrink-0">
          {previewSrc ? (
            <img
              src={previewSrc}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          ) : (
            <span className="text-[10px] text-[#71717A]">
              {lang === 'ar' ? 'بدون صورة' : 'No image'}
            </span>
          )}
        </div>

        <div className="flex-1 w-full space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept={accept}
              className="hidden"
              onChange={(e) => void handleFileChange(e.target.files?.[0])}
            />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D0E11] dark:bg-[#F4F4F5] text-white dark:text-[#09090B] text-xs font-semibold cursor-pointer disabled:opacity-60"
            >
              {uploading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>
                {lang === 'ar'
                  ? compress
                    ? 'رفع وضغط ملف'
                    : 'رفع ملف من الجهاز'
                  : compress
                    ? 'Upload & Compress'
                    : 'Upload File'}
              </span>
            </button>

            {(mediaId || urlValue) && (
              <button
                type="button"
                onClick={onClearMedia}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'ar' ? 'إزالة' : 'Clear'}</span>
              </button>
            )}
          </div>

          <input
            type="url"
            dir="ltr"
            value={urlValue}
            onChange={(e) => onUrlChange(e.target.value)}
            placeholder={
              lang === 'ar'
                ? 'أو الصق رابط صورة خارجي (https://...)'
                : 'Or paste external image URL (https://...)'
            }
            className="w-full px-3 py-1.5 text-xs rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-white dark:bg-[#09090B] text-[#0D0E11] dark:text-[#F4F4F5] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
          />
          {error && (
            <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
          )}
        </div>
      </div>
    </div>
  );
}
