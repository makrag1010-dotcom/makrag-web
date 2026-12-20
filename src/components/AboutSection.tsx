import type { CSSProperties } from 'react';
import { User } from 'lucide-react';
import type {
  AboutContent,
  CardAlignment,
  Language,
  MediaAssetRecord,
  SectionColorOverride,
} from '../types';
import { t } from '../utils/portfolioLogic';
import { resolveMediaSrc } from '../utils/mediaStore';
import { computeSectionOverrideVars, getAlignmentClasses } from '../utils/themeEngine';

interface AboutSectionProps {
  about: AboutContent;
  mediaMap: Record<string, MediaAssetRecord>;
  lang: Language;
  alignment?: CardAlignment;
  sectionColor?: SectionColorOverride;
}

export function AboutSection({
  about,
  mediaMap,
  lang,
  alignment = 'auto',
  sectionColor,
}: AboutSectionProps) {
  const avatarSrc = resolveMediaSrc(mediaMap, about.avatarMediaId, about.avatarUrl);
  const avatarSize = Math.min(320, Math.max(110, Number(about.avatarSize) || 200));
  const align = getAlignmentClasses(alignment);
  const overrideVars = computeSectionOverrideVars(sectionColor) as CSSProperties | undefined;

  return (
    <section
      id="about"
      style={overrideVars}
      className="scroll-mt-16 py-16 lg:py-24 border-t mk-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Circular Avatar Column */}
          <div className="lg:col-span-4 flex justify-center lg:justify-center">
            <div
              className="rounded-full overflow-hidden border-2 mk-border flex items-center justify-center shrink-0 transition-all duration-300"
              style={{
                width: `${avatarSize}px`,
                height: `${avatarSize}px`,
                maxWidth: '100%',
                aspectRatio: '1 / 1',
                backgroundColor: 'var(--mk-primary-soft)',
                boxShadow: 'var(--mk-card-shadow)',
              }}
            >
              {avatarSrc ? (
                <img
                  src={avatarSrc}
                  alt={t(about.name, lang) || 'Designer Portrait'}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center gap-2 mk-primary-text">
                  <User
                    style={{
                      width: `${Math.round(avatarSize * 0.34)}px`,
                      height: `${Math.round(avatarSize * 0.34)}px`,
                    }}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Bio & Facts Column */}
          <div className={`lg:col-span-8 space-y-5 ${align.text}`}>
            <div className="space-y-2">
              {t(about.kicker, lang) && (
                <p className="text-xs sm:text-sm font-medium mk-primary-text">
                  {t(about.kicker, lang)}
                </p>
              )}
              <h2 className="font-display mk-heading-lg font-bold leading-tight">
                {t(about.name, lang)}
              </h2>
              {t(about.role, lang) && (
                <p className="text-sm sm:text-base font-medium mk-muted">
                  {t(about.role, lang)}
                </p>
              )}
            </div>

            <p
              className={`text-sm sm:text-base leading-relaxed mk-muted max-w-3xl whitespace-pre-line ${align.self}`}
            >
              {t(about.bio, lang)}
            </p>

            {about.facts.length > 0 && (
              <div className="pt-5 border-t mk-border grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
                {about.facts.map((fact) => (
                  <div key={fact.id} className="space-y-1 min-w-0">
                    <span className="block text-[11px] sm:text-xs mk-muted">
                      {t(fact.label, lang)}
                    </span>
                    <span className="block text-sm font-semibold">
                      {t(fact.value, lang)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
