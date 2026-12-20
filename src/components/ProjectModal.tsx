import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Play,
  X,
} from 'lucide-react';
import type { CategoryItem, Language, MediaAssetRecord, ProjectItem } from '../types';
import { parseVideoEmbedUrl, safeUrl, t } from '../utils/portfolioLogic';
import { resolveMediaSrc } from '../utils/mediaStore';
import { SmartImage } from './SmartImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  categories: CategoryItem[];
  mediaMap: Record<string, MediaAssetRecord>;
  lang: Language;
  onClose: () => void;
  onRequestQuote: (categoryKey: string) => void;
}

export function ProjectModal({
  project,
  categories,
  mediaMap,
  lang,
  onClose,
  onRequestQuote,
}: ProjectModalProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [showEmbed, setShowEmbed] = useState(false);

  useEffect(() => {
    setActiveSlide(0);
    setShowEmbed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const categoryLabel =
    t(
      categories.find((c) => c.key === project.categoryKey)?.label,
      lang,
    ) || project.categoryKey;

  const coverSrc = resolveMediaSrc(
    mediaMap,
    project.coverMediaId,
    project.coverUrl,
  );

  const slides =
    project.gallery.length > 0
      ? project.gallery
          .map((g) => ({
            id: g.id,
            src: resolveMediaSrc(mediaMap, g.mediaId, g.url),
            caption: t(g.caption, lang),
          }))
          .filter((s) => Boolean(s.src))
      : coverSrc
        ? [{ id: 'cover', src: coverSrc, caption: '' }]
        : [];

  const safeSlideIndex = activeSlide < slides.length ? activeSlide : 0;
  const currentSlide = slides[safeSlideIndex];

  const embedUrl = project.showVideoPreview
    ? parseVideoEmbedUrl(project.videoUrl)
    : null;
  const videoLink = project.showVideoPreview ? safeUrl(project.videoUrl) : null;
  const liveLink = project.showProjectLink ? safeUrl(project.projectUrl) : null;
  const videoPoster = resolveMediaSrc(
    mediaMap,
    project.videoPosterMediaId,
    project.videoPosterUrl,
  ) || coverSrc;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto cms-scroll rounded-2xl border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] text-[#0D0E11] dark:text-[#F4F4F5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[#E4E4E7] dark:border-[#27272A] bg-white/95 dark:bg-[#111114]/95 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-xs text-[#71717A] dark:text-[#A1A1AA] min-w-0">
            <span className="truncate font-medium text-[#2563EB] dark:text-[#3B82F6]">
              {categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{t(project.client, lang)}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums shrink-0">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق نافذة المشروع' : 'Close case study'}
            className="w-9 h-9 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-center hover:bg-[#F4F4F2] dark:hover:bg-[#18181B] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-8 space-y-8">
          {/* Header */}
          <div className="space-y-3">
            <h2
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-snug"
            >
              {t(project.title, lang)}
            </h2>
            <p className="text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
              {t(project.summary, lang)}
            </p>
            <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
              {lang === 'ar' ? 'الدور:' : 'Scope:'}{' '}
              <span className="text-[#0D0E11] dark:text-[#E4E4E7] font-medium">
                {t(project.role, lang)}
              </span>
            </p>
          </div>

          {/* Multi-image Gallery */}
          {slides.length > 0 && (
            <div className="space-y-3">
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#ECECE8] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A]">
                <SmartImage
                  src={currentSlide?.src}
                  alt={currentSlide?.caption || t(project.title, lang)}
                  loading="eager"
                  fallbackLabel={t(project.title, lang)}
                  className="w-full h-full object-cover"
                />

                {slides.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)
                      }
                      aria-label={lang === 'ar' ? 'الصورة السابقة' : 'Previous image'}
                      className="absolute start-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-black/80 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      {lang === 'ar' ? (
                        <ChevronRight className="w-5 h-5" aria-hidden="true" />
                      ) : (
                        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
                      aria-label={lang === 'ar' ? 'الصورة التالية' : 'Next image'}
                      className="absolute end-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-black/80 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      {lang === 'ar' ? (
                        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                      ) : (
                        <ChevronRight className="w-5 h-5" aria-hidden="true" />
                      )}
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                  {currentSlide?.caption ||
                    `${lang === 'ar' ? 'صورة' : 'Image'} ${safeSlideIndex + 1} / ${slides.length}`}
                </p>
                {slides.length > 1 && (
                  <div className="flex items-center gap-2 overflow-x-auto">
                    {slides.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`${lang === 'ar' ? 'عرض صورة' : 'View image'} ${idx + 1}`}
                        className={`w-14 h-10 rounded-md overflow-hidden border-2 transition-colors shrink-0 cursor-pointer ${
                          idx === safeSlideIndex
                            ? 'border-[#2563EB]'
                            : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={s.src}
                          alt=""
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Optional Video Preview */}
          {project.showVideoPreview && videoLink && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-base font-bold">
                  {lang === 'ar' ? 'معاينة الفيديو' : 'Video Preview'}
                </h3>
                <a
                  href={videoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2563EB] dark:text-[#3B82F6] hover:underline"
                >
                  <span>{lang === 'ar' ? 'فتح رابط الفيديو' : 'Open video link'}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              {embedUrl && showEmbed ? (
                <div className="aspect-video w-full rounded-xl overflow-hidden border border-[#E4E4E7] dark:border-[#27272A] bg-black">
                  <iframe
                    src={embedUrl}
                    title={t(project.title, lang)}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    if (embedUrl) {
                      setShowEmbed(true);
                    }
                  }}
                  className="relative aspect-video w-full rounded-xl overflow-hidden border border-[#E4E4E7] dark:border-[#27272A] bg-black group cursor-pointer"
                >
                  <SmartImage
                    src={videoPoster}
                    alt={lang === 'ar' ? 'غلاف الفيديو' : 'Video cover'}
                    fallbackLabel={t(project.title, lang)}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-65 transition-opacity"
                  />
                  <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white">
                    <span className="w-14 h-14 rounded-full bg-[#2563EB] flex items-center justify-center shadow-lg">
                      <Play className="w-6 h-6 fill-current ms-0.5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold bg-black/50 px-3 py-1 rounded-md">
                      {embedUrl
                        ? lang === 'ar'
                          ? 'تشغيل المعاينة'
                          : 'Play preview'
                        : lang === 'ar'
                          ? 'استخدم الرابط الخارجي لمشاهدة الفيديو'
                          : 'Use external link to watch video'}
                    </span>
                  </span>
                </button>
              )}
            </div>
          )}

          {/* Case Study Breakdown: Challenge, Solution, Result */}
          <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A]">
            <div className="space-y-2">
              <h3 className="font-display text-sm font-bold text-[#0D0E11] dark:text-[#F4F4F5]">
                {lang === 'ar' ? 'التحدي' : 'The Challenge'}
              </h3>
              <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                {t(project.challenge, lang)}
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-sm font-bold text-[#0D0E11] dark:text-[#F4F4F5]">
                {lang === 'ar' ? 'الحل التنفيذي' : 'The Solution'}
              </h3>
              <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                {t(project.solution, lang)}
              </p>
            </div>
          </div>

          {/* Result & Tools */}
          <div className="p-5 rounded-xl bg-[#F8F8F6] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-[#27272A] space-y-4">
            <div className="space-y-1.5">
              <h3 className="font-display text-sm font-bold text-[#2563EB] dark:text-[#3B82F6]">
                {lang === 'ar' ? 'النتيجة والأثر' : 'Outcome & Impact'}
              </h3>
              <p className="text-sm font-medium text-[#0D0E11] dark:text-[#F4F4F5] leading-relaxed">
                {t(project.result, lang)}
              </p>
            </div>

            {project.tools.length > 0 && (
              <div className="pt-3 border-t border-[#E4E4E7] dark:border-[#27272A] flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
                <span className="font-semibold text-[#0D0E11] dark:text-[#F4F4F5]">
                  {lang === 'ar' ? 'الأدوات:' : 'Tools:'}
                </span>
                {project.tools.map((tool, i) => (
                  <span key={`${tool}-${i}`} className="inline-flex items-center gap-2.5">
                    <span>{tool}</span>
                    {i < project.tools.length - 1 && (
                      <span aria-hidden="true">·</span>
                    )}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Footer CTAs */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestQuote(project.categoryKey);
              }}
              className="px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {lang === 'ar' ? 'اطلب مشروعاً مشابهاً' : 'Request similar work'}
            </button>

            <div className="flex items-center gap-3">
              {liveLink && (
                <a
                  href={liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] text-sm font-medium hover:border-[#0D0E11] dark:hover:border-[#F4F4F5] transition-colors"
                >
                  <span>{lang === 'ar' ? 'رابط المعاينة' : 'Preview Link'}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0D0E11] dark:hover:text-[#F4F4F5] cursor-pointer"
              >
                {lang === 'ar' ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
