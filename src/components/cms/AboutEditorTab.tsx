import { Plus, Trash2, User } from 'lucide-react';
import type {
  AboutContent,
  Language,
  MediaAssetRecord,
  PortfolioData,
} from '../../types';
import { DEFAULT_PORTFOLIO_DATA } from '../../data/defaultData';
import {
  deleteMediaAsset,
  processUploadedImage,
  resolveMediaSrc,
} from '../../utils/mediaStore';
import { makeId } from '../../utils/portfolioLogic';
import { BilingualField, MediaUploadControl } from './CmsFields';

interface AboutEditorTabProps {
  data: PortfolioData;
  mediaMap: Record<string, MediaAssetRecord>;
  lang: Language;
  compressUploads: boolean;
  onUpdateData: (
    next: PortfolioData | ((prev: PortfolioData) => PortfolioData),
  ) => void;
  onMediaAdded: (record: MediaAssetRecord) => void;
  onMediaRemoved: (id: string) => void;
  onNotify: (msg: string) => void;
}

export function AboutEditorTab({
  data,
  mediaMap,
  lang,
  compressUploads,
  onUpdateData,
  onMediaAdded,
  onMediaRemoved,
  onNotify,
}: AboutEditorTabProps) {
  const about = data.about ?? DEFAULT_PORTFOLIO_DATA.about!;
  const avatarSrc = resolveMediaSrc(mediaMap, about.avatarMediaId, about.avatarUrl);
  const avatarSize = Math.min(320, Math.max(110, Number(about.avatarSize) || 200));

  const patchAbout = (updater: (prev: AboutContent) => AboutContent) => {
    onUpdateData((prev) => ({
      ...prev,
      about: updater(prev.about ?? structuredClone(DEFAULT_PORTFOLIO_DATA.about!)),
    }));
  };

  return (
    <div className="space-y-6">
      <div className="p-4 sm:p-5 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] space-y-5">
        <div>
          <h3 className="font-display text-sm font-bold">
            {lang === 'ar'
              ? 'الصورة الشخصية الدائرية (Circular Avatar)'
              : 'Circular Profile Avatar'}
          </h3>
          <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-0.5">
            {lang === 'ar'
              ? 'ارفع صورتك الشخصية وتُحفظ محلياً في المتصفح (IndexedDB) وتُضمّن في النسخة الاحتياطية.'
              : 'Upload a portrait saved locally in IndexedDB and bundled in JSON backups.'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-5">
          <div
            className="rounded-full overflow-hidden border-2 border-[#D4D4D8] dark:border-[#3F3F46] bg-[#F4F4F2] dark:bg-[#18181B] flex items-center justify-center shrink-0"
            style={{
              width: `${Math.min(130, Math.round(avatarSize * 0.6))}px`,
              height: `${Math.min(130, Math.round(avatarSize * 0.6))}px`,
            }}
          >
            {avatarSrc ? (
              <img
                src={avatarSrc}
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-10 h-10 text-[#71717A]" aria-hidden="true" />
            )}
          </div>

          <div className="flex-1 w-full space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold">
                {lang === 'ar' ? 'حجم الدائرة في الموقع' : 'Avatar Diameter'}
              </span>
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  min={110}
                  max={320}
                  step={5}
                  dir="ltr"
                  value={avatarSize}
                  onChange={(e) => {
                    const val = Math.min(320, Math.max(110, Number(e.target.value) || 200));
                    patchAbout((prev) => ({ ...prev, avatarSize: val }));
                  }}
                  className="w-16 px-2 py-1 text-xs rounded-md border border-[#D4D4D8] dark:border-[#3F3F46] bg-[#F8F8F6] dark:bg-[#09090B] tabular-nums text-center"
                />
                <span className="text-[#71717A]">px</span>
              </div>
            </div>
            <input
              type="range"
              min={110}
              max={320}
              step={5}
              value={avatarSize}
              onChange={(e) =>
                patchAbout((prev) => ({ ...prev, avatarSize: Number(e.target.value) }))
              }
              className="w-full accent-[#2563EB] cursor-pointer"
            />
          </div>
        </div>

        <MediaUploadControl
          label={lang === 'ar' ? 'ملف الصورة الشخصية (JPG / PNG / WEBP)' : 'Avatar Image File'}
          lang={lang}
          previewSrc={avatarSrc}
          urlValue={about.avatarUrl ?? ''}
          mediaId={about.avatarMediaId}
          mediaMap={mediaMap}
          compress={compressUploads}
          onUploadFile={async (file) => {
            const asset = await processUploadedImage(file, {
              compress: compressUploads,
              maxWidth: 720,
              quality: 0.86,
            });
            onMediaAdded(asset);
            patchAbout((prev) => ({ ...prev, avatarMediaId: asset.id }));
            onNotify(lang === 'ar' ? 'تم رفع الصورة الشخصية.' : 'Profile avatar uploaded.');
          }}
          onUrlChange={(url) =>
            patchAbout((prev) => ({ ...prev, avatarUrl: url, avatarMediaId: undefined }))
          }
          onClearMedia={() => {
            if (about.avatarMediaId) {
              void deleteMediaAsset(about.avatarMediaId);
              onMediaRemoved(about.avatarMediaId);
            }
            patchAbout((prev) => ({ ...prev, avatarMediaId: undefined, avatarUrl: '' }));
          }}
        />
      </div>

      <div className="p-4 sm:p-5 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] space-y-4">
        <h3 className="font-display text-sm font-bold">
          {lang === 'ar' ? 'النصوص التعريفية (AR / EN)' : 'Biography Content (AR / EN)'}
        </h3>

        <BilingualField
          label={lang === 'ar' ? 'العنوان الفرعي الصغير' : 'Section Kicker'}
          value={about.kicker}
          onChange={(kicker) => patchAbout((prev) => ({ ...prev, kicker }))}
        />
        <BilingualField
          label={lang === 'ar' ? 'الاسم' : 'Display Name'}
          value={about.name}
          onChange={(name) => patchAbout((prev) => ({ ...prev, name }))}
        />
        <BilingualField
          label={lang === 'ar' ? 'المسمى / التخصص' : 'Role / Subtitle'}
          value={about.role}
          onChange={(role) => patchAbout((prev) => ({ ...prev, role }))}
        />
        <BilingualField
          label={lang === 'ar' ? 'النبذة التعريفية' : 'Biography'}
          value={about.bio}
          multiline
          rows={4}
          onChange={(bio) => patchAbout((prev) => ({ ...prev, bio }))}
        />
      </div>

      <div className="p-4 sm:p-5 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-sm font-bold">
            {lang === 'ar' ? 'معلومات مختصرة (أسفل النبذة)' : 'Quick Highlights'}
          </h3>
          <button
            type="button"
            onClick={() =>
              patchAbout((prev) => ({
                ...prev,
                facts: [
                  ...prev.facts,
                  {
                    id: makeId('fact'),
                    label: { ar: 'معلومة جديدة', en: 'Label' },
                    value: { ar: 'القيمة', en: 'Value' },
                  },
                ],
              }))
            }
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'ar' ? 'إضافة عنصر' : 'Add Fact'}</span>
          </button>
        </div>

        <div className="space-y-3">
          {about.facts.map((fact, idx) => (
            <div
              key={fact.id}
              className="p-3 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-[#F8F8F6] dark:bg-[#09090B] space-y-2.5"
            >
              <BilingualField
                label={lang === 'ar' ? 'العنوان' : 'Label'}
                value={fact.label}
                onChange={(label) =>
                  patchAbout((prev) => {
                    const facts = [...prev.facts];
                    facts[idx] = { ...fact, label };
                    return { ...prev, facts };
                  })
                }
              />
              <BilingualField
                label={lang === 'ar' ? 'القيمة' : 'Value'}
                value={fact.value}
                onChange={(value) =>
                  patchAbout((prev) => {
                    const facts = [...prev.facts];
                    facts[idx] = { ...fact, value };
                    return { ...prev, facts };
                  })
                }
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    patchAbout((prev) => ({
                      ...prev,
                      facts: prev.facts.filter((item) => item.id !== fact.id),
                    }))
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 dark:text-red-400 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'حذف' : 'Remove'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
