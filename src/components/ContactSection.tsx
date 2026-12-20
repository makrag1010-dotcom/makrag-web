import { useState, type CSSProperties, type FormEvent } from 'react';
import {
  ArrowUpLeft,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
} from 'lucide-react';
import type {
  ContactInfo,
  ContactSubmission,
  IconsConfig,
  Language,
  MediaAssetRecord,
  SectionColorOverride,
  ServiceItem,
} from '../types';
import {
  buildWhatsappLink,
  makeId,
  safeUrl,
  t,
  validateContactForm,
} from '../utils/portfolioLogic';
import { computeSectionOverrideVars } from '../utils/themeEngine';
import { DynamicIcon, resolveIconColor } from './DynamicIcon';

function WhatsAppGlyph({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.5 1.34 5.02L2 22l5.12-1.34a10.02 10.02 0 0 0 4.92 1.26h.01c5.52 0 10.01-4.49 10.01-10.02C22.06 6.49 17.56 2 12.04 2Zm5.83 14.16c-.25.7-1.45 1.35-2.01 1.43-.52.08-1.18.11-1.91-.12-.44-.14-1.01-.33-1.74-.64-3.06-1.32-5.06-4.41-5.21-4.61-.15-.2-1.24-1.65-1.24-3.15 0-1.5.78-2.24 1.06-2.55.28-.3.6-.38.8-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.28.1 1.75.83 2.05.98.3.15.5.22.58.35.07.12.07.72-.18 1.42Z" />
    </svg>
  );
}

interface ContactSectionProps {
  contact: ContactInfo;
  services: ServiceItem[];
  iconsConfig: IconsConfig;
  mediaMap: Record<string, MediaAssetRecord>;
  sectionColor?: SectionColorOverride;
  lang: Language;
  preselectedService: string;
  onSubmitInquiry: (submission: ContactSubmission) => void;
}

export function ContactSection({
  contact,
  services,
  iconsConfig,
  mediaMap,
  sectionColor,
  lang,
  preselectedService,
  onSubmitInquiry,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [serviceKey, setServiceKey] = useState(
    preselectedService || services[0]?.categoryKey || '',
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedServiceKey =
    serviceKey || preselectedService || services[0]?.categoryKey || '';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateContactForm(
      { name, email, serviceKey: selectedServiceKey, message },
      lang,
    );
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    onSubmitInquiry({
      id: makeId('inq'),
      name: name.trim(),
      email: email.trim(),
      serviceKey: selectedServiceKey,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    });
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  const defaultWaMsg =
    lang === 'ar'
      ? 'مرحباً Makrageh، أرغب في الاستفسار عن مشروع تصميم.'
      : 'Hello Makrageh, I would like to discuss a design project.';
  const waPrefill = t(contact.whatsappMessage, lang) || defaultWaMsg;
  const waLabel =
    t(contact.whatsappButtonLabel, lang) ||
    (lang === 'ar' ? 'تواصل مباشرة عبر واتساب' : 'Chat Directly on WhatsApp');
  const whatsappHref = buildWhatsappLink(contact.whatsapp, waPrefill);
  const ExternalIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;
  const iconColor = resolveIconColor(iconsConfig);
  const overrideVars = computeSectionOverrideVars(sectionColor) as CSSProperties | undefined;

  return (
    <section
      id="contact"
      style={overrideVars}
      className="scroll-mt-16 py-16 lg:py-24 border-t mk-band"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Direct Contact Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-medium mk-primary-text">
                {lang === 'ar' ? 'ابدأ مشروعك' : 'Get in Touch'}
              </p>
              <h2 className="font-display mk-heading-lg font-bold leading-tight">
                {t(contact.headline, lang)}
              </h2>
              <p className="text-sm sm:text-base mk-muted leading-relaxed">
                {t(contact.subtitle, lang)}
              </p>
              <p className="text-xs mk-muted pt-1">
                {t(contact.availability, lang)}
              </p>
            </div>

            {/* Prominent Full-Width WhatsApp CTA */}
            <div className="pt-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 mk-radius-btn bg-[#25D366] hover:bg-[#1EBE5B] text-[#052914] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-11 h-11 rounded-full bg-[#052914]/12 flex items-center justify-center shrink-0">
                    <WhatsAppGlyph className="w-7 h-7" />
                  </span>
                  <div className="min-w-0 text-start">
                    <span className="block text-base sm:text-lg font-extrabold leading-tight truncate">
                      {waLabel}
                    </span>
                    <span
                      dir="ltr"
                      className="block text-xs sm:text-sm font-semibold opacity-80 tabular-nums mt-0.5 truncate text-left rtl:text-right"
                    >
                      {contact.phoneDisplay || `+${contact.whatsapp}`}
                    </span>
                  </div>
                </div>
                <ExternalIcon
                  className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="space-y-3 pt-4 border-t mk-border">
              {/* Direct Email + One-click Copy */}
              <div className="p-4 border mk-card-alt flex items-center justify-between gap-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <Mail
                    className="w-4.5 h-4.5 mk-primary-text shrink-0"
                    style={iconColor ? { color: iconColor } : undefined}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="block text-xs mk-muted">
                      {lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                    </span>
                    <span
                      dir="ltr"
                      className="block text-sm font-semibold group-hover:text-[var(--mk-primary)] transition-colors truncate"
                    >
                      {contact.email}
                    </span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={lang === 'ar' ? 'نسخ البريد الإلكتروني' : 'Copy email address'}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 mk-radius-inner border mk-border bg-[var(--mk-surface)] text-xs font-medium hover:border-[var(--mk-primary)] transition-colors shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 mk-primary-text" aria-hidden="true" />
                      <span>{lang === 'ar' ? 'تم النسخ' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'ar' ? 'نسخ' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Links with Custom Icon Manager */}
            {contact.socialLinks.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-1">
                {contact.socialLinks.map((soc) => {
                  const href = safeUrl(soc.url);
                  if (!href) return null;
                  const choice = iconsConfig.social[soc.id];
                  return (
                    <a
                      key={soc.id}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium mk-muted hover:text-[var(--mk-primary)] transition-colors"
                    >
                      <DynamicIcon
                        choice={choice}
                        fallbackName="ExternalLink"
                        mediaMap={mediaMap}
                        size={Math.max(14, Math.min(22, iconsConfig.size - 2))}
                        color={iconColor}
                      />
                      <span>{soc.platform}</span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Interactive Contact Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 border mk-card-alt space-y-5"
            >
              {submitted && (
                <div
                  role="status"
                  className="p-4 mk-radius-inner border border-[var(--mk-primary-border)] bg-[var(--mk-primary-soft)] text-sm flex items-center justify-between gap-3"
                >
                  <span className="flex items-center gap-2 font-medium">
                    <Check className="w-4 h-4 mk-primary-text shrink-0" aria-hidden="true" />
                    {lang === 'ar'
                      ? 'تم تسجيل رسالتك بنجاح وحفظها محلياً. يمكنك أيضاً إرسالها مباشرة عبر البريد أو واتساب.'
                      : 'Your message has been saved successfully. You can also reach out directly via email or WhatsApp.'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs underline shrink-0 cursor-pointer"
                  >
                    {lang === 'ar' ? 'إغلاق' : 'Dismiss'}
                  </button>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold mb-1.5"
                  >
                    {lang === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'ar' ? 'مثال: أحمد العتيبي' : 'Alex Morgan'}
                    className="w-full px-3.5 py-2.5 text-sm mk-radius-inner border mk-border bg-[var(--mk-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--mk-primary)]"
                  />
                  {errors.name && (
                    <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold mb-1.5"
                  >
                    {lang === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    dir="ltr"
                    className="w-full px-3.5 py-2.5 text-sm mk-radius-inner border mk-border bg-[var(--mk-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--mk-primary)]"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-service"
                  className="block text-xs font-semibold mb-1.5"
                >
                  {lang === 'ar' ? 'الخدمة المطلوبة' : 'Service Needed'}
                </label>
                <select
                  id="contact-service"
                  value={selectedServiceKey}
                  onChange={(e) => setServiceKey(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm mk-radius-inner border mk-border bg-[var(--mk-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--mk-primary)]"
                >
                  {services.map((srv) => (
                    <option key={srv.id} value={srv.categoryKey}>
                      {srv.number}. {t(srv.title, lang)}
                    </option>
                  ))}
                </select>
                {errors.serviceKey && (
                  <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                    {errors.serviceKey}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold mb-1.5"
                >
                  {lang === 'ar' ? 'وصف مختصر للمشروع' : 'Brief Project Description'}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === 'ar'
                      ? 'اذكر هدف المشروع، الموعد المقترح، وأي تفاصيل تهمك...'
                      : 'Tell me about your goals, timeline, and deliverables...'
                  }
                  className="w-full px-3.5 py-2.5 text-sm mk-radius-inner border mk-border bg-[var(--mk-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--mk-primary)] resize-y"
                />
                {errors.message && (
                  <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 mk-btn-primary text-sm font-semibold cursor-pointer whitespace-nowrap"
                >
                  <DynamicIcon
                    choice={iconsConfig.contactSubmitButton}
                    fallbackName="Send"
                    mediaMap={mediaMap}
                    size={Math.max(14, Math.min(24, iconsConfig.size - 1))}
                  />
                  <span>{lang === 'ar' ? 'إرسال طلب العرض' : 'Send Inquiry'}</span>
                </button>

                <span className="text-xs mk-muted">
                  {lang === 'ar'
                    ? 'تُحفظ الطلبات في سجل التواصل داخل لوحة التعديل.'
                    : 'Saved locally inside your CMS inquiries tab.'}
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
