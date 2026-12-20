import { useEffect } from 'react';
import { ArrowUpLeft, ArrowUpRight, Check, X } from 'lucide-react';
import type { Language, ServiceItem } from '../types';
import { t } from '../utils/portfolioLogic';

interface ServiceModalProps {
  service: ServiceItem | null;
  lang: Language;
  onClose: () => void;
  onFilterPortfolio: (categoryKey: string) => void;
  onRequestQuote: (categoryKey: string) => void;
}

export function ServiceModal({
  service,
  lang,
  onClose,
  onFilterPortfolio,
  onRequestQuote,
}: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [service, onClose]);

  if (!service) return null;
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] text-[#0D0E11] dark:text-[#F4F4F5] p-6 sm:p-8 shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#2563EB] dark:text-[#3B82F6] tabular-nums">
              {service.number} · {lang === 'ar' ? 'تفاصيل الخدمة' : 'Service Details'}
            </span>
            <h2
              id="service-modal-title"
              className="font-display text-2xl font-bold leading-snug"
            >
              {t(service.title, lang)}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
            className="w-9 h-9 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-center hover:bg-[#F4F4F2] dark:hover:bg-[#18181B] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
          {t(service.summary, lang)}
        </p>

        <div className="space-y-3 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A]">
          <h3 className="font-display text-sm font-bold">
            {lang === 'ar' ? 'أبرز المخرجات' : 'Key Deliverables'}
          </h3>
          <ul className="space-y-2.5">
            {service.deliverables.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-[#52525B] dark:text-[#A1A1AA]"
              >
                <Check
                  className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{t(item, lang)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-[#F8F8F6] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-[#27272A] text-xs">
          <div>
            <span className="block text-[#71717A] dark:text-[#A1A1AA]">
              {lang === 'ar' ? 'المدة المعتادة' : 'Typical Timeline'}
            </span>
            <span className="block font-semibold mt-1 text-[#0D0E11] dark:text-[#F4F4F5]">
              {t(service.timeline, lang)}
            </span>
          </div>
          <div>
            <span className="block text-[#71717A] dark:text-[#A1A1AA]">
              {lang === 'ar' ? 'مناسب لـ' : 'Best For'}
            </span>
            <span className="block font-semibold mt-1 text-[#0D0E11] dark:text-[#F4F4F5]">
              {t(service.idealFor, lang)}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestQuote(service.categoryKey);
            }}
            className="px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            {lang === 'ar' ? 'اطلب هذه الخدمة' : 'Request this service'}
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onFilterPortfolio(service.categoryKey);
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D0E11] dark:text-[#F4F4F5] hover:text-[#2563EB] dark:hover:text-[#3B82F6] cursor-pointer"
          >
            <span>{lang === 'ar' ? 'عرض مشاريعها' : 'Filter portfolio'}</span>
            <ArrowIcon className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
