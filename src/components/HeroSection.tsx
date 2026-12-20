import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import type {
  CategoryItem,
  HeroContent,
  IconsConfig,
  Language,
  MediaAssetRecord,
  ProjectItem,
  SectionColorOverride,
} from '../types';
import { t } from '../utils/portfolioLogic';
import { resolveMediaSrc } from '../utils/mediaStore';
import { computeSectionOverrideVars } from '../utils/themeEngine';
import { SmartImage } from './SmartImage';
import { DynamicIcon, resolveIconColor } from './DynamicIcon';

interface HeroSectionProps {
  hero: HeroContent;
  projects: ProjectItem[];
  categories: CategoryItem[];
  mediaMap: Record<string, MediaAssetRecord>;
  iconsConfig: IconsConfig;
  sectionColor?: SectionColorOverride;
  lang: Language;
  onSelectProject: (project: ProjectItem) => void;
  onExploreWork: () => void;
  onRequestQuote: () => void;
}

export function HeroSection({
  hero,
  projects,
  categories,
  mediaMap,
  iconsConfig,
  sectionColor,
  lang,
  onSelectProject,
  onExploreWork,
  onRequestQuote,
}: HeroSectionProps) {
  const showcaseProjects = projects.slice(0, 4);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (activeIndex >= showcaseProjects.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, showcaseProjects.length]);

  useEffect(() => {
    if (showcaseProjects.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % showcaseProjects.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [showcaseProjects.length]);

  const activeProject = showcaseProjects[activeIndex] ?? projects[0];
  const categoryMap = new Map(categories.map((c) => [c.key, t(c.label, lang)]));
  const CardArrow = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;
  const btnIconSize = Math.min(22, Math.max(14, iconsConfig.size - 2));
  const iconColor = resolveIconColor(iconsConfig);

  const overrideVars = computeSectionOverrideVars(sectionColor) as CSSProperties | undefined;

  return (
    <section id="hero" style={overrideVars} className="scroll-mt-16 pt-10 pb-14 lg:pt-16 lg:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Typographic Lead Column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <p className="text-xs sm:text-sm font-medium mk-primary-text tracking-wide">
                {t(hero.kicker, lang)}
              </p>

              <h1
                className="font-display mk-heading-xl font-bold leading-[1.15]"
                style={{ textWrap: 'balance' }}
              >
                {t(hero.headline, lang)}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed mk-muted max-w-xl">
                {t(hero.subtitle, lang)}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onExploreWork}
                  className="mk-btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                >
                  <span>{t(hero.primaryCta, lang)}</span>
                  <DynamicIcon
                    choice={iconsConfig.heroPrimaryButton}
                    fallbackName={lang === 'ar' ? 'ArrowDownLeft' : 'ArrowDownRight'}
                    mediaMap={mediaMap}
                    size={btnIconSize}
                  />
                </button>
                <button
                  type="button"
                  onClick={onRequestQuote}
                  className="mk-btn-secondary inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t(hero.secondaryCta, lang)}</span>
                  <DynamicIcon
                    choice={iconsConfig.heroSecondaryButton}
                    fallbackName="None"
                    mediaMap={mediaMap}
                    size={btnIconSize}
                    color={iconColor}
                  />
                </button>
              </div>
            </div>

            <div className="pt-6 border-t mk-border flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm mk-muted">
              <span>{t(hero.featuredLabel, lang)}</span>
              <span aria-hidden="true">·</span>
              <span>
                {lang === 'ar'
                  ? 'هوية · تغليف · لوحات · سوشيال · فيديو · ويب'
                  : 'Identity · Packaging · Signage · Social · Video · Web'}
              </span>
            </div>
          </div>

          {/* Interactive Featured Work Showcase Column */}
          <div className="lg:col-span-6 flex flex-col">
            {activeProject && (
              <div className="mk-card flex flex-col h-full overflow-hidden border">
                <button
                  type="button"
                  onClick={() => onSelectProject(activeProject)}
                  className="group relative flex-1 min-h-[280px] sm:min-h-[340px] lg:min-h-[360px] w-full overflow-hidden text-start cursor-pointer focus-visible:outline-none"
                  aria-label={t(activeProject.title, lang)}
                >
                  <SmartImage
                    src={resolveMediaSrc(
                      mediaMap,
                      activeProject.coverMediaId,
                      activeProject.coverUrl,
                    )}
                    alt={t(activeProject.title, lang)}
                    loading="eager"
                    fallbackLabel={t(activeProject.title, lang)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-xs text-white/80 mb-1 flex items-center gap-2">
                        <span>{categoryMap.get(activeProject.categoryKey) ?? activeProject.categoryKey}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{activeProject.year}</span>
                      </p>
                      <h2 className="font-display text-lg sm:text-xl font-bold text-white leading-snug line-clamp-2">
                        {t(activeProject.title, lang)}
                      </h2>
                    </div>
                    <span className="w-10 h-10 mk-radius-inner bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center text-white shrink-0 transition-colors">
                      <CardArrow className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>

                {showcaseProjects.length > 1 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 border-t mk-border">
                    {showcaseProjects.map((item, idx) => {
                      const isActive = idx === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-pressed={isActive}
                          className={`px-3 py-3 text-start transition-colors cursor-pointer border-b sm:border-b-0 ${
                            idx > 0 ? 'sm:border-s mk-border' : ''
                          } ${isActive ? 'opacity-100' : 'opacity-65 hover:opacity-100'}`}
                          style={
                            isActive
                              ? { backgroundColor: 'var(--mk-primary-soft)' }
                              : undefined
                          }
                        >
                          <span className="block text-xs font-medium truncate">
                            {categoryMap.get(item.categoryKey) ?? item.categoryKey}
                          </span>
                          <span
                            className="mt-1.5 block h-0.5 rounded-full transition-all"
                            style={{
                              width: isActive ? '100%' : '16px',
                              backgroundColor: isActive
                                ? 'var(--mk-primary)'
                                : 'var(--mk-border)',
                            }}
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Full-Width 4-Column Stats Row below the split */}
        <div className="mt-10 lg:mt-14 pt-8 border-t mk-border grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {hero.stats.slice(0, 4).map((stat) => (
            <div key={stat.id} className="space-y-1">
              <p
                dir="ltr"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight tabular-nums inline-block"
              >
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm mk-muted">
                {t(stat.label, lang)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
