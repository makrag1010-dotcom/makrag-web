import { useState } from 'react';
import { ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react';
import type {
  ClientItem,
  Language,
  MediaAssetRecord,
  PortfolioData,
  ProjectItem,
  ServiceItem,
} from '../../types';
import { createCategorySlug, makeId, t } from '../../utils/portfolioLogic';
import {
  deleteMediaAsset,
  processUploadedImage,
  resolveMediaSrc,
} from '../../utils/mediaStore';
import { BilingualField, MediaUploadControl } from './CmsFields';

interface ContentTabProps {
  data: PortfolioData;
  mediaMap: Record<string, MediaAssetRecord>;
  lang: Language;
  compressUploads: boolean;
  onUpdateData: (next: PortfolioData) => void;
  onMediaAdded: (record: MediaAssetRecord) => void;
  onMediaRemoved: (id: string) => void;
  onNotify: (msg: string) => void;
}

export function ProjectsTab({
  data,
  mediaMap,
  lang,
  compressUploads,
  onUpdateData,
  onMediaAdded,
  onMediaRemoved,
  onNotify,
}: ContentTabProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    data.projects[0]?.id ?? null,
  );

  const handleAddProject = () => {
    const newId = makeId('prj');
    const firstCat = data.categories[0]?.key ?? 'branding';
    const nextProject: ProjectItem = {
      id: newId,
      categoryKey: firstCat,
      title: { ar: 'مشروع جديد', en: 'New Project' },
      client: { ar: 'اسم العميل', en: 'Client Name' },
      year: String(new Date().getFullYear()),
      role: { ar: 'التصميم والتنفيذ', en: 'Design & Execution' },
      coverUrl: '',
      gallery: [],
      summary: {
        ar: 'وصف مختصر يوضح فكرة المشروع.',
        en: 'Short overview summarizing the project.',
      },
      challenge: {
        ar: 'التحدي الذي واجه العميل.',
        en: 'Key challenge faced by the client.',
      },
      solution: {
        ar: 'الحل الإبداعي الذي تم تنفيذه.',
        en: 'Creative solution delivered.',
      },
      result: {
        ar: 'النتيجة والأثر المحقق.',
        en: 'Measured outcome and impact.',
      },
      tools: ['Figma', 'Illustrator'],
      projectUrl: '',
      videoUrl: '',
      showVideoPreview: false,
      showProjectLink: true,
    };
    onUpdateData({ ...data, projects: [nextProject, ...data.projects] });
    setExpandedId(newId);
    onNotify(lang === 'ar' ? 'تمت إضافة مشروع جديد.' : 'New project added.');
  };

  const updateProject = (id: string, patch: Partial<ProjectItem>) => {
    onUpdateData({
      ...data,
      projects: data.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-base font-bold">
            {lang === 'ar' ? 'إدارة المشاريع ودراسات الحالة' : 'Projects & Case Studies'}
          </h3>
          <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
            {lang === 'ar'
              ? 'ارفع صورة الغلاف وصور المعرض أو أدخل روابط خارجية.'
              : 'Upload cover & gallery images locally or paste external URLs.'}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddProject}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-semibold shrink-0 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{lang === 'ar' ? 'مشروع جديد' : 'Add Project'}</span>
        </button>
      </div>

      <div className="space-y-3">
        {data.projects.map((project) => {
          const isOpen = expandedId === project.id;
          const coverSrc = resolveMediaSrc(
            mediaMap,
            project.coverMediaId,
            project.coverUrl,
          );
          const posterSrc = resolveMediaSrc(
            mediaMap,
            project.videoPosterMediaId,
            project.videoPosterUrl,
          );

          return (
            <div
              key={project.id}
              className="rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#09090B] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : project.id)}
                className="w-full px-4 py-3 flex items-center justify-between gap-3 text-start cursor-pointer hover:bg-[#F8F8F6] dark:hover:bg-[#111114]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {coverSrc ? (
                    <img
                      src={coverSrc}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-11 h-8 rounded object-cover shrink-0"
                    />
                  ) : (
                    <span className="w-11 h-8 rounded bg-[#ECECE8] dark:bg-[#18181B] shrink-0" />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">
                      {t(project.title, lang)}
                    </p>
                    <p className="text-[11px] text-[#71717A] tabular-nums">
                      {project.categoryKey} · {project.year}
                    </p>
                  </div>
                </div>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
              </button>

              {isOpen && (
                <div className="p-4 border-t border-[#E4E4E7] dark:border-[#27272A] space-y-4">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {lang === 'ar' ? 'التصنيف' : 'Category'}
                      </label>
                      <select
                        value={project.categoryKey}
                        onChange={(e) =>
                          updateProject(project.id, { categoryKey: e.target.value })
                        }
                        className="w-full px-3 py-2 text-xs rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-[#F8F8F6] dark:bg-[#111114]"
                      >
                        {data.categories.map((cat) => (
                          <option key={cat.key} value={cat.key}>
                            {t(cat.label, lang)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {lang === 'ar' ? 'السنة' : 'Year'}
                      </label>
                      <input
                        type="text"
                        dir="ltr"
                        value={project.year}
                        onChange={(e) =>
                          updateProject(project.id, { year: e.target.value })
                        }
                        className="w-full px-3 py-2 text-xs rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-[#F8F8F6] dark:bg-[#111114] tabular-nums"
                      />
                    </div>
                  </div>

                  <BilingualField
                    label={lang === 'ar' ? 'عنوان المشروع' : 'Project Title'}
                    value={project.title}
                    onChange={(title) => updateProject(project.id, { title })}
                  />
                  <BilingualField
                    label={lang === 'ar' ? 'العميل' : 'Client'}
                    value={project.client}
                    onChange={(client) => updateProject(project.id, { client })}
                  />
                  <BilingualField
                    label={lang === 'ar' ? 'نبذة مختصرة' : 'Summary'}
                    value={project.summary}
                    multiline
                    rows={2}
                    onChange={(summary) => updateProject(project.id, { summary })}
                  />
                  <BilingualField
                    label={lang === 'ar' ? 'التحدي' : 'Challenge'}
                    value={project.challenge}
                    multiline
                    rows={2}
                    onChange={(challenge) => updateProject(project.id, { challenge })}
                  />
                  <BilingualField
                    label={lang === 'ar' ? 'الحل' : 'Solution'}
                    value={project.solution}
                    multiline
                    rows={2}
                    onChange={(solution) => updateProject(project.id, { solution })}
                  />
                  <BilingualField
                    label={lang === 'ar' ? 'النتيجة' : 'Result'}
                    value={project.result}
                    multiline
                    rows={2}
                    onChange={(result) => updateProject(project.id, { result })}
                  />

                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      {lang === 'ar' ? 'الأدوات (مفصولة بفاصلة)' : 'Tools (comma separated)'}
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={project.tools.join(', ')}
                      onChange={(e) =>
                        updateProject(project.id, {
                          tools: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-[#F8F8F6] dark:bg-[#111114]"
                    />
                  </div>

                  {/* Cover Image Upload */}
                  <MediaUploadControl
                    label={lang === 'ar' ? 'صورة الغلاف الرئيسية' : 'Cover Image'}
                    lang={lang}
                    previewSrc={coverSrc}
                    urlValue={project.coverUrl ?? ''}
                    mediaId={project.coverMediaId}
                    mediaMap={mediaMap}
                    compress={compressUploads}
                    onUploadFile={async (file) => {
                      const asset = await processUploadedImage(file, {
                        compress: compressUploads,
                        maxWidth: 1400,
                        quality: 0.82,
                      });
                      onMediaAdded(asset);
                      updateProject(project.id, { coverMediaId: asset.id });
                    }}
                    onUrlChange={(url) =>
                      updateProject(project.id, {
                        coverUrl: url,
                        coverMediaId: undefined,
                      })
                    }
                    onClearMedia={() => {
                      if (project.coverMediaId) {
                        void deleteMediaAsset(project.coverMediaId);
                        onMediaRemoved(project.coverMediaId);
                      }
                      updateProject(project.id, {
                        coverMediaId: undefined,
                        coverUrl: '',
                      });
                    }}
                  />

                  {/* Gallery Images */}
                  <div className="space-y-2.5 pt-2 border-t border-[#E4E4E7] dark:border-[#27272A]">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold">
                        {lang === 'ar' ? 'معرض صور المشروع' : 'Additional Gallery Images'}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateProject(project.id, {
                            gallery: [
                              ...project.gallery,
                              { id: makeId('gal'), url: '', caption: { ar: '', en: '' } },
                            ],
                          })
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{lang === 'ar' ? 'إضافة صورة' : 'Add Slide'}</span>
                      </button>
                    </div>

                    {project.gallery.map((slide, sIdx) => (
                      <div key={slide.id} className="space-y-2">
                        <MediaUploadControl
                          label={`${lang === 'ar' ? 'صورة معرض' : 'Gallery Slide'} #${sIdx + 1}`}
                          lang={lang}
                          previewSrc={resolveMediaSrc(mediaMap, slide.mediaId, slide.url)}
                          urlValue={slide.url ?? ''}
                          mediaId={slide.mediaId}
                          mediaMap={mediaMap}
                          compress={compressUploads}
                          onUploadFile={async (file) => {
                            const asset = await processUploadedImage(file, {
                              compress: compressUploads,
                              maxWidth: 1400,
                              quality: 0.82,
                            });
                            onMediaAdded(asset);
                            const nextGal = [...project.gallery];
                            nextGal[sIdx] = { ...slide, mediaId: asset.id };
                            updateProject(project.id, { gallery: nextGal });
                          }}
                          onUrlChange={(url) => {
                            const nextGal = [...project.gallery];
                            nextGal[sIdx] = { ...slide, url, mediaId: undefined };
                            updateProject(project.id, { gallery: nextGal });
                          }}
                          onClearMedia={() => {
                            if (slide.mediaId) {
                              void deleteMediaAsset(slide.mediaId);
                              onMediaRemoved(slide.mediaId);
                            }
                            updateProject(project.id, {
                              gallery: project.gallery.filter((g) => g.id !== slide.id),
                            });
                          }}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Video & Project Link Controls */}
                  <div className="space-y-3 pt-2 border-t border-[#E4E4E7] dark:border-[#27272A]">
                    <div className="flex flex-wrap gap-4 text-xs">
                      <label className="inline-flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={project.showVideoPreview}
                          onChange={(e) =>
                            updateProject(project.id, {
                              showVideoPreview: e.target.checked,
                            })
                          }
                          className="w-4 h-4 accent-[#2563EB]"
                        />
                        <span>{lang === 'ar' ? 'إظهار معاينة الفيديو' : 'Show video preview'}</span>
                      </label>
                      <label className="inline-flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={project.showProjectLink}
                          onChange={(e) =>
                            updateProject(project.id, {
                              showProjectLink: e.target.checked,
                            })
                          }
                          className="w-4 h-4 accent-[#2563EB]"
                        />
                        <span>{lang === 'ar' ? 'إظهار رابط المشروع' : 'Show project link'}</span>
                      </label>
                    </div>

                    <input
                      type="url"
                      dir="ltr"
                      value={project.projectUrl ?? ''}
                      onChange={(e) =>
                        updateProject(project.id, { projectUrl: e.target.value })
                      }
                      placeholder="Project live URL (https://...)"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-[#F8F8F6] dark:bg-[#111114]"
                    />

                    <input
                      type="url"
                      dir="ltr"
                      value={project.videoUrl ?? ''}
                      onChange={(e) =>
                        updateProject(project.id, { videoUrl: e.target.value })
                      }
                      placeholder="Video URL (YouTube / Vimeo / direct link)"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-[#F8F8F6] dark:bg-[#111114]"
                    />

                    {project.showVideoPreview && (
                      <MediaUploadControl
                        label={lang === 'ar' ? 'صورة غلاف الفيديو (Poster)' : 'Video Poster Image'}
                        lang={lang}
                        previewSrc={posterSrc}
                        urlValue={project.videoPosterUrl ?? ''}
                        mediaId={project.videoPosterMediaId}
                        mediaMap={mediaMap}
                        compress={compressUploads}
                        onUploadFile={async (file) => {
                          const asset = await processUploadedImage(file, {
                            compress: compressUploads,
                            maxWidth: 1280,
                            quality: 0.82,
                          });
                          onMediaAdded(asset);
                          updateProject(project.id, { videoPosterMediaId: asset.id });
                        }}
                        onUrlChange={(url) =>
                          updateProject(project.id, {
                            videoPosterUrl: url,
                            videoPosterMediaId: undefined,
                          })
                        }
                        onClearMedia={() => {
                          if (project.videoPosterMediaId) {
                            void deleteMediaAsset(project.videoPosterMediaId);
                            onMediaRemoved(project.videoPosterMediaId);
                          }
                          updateProject(project.id, {
                            videoPosterMediaId: undefined,
                            videoPosterUrl: '',
                          });
                        }}
                      />
                    )}
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        onUpdateData({
                          ...data,
                          projects: data.projects.filter((p) => p.id !== project.id),
                        });
                        onNotify(lang === 'ar' ? 'تم حذف المشروع.' : 'Project deleted.');
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 dark:text-red-400 hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'ar' ? 'حذف هذا المشروع' : 'Delete Project'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ServicesCategoriesTab({
  data,
  lang,
  onUpdateData,
  onNotify,
}: Pick<ContentTabProps, 'data' | 'lang' | 'onUpdateData' | 'onNotify'>) {
  const [newCatAr, setNewCatAr] = useState('');
  const [newCatEn, setNewCatEn] = useState('');

  const handleAddCategory = () => {
    if (!newCatAr.trim() && !newCatEn.trim()) return;
    const key = createCategorySlug(
      newCatEn.trim() || newCatAr.trim(),
      data.categories.map((c) => c.key),
    );
    onUpdateData({
      ...data,
      categories: [
        ...data.categories,
        {
          key,
          label: {
            ar: newCatAr.trim() || newCatEn.trim(),
            en: newCatEn.trim() || newCatAr.trim(),
          },
        },
      ],
    });
    setNewCatAr('');
    setNewCatEn('');
    onNotify(lang === 'ar' ? 'تمت إضافة تصنيف جديد للمعرض.' : 'New category added.');
  };

  const updateService = (id: string, patch: Partial<ServiceItem>) => {
    onUpdateData({
      ...data,
      services: data.services.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    });
  };

  return (
    <div className="space-y-6">
      {/* Portfolio Filter Categories */}
      <div className="p-4 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#09090B] space-y-3">
        <h3 className="font-display text-sm font-bold">
          {lang === 'ar' ? 'تصنيفات معرض الأعمال' : 'Portfolio Filter Categories'}
        </h3>

        <div className="grid sm:grid-cols-2 gap-2">
          <input
            type="text"
            dir="rtl"
            value={newCatAr}
            onChange={(e) => setNewCatAr(e.target.value)}
            placeholder="اسم التصنيف بالعربية"
            className="px-3 py-2 text-xs rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-[#F8F8F6] dark:bg-[#111114]"
          />
          <input
            type="text"
            dir="ltr"
            value={newCatEn}
            onChange={(e) => setNewCatEn(e.target.value)}
            placeholder="Category name in English"
            className="px-3 py-2 text-xs rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-[#F8F8F6] dark:bg-[#111114]"
          />
        </div>
        <button
          type="button"
          onClick={handleAddCategory}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-semibold cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{lang === 'ar' ? 'إضافة تصنيف' : 'Add Category'}</span>
        </button>

        <div className="divide-y divide-[#E4E4E7] dark:divide-[#27272A] pt-2">
          {data.categories.map((cat) => (
            <div
              key={cat.key}
              className="py-2 flex items-center justify-between gap-2 text-xs"
            >
              <span>
                {cat.label.ar} · {cat.label.en}
              </span>
              <button
                type="button"
                disabled={data.categories.length <= 1}
                onClick={() =>
                  onUpdateData({
                    ...data,
                    categories: data.categories.filter((c) => c.key !== cat.key),
                  })
                }
                aria-label={lang === 'ar' ? 'حذف التصنيف' : 'Delete category'}
                className="text-red-600 dark:text-red-400 disabled:opacity-30 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Services Editor */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold">
            {lang === 'ar' ? 'تعديل الخدمات' : 'Edit Services'}
          </h3>
        </div>

        {data.services.map((srv) => (
          <div
            key={srv.id}
            className="p-4 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#09090B] space-y-3"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-[#2563EB]">
              <span>
                {srv.number}. {srv.categoryKey}
              </span>
            </div>
            <BilingualField
              label={lang === 'ar' ? 'عنوان الخدمة' : 'Service Title'}
              value={srv.title}
              onChange={(title) => updateService(srv.id, { title })}
            />
            <BilingualField
              label={lang === 'ar' ? 'الوصف' : 'Description'}
              value={srv.summary}
              multiline
              rows={2}
              onChange={(summary) => updateService(srv.id, { summary })}
            />
            <BilingualField
              label={lang === 'ar' ? 'المدة المعتادة' : 'Timeline'}
              value={srv.timeline}
              onChange={(timeline) => updateService(srv.id, { timeline })}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ClientsTab({
  data,
  mediaMap,
  lang,
  compressUploads,
  onUpdateData,
  onMediaAdded,
  onMediaRemoved,
  onNotify,
}: ContentTabProps) {
  const handleAddClient = () => {
    const nextClient: ClientItem = {
      id: makeId('client'),
      name: { ar: 'عميل جديد', en: 'New Client' },
      sector: { ar: 'القطاع', en: 'Sector' },
      monogram: 'NC',
      url: '',
      logoUrl: '',
    };
    onUpdateData({ ...data, clients: [...data.clients, nextClient] });
    onNotify(lang === 'ar' ? 'تمت إضافة عميل جديد.' : 'New client added.');
  };

  const updateClient = (id: string, patch: Partial<ClientItem>) => {
    onUpdateData({
      ...data,
      clients: data.clients.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-base font-bold">
            {lang === 'ar' ? 'شعارات العملاء' : 'Client Logos'}
          </h3>
          <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
            {lang === 'ar'
              ? 'ارفع ملف شعار لكل عميل أو اكتفِ بالحرفين المختصرين.'
              : 'Upload a logo file per client or use the minimalist monogram.'}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddClient}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-semibold shrink-0 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{lang === 'ar' ? 'إضافة عميل' : 'Add Client'}</span>
        </button>
      </div>

      <div className="space-y-4">
        {data.clients.map((client) => {
          const logoSrc = resolveMediaSrc(
            mediaMap,
            client.logoMediaId,
            client.logoUrl,
          );
          return (
            <div
              key={client.id}
              className="p-4 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#09090B] space-y-3"
            >
              <BilingualField
                label={lang === 'ar' ? 'اسم العميل' : 'Client Name'}
                value={client.name}
                onChange={(name) => updateClient(client.id, { name })}
              />
              <BilingualField
                label={lang === 'ar' ? 'القطاع' : 'Sector'}
                value={client.sector}
                onChange={(sector) => updateClient(client.id, { sector })}
              />
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    {lang === 'ar' ? 'الاختصار (عند عدم رفع شعار)' : 'Monogram Fallback'}
                  </label>
                  <input
                    type="text"
                    maxLength={3}
                    dir="ltr"
                    value={client.monogram}
                    onChange={(e) =>
                      updateClient(client.id, { monogram: e.target.value.toUpperCase() })
                    }
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-[#F8F8F6] dark:bg-[#111114]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    {lang === 'ar' ? 'رابط اختياري' : 'Optional Website URL'}
                  </label>
                  <input
                    type="url"
                    dir="ltr"
                    value={client.url ?? ''}
                    onChange={(e) => updateClient(client.id, { url: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-[#F8F8F6] dark:bg-[#111114]"
                  />
                </div>
              </div>

              <MediaUploadControl
                label={lang === 'ar' ? 'ملف شعار العميل' : 'Client Logo File'}
                lang={lang}
                previewSrc={logoSrc}
                urlValue={client.logoUrl ?? ''}
                mediaId={client.logoMediaId}
                mediaMap={mediaMap}
                compress={compressUploads}
                onUploadFile={async (file) => {
                  const asset = await processUploadedImage(file, {
                    compress: compressUploads,
                    maxWidth: 400,
                    quality: 0.9,
                  });
                  onMediaAdded(asset);
                  updateClient(client.id, { logoMediaId: asset.id });
                }}
                onUrlChange={(url) =>
                  updateClient(client.id, { logoUrl: url, logoMediaId: undefined })
                }
                onClearMedia={() => {
                  if (client.logoMediaId) {
                    void deleteMediaAsset(client.logoMediaId);
                    onMediaRemoved(client.logoMediaId);
                  }
                  updateClient(client.id, { logoMediaId: undefined, logoUrl: '' });
                }}
              />

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    onUpdateData({
                      ...data,
                      clients: data.clients.filter((c) => c.id !== client.id),
                    })
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 dark:text-red-400 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'حذف العميل' : 'Delete Client'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ContactEditorTab({
  data,
  lang,
  onUpdateData,
}: Pick<ContentTabProps, 'data' | 'lang' | 'onUpdateData'>) {
  return (
    <div className="space-y-4">
      <h3 className="font-display text-base font-bold">
        {lang === 'ar' ? 'بيانات التواصل' : 'Contact Information'}
      </h3>

      <BilingualField
        label={lang === 'ar' ? 'العنوان' : 'Headline'}
        value={data.contact.headline}
        onChange={(headline) =>
          onUpdateData({ ...data, contact: { ...data.contact, headline } })
        }
      />
      <BilingualField
        label={lang === 'ar' ? 'الوصف' : 'Subtitle'}
        value={data.contact.subtitle}
        multiline
        rows={2}
        onChange={(subtitle) =>
          onUpdateData({ ...data, contact: { ...data.contact, subtitle } })
        }
      />
      <BilingualField
        label={lang === 'ar' ? 'حالة التوفر' : 'Availability Note'}
        value={data.contact.availability}
        onChange={(availability) =>
          onUpdateData({ ...data, contact: { ...data.contact, availability } })
        }
      />

      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold mb-1">
            {lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}
          </label>
          <input
            type="email"
            dir="ltr"
            value={data.contact.email}
            onChange={(e) =>
              onUpdateData({
                ...data,
                contact: { ...data.contact, email: e.target.value },
              })
            }
            className="w-full px-3 py-2 text-xs rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-white dark:bg-[#09090B]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">
            {lang === 'ar' ? 'رقم واتساب (أرقام دولية فقط)' : 'WhatsApp (digits only)'}
          </label>
          <input
            type="text"
            dir="ltr"
            value={data.contact.whatsapp}
            onChange={(e) =>
              onUpdateData({
                ...data,
                contact: { ...data.contact, whatsapp: e.target.value },
              })
            }
            className="w-full px-3 py-2 text-xs rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-white dark:bg-[#09090B]"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1">
          {lang === 'ar' ? 'صيغة عرض الرقم' : 'Phone Display Text'}
        </label>
        <input
          type="text"
          dir="ltr"
          value={data.contact.phoneDisplay}
          onChange={(e) =>
            onUpdateData({
              ...data,
              contact: { ...data.contact, phoneDisplay: e.target.value },
            })
          }
          className="w-full px-3 py-2 text-xs rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-white dark:bg-[#09090B]"
        />
      </div>

      <div className="pt-4 border-t border-[#E4E4E7] dark:border-[#27272A] space-y-4">
        <p className="text-xs font-bold text-[#16A34A] dark:text-[#4ADE80]">
          {lang === 'ar' ? 'تخصيص زر واتساب البارز' : 'Featured WhatsApp Button'}
        </p>

        <BilingualField
          label={lang === 'ar' ? 'نص زر واتساب' : 'WhatsApp Button Label'}
          value={
            data.contact.whatsappButtonLabel ?? {
              ar: 'تواصل مباشرة عبر واتساب',
              en: 'Chat Directly on WhatsApp',
            }
          }
          onChange={(whatsappButtonLabel) =>
            onUpdateData({
              ...data,
              contact: { ...data.contact, whatsappButtonLabel },
            })
          }
        />

        <BilingualField
          label={lang === 'ar' ? 'الرسالة الجاهزة عند فتح واتساب' : 'Pre-filled WhatsApp Message'}
          value={
            data.contact.whatsappMessage ?? {
              ar: 'مرحباً Makrageh، أرغب في الاستفسار عن مشروع تصميم.',
              en: 'Hello Makrageh, I would like to discuss a design project.',
            }
          }
          multiline
          rows={2}
          onChange={(whatsappMessage) =>
            onUpdateData({
              ...data,
              contact: { ...data.contact, whatsappMessage },
            })
          }
        />
      </div>
    </div>
  );
}
