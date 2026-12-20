import type { CSSProperties } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import type {
  CardAlignment,
  CategoryItem,
  Language,
  MediaAssetRecord,
  ProjectItem,
  SectionColorOverride,
} from '../types';
import { filterProjects, safeUrl, t } from '../utils/portfolioLogic';
import { resolveMediaSrc } from '../utils/mediaStore';
import { computeSectionOverrideVars, getAlignmentClasses } from '../utils/themeEngine';
import { SmartImage } from './SmartImage';

interface PortfolioSectionProps {
  projects: ProjectItem[];
  categories: CategoryItem[];
  activeCategory: string;
  mediaMap: Record<string, MediaAssetRecord>;
  lang: Language;
  alignment?: CardAlignment;
  sectionColor?: SectionColorOverride;
  onChangeCategory: (key: string) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function PortfolioSection({
  projects,
  categories,
  activeCategory,
  mediaMap,
  lang,
  alignment = 'auto',
  sectionColor,
  onChangeCategory,
  onSelectProject,
}: PortfolioSectionProps) {
  const filtered = filterProjects(projects, activeCategory);
  const categoryMap = new Map(categories.map((c) => [c.key, t(c.label, lang)]));
  const align = getAlignmentClasses(alignment);
  const overrideVars = computeSectionOverrideVars(sectionColor) as CSSProperties | undefined;

  return (
    <section
      id="portfolio"
      style={overrideVars}
      className="scroll-mt-16 py-16 lg:py-24 border-y mk-band"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 lg:mb-10">
          <div>
            <p className="text-xs sm:text-sm font-medium mk-primary-text mb-2">
              {lang === 'ar' ? 'معرض الأعمال ودراسات الحالة' : 'Portfolio & Case Studies'}
            </p>
            <h2 className="font-display mk-heading-lg font-bold leading-tight">
              {lang === 'ar' ? 'مشاريع مختارة' : 'Selected Works'}
            </h2>
          </div>

          <p className="text-sm mk-muted tabular-nums">
            {filtered.length}{' '}
            {lang === 'ar'
              ? filtered.length === 1
                ? 'مشروع معروض'
                : 'مشاريع معروضة'
              : filtered.length === 1
                ? 'project shown'
                : 'projects shown'}
          </p>
        </div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label={lang === 'ar' ? 'تصفية الأعمال حسب الخدمة' : 'Filter projects by service'}
          className="flex items-center gap-2 overflow-x-auto pb-2 mb-8"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => onChangeCategory('all')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeCategory === 'all' ? 'mk-filter-all-active' : 'mk-filter-idle'
            }`}
          >
            {lang === 'ar' ? 'الكل' : 'All'}
          </button>

          {categories.map((cat) => {
            const selected = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onChangeCategory(cat.key)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selected ? 'mk-filter-active' : 'mk-filter-idle'
                }`}
              >
                {t(cat.label, lang)}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        {filtered.length === 0 ? (
          <div className="py-16 px-6 text-center mk-radius-card border border-dashed mk-border bg-[var(--mk-bg)]">
            <p className="font-display text-lg font-bold">
              {lang === 'ar'
                ? 'لا توجد مشاريع في هذا التصنيف حالياً'
                : 'No projects in this category yet'}
            </p>
            <p className="text-sm mk-muted mt-2">
              {lang === 'ar'
                ? 'يمكنك إضافة مشاريع جديدة أو تغيير تصنيفها من لوحة التعديل.'
                : 'Add a new project or reassign existing work from the CMS panel.'}
            </p>
            <button
              type="button"
              onClick={() => onChangeCategory('all')}
              className="mt-5 px-4 py-2 mk-btn-primary text-xs font-semibold cursor-pointer"
            >
              {lang === 'ar' ? 'عرض جميع المشاريع' : 'Show all projects'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => {
              const coverSrc = resolveMediaSrc(
                mediaMap,
                project.coverMediaId,
                project.coverUrl,
              );
              const validLink = safeUrl(project.projectUrl);
              const hasVideo = project.showVideoPreview && Boolean(project.videoUrl?.trim());
              const hasLink = project.showProjectLink && Boolean(validLink);

              return (
                <article
                  key={project.id}
                  className="group flex flex-col h-full overflow-hidden border mk-card-alt mk-card-interactive"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[color-mix(in_srgb,var(--mk-text)_6%,var(--mk-bg))] cursor-pointer text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--mk-primary)]"
                    aria-label={`${lang === 'ar' ? 'عرض تفاصيل مشروع' : 'Open case study'} ${t(project.title, lang)}`}
                  >
                    <SmartImage
                      src={coverSrc}
                      alt={t(project.title, lang)}
                      fallbackLabel={t(project.title, lang)}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    {hasVideo && (
                      <span
                        className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/35 transition-colors"
                        aria-hidden="true"
                      >
                        <span className="w-12 h-12 rounded-full bg-white/90 text-[#0D0E11] flex items-center justify-center shadow-sm">
                          <Play className="w-5 h-5 fill-current ms-0.5" />
                        </span>
                      </span>
                    )}
                  </button>

                  <div className={`p-5 flex flex-col flex-1 justify-between gap-4 ${align.text}`}>
                    <div className={`flex flex-col ${align.items}`}>
                      <div
                        className={`w-full flex items-center gap-2 text-xs mk-muted mb-1.5 ${
                          alignment === 'center'
                            ? 'justify-center'
                            : alignment === 'right'
                              ? 'justify-end'
                              : 'justify-start'
                        }`}
                      >
                        <span className="truncate">
                          {categoryMap.get(project.categoryKey) ?? project.categoryKey}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums shrink-0">{project.year}</span>
                      </div>

                      <h3 className="font-display text-lg font-bold leading-snug w-full">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className={`${align.text} w-full hover:text-[var(--mk-primary)] transition-colors cursor-pointer`}
                        >
                          {t(project.title, lang)}
                        </button>
                      </h3>

                      <p className="text-sm mk-muted leading-relaxed mt-2 line-clamp-2 w-full">
                        {t(project.summary, lang)}
                      </p>
                    </div>

                    <div
                      className={`pt-3 border-t mk-border flex flex-wrap items-center gap-2 text-xs ${
                        alignment === 'center'
                          ? 'justify-center'
                          : alignment === 'right'
                            ? 'justify-end'
                            : alignment === 'left'
                              ? 'justify-start'
                              : 'justify-between'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="font-semibold hover:text-[var(--mk-primary)] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {lang === 'ar' ? 'دراسة الحالة' : 'Case study'}
                      </button>

                      <div className="flex items-center gap-3 mk-muted">
                        {hasVideo && (
                          <span className="inline-flex items-center gap-1">
                            <Play className="w-3 h-3" aria-hidden="true" />
                            <span>{lang === 'ar' ? 'فيديو' : 'Video'}</span>
                          </span>
                        )}
                        {hasLink && validLink && (
                          <a
                            href={validLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:text-[var(--mk-primary)] transition-colors"
                            aria-label={`${lang === 'ar' ? 'رابط خارجي لمشروع' : 'External link for'} ${t(project.title, lang)}`}
                          >
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{lang === 'ar' ? 'معاينة' : 'Live'}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
