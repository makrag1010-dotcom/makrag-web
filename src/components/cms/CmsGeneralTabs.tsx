import { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Download,
  Eye,
  EyeOff,
  KeyRound,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import type {
  ContactSubmission,
  Language,
  MediaAssetRecord,
  PortfolioData,
} from '../../types';
import {
  createExportBundle,
  formatBytes,
  hashPasscode,
  makeId,
  moveSection,
  parseImportBundle,
  t,
  toggleSectionVisibility,
} from '../../utils/portfolioLogic';
import {
  bulkRestoreMediaAssets,
  clearAllMediaAssets,
  deleteMediaAsset,
  processUploadedImage,
  resolveMediaSrc,
} from '../../utils/mediaStore';
import { BilingualField, MediaUploadControl } from './CmsFields';

interface TabProps {
  data: PortfolioData;
  mediaMap: Record<string, MediaAssetRecord>;
  lang: Language;
  compressUploads: boolean;
  onUpdateData: (next: PortfolioData) => void;
  onMediaAdded: (record: MediaAssetRecord) => void;
  onMediaRemoved: (id: string) => void;
  onReplaceAllMedia: (nextMap: Record<string, MediaAssetRecord>) => void;
  onNotify: (msg: string) => void;
}

export function IdentityHeroTab({
  data,
  mediaMap,
  lang,
  compressUploads,
  onUpdateData,
  onMediaAdded,
  onMediaRemoved,
}: TabProps) {
  const logoSrc = resolveMediaSrc(
    mediaMap,
    data.identity.logoMediaId,
    data.identity.logoUrl,
  );

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h3 className="font-display text-base font-bold">
          {lang === 'ar' ? 'هوية الموقع والشعار' : 'Site Identity & Logo'}
        </h3>

        <div>
          <label className="block text-xs font-semibold mb-1.5">
            {lang === 'ar' ? 'اسم العلامة (النص البديل للشعار)' : 'Brand Name (Wordmark fallback)'}
          </label>
          <input
            type="text"
            value={data.identity.brandName}
            onChange={(e) =>
              onUpdateData({
                ...data,
                identity: { ...data.identity, brandName: e.target.value },
              })
            }
            className="w-full px-3 py-2 text-sm rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-white dark:bg-[#09090B]"
          />
        </div>

        <MediaUploadControl
          label={lang === 'ar' ? 'شعار الموقع (PNG / SVG / WEBP)' : 'Site Logo (PNG / SVG / WEBP)'}
          lang={lang}
          previewSrc={logoSrc}
          urlValue={data.identity.logoUrl ?? ''}
          mediaId={data.identity.logoMediaId}
          mediaMap={mediaMap}
          compress={compressUploads}
          onUploadFile={async (file) => {
            const asset = await processUploadedImage(file, {
              compress: compressUploads,
              maxWidth: 600,
              quality: 0.9,
            });
            onMediaAdded(asset);
            onUpdateData({
              ...data,
              identity: { ...data.identity, logoMediaId: asset.id },
            });
          }}
          onUrlChange={(url) =>
            onUpdateData({
              ...data,
              identity: { ...data.identity, logoUrl: url, logoMediaId: undefined },
            })
          }
          onClearMedia={() => {
            if (data.identity.logoMediaId) {
              void deleteMediaAsset(data.identity.logoMediaId);
              onMediaRemoved(data.identity.logoMediaId);
            }
            onUpdateData({
              ...data,
              identity: { ...data.identity, logoMediaId: undefined, logoUrl: '' },
            });
          }}
        />

        <BilingualField
          label={lang === 'ar' ? 'الوصف المختصر (الفوتر)' : 'Studio Tagline (Footer)'}
          value={data.identity.tagline}
          onChange={(tagline) =>
            onUpdateData({ ...data, identity: { ...data.identity, tagline } })
          }
        />

        <BilingualField
          label={lang === 'ar' ? 'الموقع الجغرافي' : 'Location'}
          value={data.identity.location}
          onChange={(location) =>
            onUpdateData({ ...data, identity: { ...data.identity, location } })
          }
        />

        <BilingualField
          label={lang === 'ar' ? 'حقوق النشر' : 'Copyright Notice'}
          value={data.identity.copyright}
          onChange={(copyright) =>
            onUpdateData({ ...data, identity: { ...data.identity, copyright } })
          }
        />
      </div>

      <div className="pt-6 border-t border-[#E4E4E7] dark:border-[#27272A] space-y-4">
        <h3 className="font-display text-base font-bold">
          {lang === 'ar' ? 'نصوص الواجهة الرئيسية (Hero)' : 'Hero Content'}
        </h3>

        <BilingualField
          label={lang === 'ar' ? 'سطر التمهيد' : 'Kicker'}
          value={data.hero.kicker}
          onChange={(kicker) =>
            onUpdateData({ ...data, hero: { ...data.hero, kicker } })
          }
        />
        <BilingualField
          label={lang === 'ar' ? 'العنوان الرئيسي' : 'Headline'}
          value={data.hero.headline}
          multiline
          rows={2}
          onChange={(headline) =>
            onUpdateData({ ...data, hero: { ...data.hero, headline } })
          }
        />
        <BilingualField
          label={lang === 'ar' ? 'النبذة التعريفية' : 'Subtitle'}
          value={data.hero.subtitle}
          multiline
          rows={3}
          onChange={(subtitle) =>
            onUpdateData({ ...data, hero: { ...data.hero, subtitle } })
          }
        />
        <BilingualField
          label={lang === 'ar' ? 'الزر الأساسي' : 'Primary Button'}
          value={data.hero.primaryCta}
          onChange={(primaryCta) =>
            onUpdateData({ ...data, hero: { ...data.hero, primaryCta } })
          }
        />
        <BilingualField
          label={lang === 'ar' ? 'الزر الثانوي' : 'Secondary Button'}
          value={data.hero.secondaryCta}
          onChange={(secondaryCta) =>
            onUpdateData({ ...data, hero: { ...data.hero, secondaryCta } })
          }
        />

        <div className="space-y-3 pt-2">
          <p className="text-xs font-semibold">
            {lang === 'ar' ? 'الإحصاءات الأربعة' : 'Hero Stats (4 Columns)'}
          </p>
          {data.hero.stats.map((stat, idx) => (
            <div
              key={stat.id}
              className="p-3 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] space-y-2"
            >
              <input
                type="text"
                dir="ltr"
                value={stat.value}
                onChange={(e) => {
                  const nextStats = [...data.hero.stats];
                  nextStats[idx] = { ...stat, value: e.target.value };
                  onUpdateData({ ...data, hero: { ...data.hero, stats: nextStats } });
                }}
                className="w-32 px-2.5 py-1.5 text-sm font-bold rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-white dark:bg-[#09090B] tabular-nums"
              />
              <BilingualField
                label={lang === 'ar' ? 'وصف الرقم' : 'Label'}
                value={stat.label}
                onChange={(label) => {
                  const nextStats = [...data.hero.stats];
                  nextStats[idx] = { ...stat, label };
                  onUpdateData({ ...data, hero: { ...data.hero, stats: nextStats } });
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SectionsOrderTab({
  data,
  lang,
  onUpdateData,
}: Pick<TabProps, 'data' | 'lang' | 'onUpdateData'>) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-display text-base font-bold">
          {lang === 'ar' ? 'ترتيب وإظهار الأقسام' : 'Section Order & Visibility'}
        </h3>
        <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-1">
          {lang === 'ar'
            ? 'حرّك أي قسم لأعلى أو لأسفل أو قم بإخفائه من الصفحة الرئيسية فوراً.'
            : 'Move any section up or down or toggle its visibility live on the portfolio.'}
        </p>
      </div>

      <div className="space-y-2.5">
        {data.sections.map((section, idx) => (
          <div
            key={section.id}
            className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 ${
              section.visible
                ? 'border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#09090B]'
                : 'border-dashed border-[#D4D4D8] dark:border-[#3F3F46] bg-[#F4F4F2] dark:bg-[#18181B]/60 opacity-75'
            }`}
          >
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate">
                {t(section.label, lang)}
              </p>
              <p className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
                {section.visible
                  ? lang === 'ar'
                    ? 'ظاهر في الصفحة'
                    : 'Visible on page'
                  : lang === 'ar'
                    ? 'مخفي'
                    : 'Hidden'}
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() =>
                  onUpdateData({
                    ...data,
                    sections: moveSection(data.sections, idx, 'up'),
                  })
                }
                aria-label={lang === 'ar' ? `تحريك ${t(section.label, lang)} لأعلى` : `Move ${t(section.label, lang)} up`}
                className="w-8 h-8 rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] flex items-center justify-center disabled:opacity-35 hover:border-[#2563EB] cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={idx === data.sections.length - 1}
                onClick={() =>
                  onUpdateData({
                    ...data,
                    sections: moveSection(data.sections, idx, 'down'),
                  })
                }
                aria-label={lang === 'ar' ? `تحريك ${t(section.label, lang)} لأسفل` : `Move ${t(section.label, lang)} down`}
                className="w-8 h-8 rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] flex items-center justify-center disabled:opacity-35 hover:border-[#2563EB] cursor-pointer"
              >
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onUpdateData({
                    ...data,
                    sections: toggleSectionVisibility(data.sections, section.id),
                  })
                }
                aria-label={
                  section.visible
                    ? lang === 'ar'
                      ? `إخفاء ${t(section.label, lang)}`
                      : `Hide ${t(section.label, lang)}`
                    : lang === 'ar'
                      ? `إظهار ${t(section.label, lang)}`
                      : `Show ${t(section.label, lang)}`
                }
                className={`w-8 h-8 rounded-lg border flex items-center justify-center cursor-pointer transition-colors ${
                  section.visible
                    ? 'border-[#2563EB] text-[#2563EB] dark:text-[#3B82F6] bg-[#2563EB]/5'
                    : 'border-[#D4D4D8] dark:border-[#3F3F46] text-[#71717A]'
                }`}
              >
                {section.visible ? (
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface BackupTabProps extends TabProps {
  onResetDefaults: () => void;
  inquiries: ContactSubmission[];
}

export function BackupSecurityTab({
  data,
  mediaMap,
  lang,
  onUpdateData,
  onReplaceAllMedia,
  onResetDefaults,
  onNotify,
  inquiries,
}: BackupTabProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [newPasscode, setNewPasscode] = useState('');
  const [importError, setImportError] = useState('');

  const mediaRecords = Object.values(mediaMap);
  const totalBytes = mediaRecords.reduce((sum, item) => sum + item.sizeBytes, 0);

  const handleExport = () => {
    const bundle = createExportBundle(data, mediaMap);
    const blob = new Blob([JSON.stringify(bundle, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `makrageh-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify(
      lang === 'ar'
        ? 'تم تصدير النسخة الاحتياطية بنجاح.'
        : 'Backup JSON exported successfully.',
    );
  };

  const handleImportFile = async (file: File | undefined) => {
    if (!file) return;
    setImportError('');
    try {
      const text = await file.text();
      const parsed = parseImportBundle(text);
      if (!parsed.ok) {
        setImportError(
          lang === 'ar'
            ? 'ملف النسخة الاحتياطية غير صالح.'
            : parsed.error,
        );
        return;
      }
      if (Object.keys(parsed.media).length > 0) {
        await bulkRestoreMediaAssets(parsed.media);
        onReplaceAllMedia({ ...mediaMap, ...parsed.media });
      }
      onUpdateData(parsed.data);
      onNotify(
        lang === 'ar'
          ? 'تم استيراد البيانات والملفات بنجاح.'
          : 'Backup imported successfully.',
      );
    } catch {
      setImportError(
        lang === 'ar' ? 'تعذرت قراءة الملف.' : 'Failed to read JSON file.',
      );
    } finally {
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div className="space-y-6">
      {/* Backup JSON Export / Import */}
      <div className="p-4 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#09090B] space-y-4">
        <div>
          <h3 className="font-display text-base font-bold">
            {lang === 'ar' ? 'النسخ الاحتياطي والاستعادة' : 'Backup & Restore (JSON)'}
          </h3>
          <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-1">
            {lang === 'ar'
              ? 'تُحفظ الإعدادات في localStorage والملفات المرفوعة في IndexedDB محلياً. صدّر نسخة احتياطية لنقل موقعك أو حفظه.'
              : 'Text settings persist in localStorage and uploaded media in IndexedDB. Export JSON to back up or migrate everything.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>
              {lang === 'ar' ? 'تصدير نسخة احتياطية (JSON)' : 'Export Backup JSON'}
            </span>
          </button>

          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => void handleImportFile(e.target.files?.[0])}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] text-xs font-semibold hover:border-[#2563EB] cursor-pointer"
          >
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>{lang === 'ar' ? 'استيراد (JSON)' : 'Import JSON'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onResetDefaults();
              onNotify(
                lang === 'ar'
                  ? 'تمت استعادة البيانات الافتراضية.'
                  : 'Restored default portfolio data.',
              );
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-red-300 dark:border-red-900 text-red-600 dark:text-red-400 text-xs font-semibold hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{lang === 'ar' ? 'استعادة الافتراضي' : 'Reset Defaults'}</span>
          </button>
        </div>

        {importError && (
          <p className="text-xs text-red-600 dark:text-red-400">{importError}</p>
        )}
      </div>

      {/* IndexedDB Media Storage */}
      <div className="p-4 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#09090B] space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-sm font-bold">
            {lang === 'ar' ? 'مساحة الملفات المرفوعة (IndexedDB)' : 'Uploaded Media Store (IndexedDB)'}
          </h3>
          <span className="text-xs text-[#71717A] dark:text-[#A1A1AA] tabular-nums">
            {mediaRecords.length} {lang === 'ar' ? 'ملف' : 'files'} ·{' '}
            {formatBytes(totalBytes)}
          </span>
        </div>

        {mediaRecords.length > 0 && (
          <button
            type="button"
            onClick={async () => {
              await clearAllMediaAssets();
              onReplaceAllMedia({});
              onNotify(
                lang === 'ar' ? 'تم مسح الملفات المرفوعة.' : 'Cleared uploaded media cache.',
              );
            }}
            className="inline-flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400 hover:underline cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {lang === 'ar' ? 'حذف جميع الملفات المخزنة محلياً' : 'Clear all locally stored files'}
            </span>
          </button>
        )}
      </div>

      {/* Optional Passcode Gate */}
      <div className="p-4 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#09090B] space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
            <h3 className="font-display text-sm font-bold">
              {lang === 'ar' ? 'حماية لوحة التعديل برمز مرور' : 'Optional CMS Passcode Lock'}
            </h3>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
            <input
              type="checkbox"
              checked={data.security.passcodeEnabled}
              onChange={(e) =>
                onUpdateData({
                  ...data,
                  security: {
                    ...data.security,
                    passcodeEnabled: e.target.checked,
                  },
                })
              }
              className="w-4 h-4 accent-[#2563EB]"
            />
            <span>{lang === 'ar' ? 'تفعيل' : 'Enabled'}</span>
          </label>
        </div>
        <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
          {lang === 'ar'
            ? 'الرمز الافتراضي هو 1234. حماية محلية اختيارية لمنع التعديل غير المقصود.'
            : 'Default passcode is 1234. Light client-side safeguard against accidental edits.'}
        </p>

        <div className="flex gap-2">
          <input
            type="password"
            value={newPasscode}
            onChange={(e) => setNewPasscode(e.target.value)}
            placeholder={lang === 'ar' ? 'رمز مرور جديد...' : 'New passcode...'}
            className="flex-1 px-3 py-2 text-xs rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-[#F8F8F6] dark:bg-[#111114]"
          />
          <button
            type="button"
            disabled={newPasscode.trim().length < 3}
            onClick={() => {
              onUpdateData({
                ...data,
                security: {
                  ...data.security,
                  passcodeHash: hashPasscode(newPasscode),
                  passcodeEnabled: true,
                },
              });
              setNewPasscode('');
              onNotify(
                lang === 'ar' ? 'تم تحديث رمز المرور وتفعيله.' : 'Passcode updated and enabled.',
              );
            }}
            className="px-3.5 py-2 rounded-lg bg-[#0D0E11] dark:bg-[#F4F4F5] text-white dark:text-[#09090B] text-xs font-semibold disabled:opacity-40 cursor-pointer"
          >
            {lang === 'ar' ? 'تحديث الرمز' : 'Set Passcode'}
          </button>
        </div>
      </div>

      {/* Contact Inquiries Archive */}
      <div className="p-4 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#09090B] space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-sm font-bold">
            {lang === 'ar' ? 'سجل طلبات التواصل الواردة' : 'Saved Contact Inquiries'}
          </h3>
          <span className="text-xs text-[#71717A] tabular-nums">{inquiries.length}</span>
        </div>
        {inquiries.length === 0 ? (
          <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
            {lang === 'ar'
              ? 'لا توجد رسائل مسجلة بعد.'
              : 'No submitted inquiries yet.'}
          </p>
        ) : (
          <div className="space-y-2 max-h-56 overflow-y-auto cms-scroll">
            {inquiries.map((inq) => (
              <div
                key={inq.id}
                className="p-3 rounded-lg bg-[#F8F8F6] dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] text-xs space-y-1"
              >
                <div className="flex items-center justify-between gap-2 font-semibold">
                  <span>{inq.name}</span>
                  <span className="text-[#71717A] font-normal tabular-nums">
                    {new Date(inq.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-[#2563EB] dark:text-[#3B82F6]">
                  {inq.email} · {inq.serviceKey}
                </p>
                <p className="text-[#52525B] dark:text-[#A1A1AA]">{inq.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Contact Details Editor Link */}
      <div className="p-4 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#09090B] space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-sm font-bold">
            {lang === 'ar' ? 'إضافة رابط تواصل اجتماعي' : 'Add Social Link'}
          </h3>
          <button
            type="button"
            onClick={() =>
              onUpdateData({
                ...data,
                contact: {
                  ...data.contact,
                  socialLinks: [
                    ...data.contact.socialLinks,
                    { id: makeId('soc'), platform: 'Portfolio', url: 'https://' },
                  ],
                },
              })
            }
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'ar' ? 'إضافة رابط' : 'Add'}</span>
          </button>
        </div>
        {data.contact.socialLinks.map((soc, idx) => (
          <div key={soc.id} className="flex gap-2 items-center">
            <input
              type="text"
              value={soc.platform}
              onChange={(e) => {
                const next = [...data.contact.socialLinks];
                next[idx] = { ...soc, platform: e.target.value };
                onUpdateData({ ...data, contact: { ...data.contact, socialLinks: next } });
              }}
              className="w-28 px-2.5 py-1.5 text-xs rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-[#F8F8F6] dark:bg-[#111114]"
            />
            <input
              type="url"
              dir="ltr"
              value={soc.url}
              onChange={(e) => {
                const next = [...data.contact.socialLinks];
                next[idx] = { ...soc, url: e.target.value };
                onUpdateData({ ...data, contact: { ...data.contact, socialLinks: next } });
              }}
              className="flex-1 px-2.5 py-1.5 text-xs rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-[#F8F8F6] dark:bg-[#111114]"
            />
            <button
              type="button"
              onClick={() =>
                onUpdateData({
                  ...data,
                  contact: {
                    ...data.contact,
                    socialLinks: data.contact.socialLinks.filter((item) => item.id !== soc.id),
                  },
                })
              }
              aria-label={lang === 'ar' ? 'حذف الرابط' : 'Delete link'}
              className="p-1.5 text-red-600 dark:text-red-400 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
