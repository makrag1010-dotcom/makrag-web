import { useState } from 'react';
import { Menu, Moon, SlidersHorizontal, Sun, X } from 'lucide-react';
import type { Language, SectionConfig, SiteIdentity, Theme } from '../types';

interface HeaderProps {
  identity: SiteIdentity;
  logoSrc: string;
  headerLogoHeight: number;
  sections: SectionConfig[];
  lang: Language;
  theme: Theme;
  onToggleLang: (lang: Language) => void;
  onToggleTheme: () => void;
  onOpenCms: () => void;
}

const NAV_LABELS: Record<SectionConfig['id'], { ar: string; en: string }> = {
  hero: { ar: 'الرئيسية', en: 'Home' },
  about: { ar: 'نبذة عني', en: 'About' },
  services: { ar: 'الخدمات', en: 'Services' },
  portfolio: { ar: 'الأعمال', en: 'Work' },
  clients: { ar: 'العملاء', en: 'Clients' },
  process: { ar: 'آلية العمل', en: 'Process' },
  contact: { ar: 'تواصل', en: 'Contact' },
};

const NAV_ORDER: SectionConfig['id'][] = [
  'hero',
  'about',
  'services',
  'portfolio',
  'clients',
  'process',
  'contact',
];

export function Header({
  identity,
  logoSrc,
  headerLogoHeight,
  sections,
  lang,
  theme,
  onToggleLang,
  onToggleTheme,
  onOpenCms,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const visibleIds = new Set(
    sections.filter((s) => s.visible).map((s) => s.id),
  );
  const navItems = NAV_ORDER.filter((id) => visibleIds.has(id));
  const safeLogoH = Math.min(96, Math.max(24, Number(headerLogoHeight) || 36));
  const headerMinH = Math.max(64, safeLogoH + 24);

  return (
    <header className="sticky top-0 z-40 border-b mk-header backdrop-blur-md">
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8"
        style={{ minHeight: `${headerMinH}px`, paddingBlock: '8px' }}
      >
        {/* Zone 1: Brand mark (image upload or wordmark) */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mk-primary)] rounded-md"
          aria-label={identity.brandName || 'Makrageh'}
        >
          {logoSrc ? (
            <img
              src={logoSrc}
              alt={identity.brandName || 'Makrageh'}
              referrerPolicy="no-referrer"
              style={{ height: `${safeLogoH}px` }}
              className="w-auto max-w-[240px] object-contain transition-[height] duration-150"
            />
          ) : (
            <span
              className="font-display font-bold tracking-tight whitespace-nowrap transition-[font-size] duration-150"
              style={{ fontSize: `${Math.round(Math.min(34, Math.max(18, safeLogoH * 0.56)))}px` }}
            >
              {identity.brandName || 'Makrageh'}
            </span>
          )}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden lg:flex items-center gap-6"
        >
          {navItems.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="text-sm font-medium mk-muted hover:text-[var(--mk-text)] transition-colors whitespace-nowrap shrink-0 py-1 relative after:content-[''] after:absolute after:bottom-0 after:inset-x-0 after:h-[1.5px] after:bg-[var(--mk-primary)] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-center"
            >
              {NAV_LABELS[id][lang]}
            </a>
          ))}
        </nav>

        {/* Zone 3: Quick tools (AR|EN, Theme, CMS Panel) */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label={lang === 'ar' ? 'تبديل اللغة' : 'Language switcher'}
            className="flex items-center p-0.5 mk-radius-btn border mk-border bg-[color-mix(in_srgb,var(--mk-text)_6%,transparent)]"
          >
            <button
              type="button"
              onClick={() => onToggleLang('ar')}
              aria-pressed={lang === 'ar'}
              className={`px-2 py-1 text-xs font-semibold mk-radius-btn transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'ar'
                  ? 'bg-[var(--mk-surface)] text-[var(--mk-text)] shadow-xs'
                  : 'mk-muted hover:text-[var(--mk-text)]'
              }`}
            >
              AR
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2 py-1 text-xs font-semibold mk-radius-btn transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[var(--mk-surface)] text-[var(--mk-text)] shadow-xs'
                  : 'mk-muted hover:text-[var(--mk-text)]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? lang === 'ar'
                  ? 'تفعيل الوضع النهاري'
                  : 'Switch to light mode'
                : lang === 'ar'
                  ? 'تفعيل الوضع الليلي'
                  : 'Switch to dark mode'
            }
            className="w-9 h-9 flex items-center justify-center mk-radius-btn border mk-border bg-[var(--mk-surface)] hover:border-[var(--mk-primary)] transition-colors cursor-pointer shrink-0"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCms}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold mk-btn-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'ar' ? 'لوحة التعديل' : 'CMS Panel'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={lang === 'ar' ? 'القائمة' : 'Toggle menu'}
            className="lg:hidden w-9 h-9 flex items-center justify-center mk-radius-btn border mk-border bg-[var(--mk-surface)] cursor-pointer shrink-0"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t mk-border bg-[var(--mk-bg)] px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label={lang === 'ar' ? 'تنقل الجوال' : 'Mobile navigation'}>
            {navItems.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm font-medium mk-radius-btn hover:bg-[color-mix(in_srgb,var(--mk-text)_6%,transparent)] transition-colors"
              >
                {NAV_LABELS[id][lang]}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCms();
              }}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold mk-btn-primary cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'ar' ? 'لوحة التعديل' : 'CMS Panel'}</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
