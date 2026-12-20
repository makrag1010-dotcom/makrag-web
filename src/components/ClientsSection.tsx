import type { CSSProperties } from 'react';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import type {
  CardAlignment,
  ClientItem,
  Language,
  MediaAssetRecord,
  SectionColorOverride,
} from '../types';
import { safeUrl, t } from '../utils/portfolioLogic';
import { resolveMediaSrc } from '../utils/mediaStore';
import { computeSectionOverrideVars, getAlignmentClasses } from '../utils/themeEngine';

interface ClientsSectionProps {
  clients: ClientItem[];
  mediaMap: Record<string, MediaAssetRecord>;
  lang: Language;
  clientLogoHeight?: number;
  alignment?: CardAlignment;
  sectionColor?: SectionColorOverride;
}

export function ClientsSection({
  clients,
  mediaMap,
  lang,
  clientLogoHeight = 64,
  alignment = 'auto',
  sectionColor,
}: ClientsSectionProps) {
  if (clients.length === 0) return null;
  const ExternalIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;
  const safeLogoH = Math.min(128, Math.max(32, Number(clientLogoHeight) || 64));
  const monogramSize = Math.min(84, Math.max(40, Math.round(safeLogoH * 0.85)));
  const align = getAlignmentClasses(alignment);
  const overrideVars = computeSectionOverrideVars(sectionColor) as CSSProperties | undefined;

  return (
    <section
      id="clients"
      style={overrideVars}
      className="scroll-mt-16 py-12 lg:py-16 border-y mk-band"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold">
              {lang === 'ar' ? 'علامات وشركاء نجاح' : 'Trusted by Growing Brands'}
            </h2>
            <p className="text-xs sm:text-sm mk-muted mt-0.5">
              {lang === 'ar'
                ? 'شراكات إبداعية عبر العمارة، القهوة المختصة، التجزئة، والإنتاج الرقمي.'
                : 'Creative partnerships across architecture, coffee, retail, and digital media.'}
            </p>
          </div>
          <span className="text-xs mk-muted tabular-nums">
            {clients.length}{' '}
            {lang === 'ar' ? 'عملاء مميزون' : 'Featured clients'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-3.5 sm:gap-4">
          {clients.map((client) => {
            const logoSrc = resolveMediaSrc(mediaMap, client.logoMediaId, client.logoUrl);
            const href = safeUrl(client.url);
            const isExternal = Boolean(href && href.startsWith('http'));
            const content = (
              <div
                className={`group h-full p-4 sm:p-5 border mk-card-alt mk-card-interactive flex flex-col justify-between gap-4 ${align.items} ${align.text}`}
              >
                <div
                  className={`relative w-full flex items-center gap-2 ${
                    alignment === 'center'
                      ? 'justify-center'
                      : alignment === 'right'
                        ? 'justify-end'
                        : alignment === 'left'
                          ? 'justify-start'
                          : 'justify-between'
                  }`}
                >
                  {logoSrc ? (
                    <img
                      src={logoSrc}
                      alt={t(client.name, lang)}
                      referrerPolicy="no-referrer"
                      style={{ height: `${safeLogoH}px` }}
                      className="w-auto max-w-full object-contain opacity-95 group-hover:opacity-100 transition-all duration-200"
                    />
                  ) : (
                    <span
                      style={{ width: `${monogramSize}px`, height: `${monogramSize}px` }}
                      className="mk-radius-inner border mk-border bg-[var(--mk-surface)] flex items-center justify-center font-display text-sm sm:text-base font-bold tracking-wider shrink-0"
                    >
                      {client.monogram || t(client.name, 'en').slice(0, 2).toUpperCase()}
                    </span>
                  )}
                  {isExternal && alignment === 'auto' && (
                    <ExternalIcon
                      className="w-3.5 h-3.5 mk-muted opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <div className="min-w-0 w-full">
                  <p className="text-sm font-semibold truncate">
                    {t(client.name, lang)}
                  </p>
                  <p className="text-xs mk-muted truncate mt-0.5">
                    {t(client.sector, lang)}
                  </p>
                </div>
              </div>
            );

            if (isExternal && href) {
              return (
                <a
                  key={client.id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mk-primary)] mk-radius-card"
                >
                  {content}
                </a>
              );
            }

            return <div key={client.id}>{content}</div>;
          })}
        </div>
      </div>
    </section>
  );
}
