import type { CSSProperties } from 'react';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import type {
  CardAlignment,
  IconsConfig,
  Language,
  MediaAssetRecord,
  SectionColorOverride,
  ServiceItem,
} from '../types';
import { t } from '../utils/portfolioLogic';
import { computeSectionOverrideVars, getAlignmentClasses } from '../utils/themeEngine';
import { DynamicIcon, resolveIconColor } from './DynamicIcon';

interface ServicesSectionProps {
  services: ServiceItem[];
  iconsConfig: IconsConfig;
  serviceIconSize?: number;
  mediaMap: Record<string, MediaAssetRecord>;
  lang: Language;
  alignment?: CardAlignment;
  sectionColor?: SectionColorOverride;
  onFilterPortfolio: (categoryKey: string) => void;
  onOpenServiceDetails: (service: ServiceItem) => void;
}

export function ServicesSection({
  services,
  iconsConfig,
  serviceIconSize,
  mediaMap,
  lang,
  alignment = 'auto',
  sectionColor,
  onFilterPortfolio,
  onOpenServiceDetails,
}: ServicesSectionProps) {
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;
  const iconColor = resolveIconColor(iconsConfig);
  const safeIconSize = Math.min(48, Math.max(14, Number(serviceIconSize ?? iconsConfig.size) || 24));
  const boxSize = Math.max(44, safeIconSize + 22);
  const align = getAlignmentClasses(alignment);
  const overrideVars = computeSectionOverrideVars(sectionColor) as CSSProperties | undefined;

  return (
    <section id="services" style={overrideVars} className="scroll-mt-16 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 lg:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium mk-primary-text mb-2">
              {lang === 'ar' ? 'الخدمات المتخصصة' : 'Core Capabilities'}
            </p>
            <h2
              className="font-display mk-heading-lg font-bold leading-tight"
              style={{ textWrap: 'balance' }}
            >
              {lang === 'ar'
                ? 'ستة مسارات إبداعية تغطي رحلة علامتك من الفكرة إلى الإطلاق.'
                : 'Six creative disciplines covering your brand from concept to launch.'}
            </h2>
          </div>
          <p className="text-sm mk-muted max-w-sm">
            {lang === 'ar'
              ? 'اختر أي خدمة لتصفية المشاريع المرتبطة بها أو استعراض تفاصيل المخرجات والمدة.'
              : 'Select any service to jump straight to related work or inspect deliverables and timelines.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {services.map((service) => {
            const customIconChoice = iconsConfig.services[service.id];
            return (
              <article
                key={service.id}
                className={`mk-card mk-card-interactive group p-6 border flex flex-col justify-between gap-6 ${align.text}`}
              >
                <div className={`space-y-4 flex flex-col ${align.items}`}>
                  <div
                    className={`w-full flex items-center gap-3 ${
                      alignment === 'center'
                        ? 'justify-center flex-col gap-2'
                        : alignment === 'right'
                          ? 'justify-end'
                          : alignment === 'left'
                            ? 'justify-start'
                            : 'justify-between'
                    }`}
                  >
                    <span
                      className="mk-radius-inner border mk-border flex items-center justify-center transition-colors shrink-0"
                      style={{
                        width: `${boxSize}px`,
                        height: `${boxSize}px`,
                        backgroundColor: 'var(--mk-primary-soft)',
                      }}
                    >
                      <DynamicIcon
                        choice={customIconChoice}
                        fallbackName={service.icon}
                        mediaMap={mediaMap}
                        size={safeIconSize}
                        color={iconColor ?? 'var(--mk-primary)'}
                      />
                    </span>
                    <span className="text-xs font-medium mk-muted tabular-nums">
                      {service.number}
                    </span>
                  </div>

                  <div className="w-full">
                    <h3 className="font-display text-lg font-bold leading-snug">
                      {t(service.title, lang)}
                    </h3>
                    <p className="text-sm mk-muted leading-relaxed mt-2">
                      {t(service.summary, lang)}
                    </p>
                  </div>

                  <p className="w-full text-xs mk-muted pt-2 border-t mk-border">
                    {lang === 'ar' ? 'المدة المعتادة:' : 'Typical timeline:'}{' '}
                    <span className="font-medium" style={{ color: 'var(--mk-text)' }}>
                      {t(service.timeline, lang)}
                    </span>
                  </p>
                </div>

                <div
                  className={`flex flex-wrap items-center gap-2 pt-2 ${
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
                    onClick={() => onFilterPortfolio(service.categoryKey)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold mk-primary-text hover:underline cursor-pointer whitespace-nowrap"
                  >
                    <span>
                      {lang === 'ar' ? 'عرض الأعمال المرتبطة' : 'View related work'}
                    </span>
                    <ArrowIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenServiceDetails(service)}
                    className="text-xs font-medium mk-muted hover:opacity-100 cursor-pointer whitespace-nowrap px-2.5 py-1.5 mk-radius-btn transition-colors"
                  >
                    {lang === 'ar' ? 'تفاصيل الخدمة' : 'Details'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
