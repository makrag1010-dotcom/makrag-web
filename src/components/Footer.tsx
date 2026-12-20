import type {
  Language,
  SectionConfig,
  ServiceItem,
  SiteIdentity,
} from '../types';
import { t } from '../utils/portfolioLogic';

interface FooterProps {
  identity: SiteIdentity;
  logoSrc: string;
  services: ServiceItem[];
  sections: SectionConfig[];
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onFilterPortfolio: (categoryKey: string) => void;
  onOpenCms: () => void;
}

export function Footer({
  identity,
  logoSrc,
  services,
  sections,
  lang,
  onToggleLang,
  onFilterPortfolio,
  onOpenCms,
}: FooterProps) {
  const visibleSections = sections.filter((s) => s.visible);

  return (
    <footer className="border-t mk-border mk-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a href="#hero" className="inline-flex items-center">
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt={identity.brandName || 'Makrageh'}
                  referrerPolicy="no-referrer"
                  className="h-8 w-auto max-w-[150px] object-contain"
                />
              ) : (
                <span className="font-display text-2xl font-bold tracking-tight">
                  {identity.brandName || 'Makrageh'}
                </span>
              )}
            </a>
            <p className="text-sm mk-muted max-w-sm leading-relaxed">
              {t(identity.tagline, lang)}
            </p>
            <p className="text-xs mk-muted">
              {t(identity.location, lang)}
            </p>
          </div>

          {/* Services Summary */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display text-sm font-bold">
              {lang === 'ar' ? 'الخدمات' : 'Services'}
            </h3>
            <ul className="space-y-2 text-sm mk-muted">
              {services.map((srv) => (
                <li key={srv.id}>
                  <button
                    type="button"
                    onClick={() => onFilterPortfolio(srv.categoryKey)}
                    className="hover:text-[var(--mk-primary)] transition-colors text-start cursor-pointer"
                  >
                    {t(srv.title, lang)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Language */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-bold">
              {lang === 'ar' ? 'روابط سريعة' : 'Quick Links'}
            </h3>
            <ul className="space-y-2 text-sm mk-muted">
              {visibleSections.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="hover:text-[var(--mk-primary)] transition-colors"
                  >
                    {t(sec.label, lang)}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenCms}
                  className="hover:text-[var(--mk-primary)] transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? 'لوحة التعديل' : 'CMS Panel'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t mk-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs mk-muted">
            {t(identity.copyright, lang)}
          </p>

          <div
            role="group"
            aria-label={lang === 'ar' ? 'اللغة' : 'Language'}
            className="flex items-center gap-2 text-xs"
          >
            <button
              type="button"
              onClick={() => onToggleLang('ar')}
              className={`px-2.5 py-1 mk-radius-btn cursor-pointer transition-colors ${
                lang === 'ar'
                  ? 'font-semibold mk-primary-text bg-[color-mix(in_srgb,var(--mk-text)_6%,transparent)]'
                  : 'mk-muted hover:text-[var(--mk-text)]'
              }`}
            >
              العربية
            </button>
            <span className="mk-muted">·</span>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`px-2.5 py-1 mk-radius-btn cursor-pointer transition-colors ${
                lang === 'en'
                  ? 'font-semibold mk-primary-text bg-[color-mix(in_srgb,var(--mk-text)_6%,transparent)]'
                  : 'mk-muted hover:text-[var(--mk-text)]'
              }`}
            >
              English
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
