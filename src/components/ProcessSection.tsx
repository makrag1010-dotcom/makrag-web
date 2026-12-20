import type { CSSProperties } from 'react';
import type {
  CardAlignment,
  Language,
  ProcessStep,
  SectionColorOverride,
} from '../types';
import { t } from '../utils/portfolioLogic';
import { computeSectionOverrideVars, getAlignmentClasses } from '../utils/themeEngine';

interface ProcessSectionProps {
  steps: ProcessStep[];
  lang: Language;
  alignment?: CardAlignment;
  sectionColor?: SectionColorOverride;
}

export function ProcessSection({
  steps,
  lang,
  alignment = 'auto',
  sectionColor,
}: ProcessSectionProps) {
  const align = getAlignmentClasses(alignment);
  const overrideVars = computeSectionOverrideVars(sectionColor) as CSSProperties | undefined;

  return (
    <section id="process" style={overrideVars} className="scroll-mt-16 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 lg:mb-12">
          <p className="text-xs sm:text-sm font-medium mk-primary-text mb-2">
            {lang === 'ar' ? 'آلية العمل' : 'How We Work'}
          </p>
          <h2 className="font-display mk-heading-lg font-bold leading-tight">
            {lang === 'ar'
              ? 'ثلاث خطوات واضحة من الفكرة الأولى حتى التسليم النهائي.'
              : 'Three clear steps from initial brief to final handover.'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step) => (
            <article
              key={step.id}
              className={`p-6 lg:p-8 border mk-card mk-card-interactive flex flex-col justify-between gap-6 ${align.text}`}
            >
              <div className={`space-y-4 flex flex-col ${align.items}`}>
                <span className="font-display text-3xl font-bold mk-primary-text tabular-nums block">
                  {step.number}
                </span>
                <h3 className="font-display text-xl font-bold w-full">
                  {t(step.title, lang)}
                </h3>
                <p className="text-sm sm:text-base mk-muted leading-relaxed w-full">
                  {t(step.description, lang)}
                </p>
              </div>
              <p className="pt-4 border-t mk-border text-xs mk-muted">
                {lang === 'ar' ? 'المخرج:' : 'Output:'}{' '}
                <span className="text-[var(--mk-text)] font-medium">
                  {t(step.deliverable, lang)}
                </span>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
