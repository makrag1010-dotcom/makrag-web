import { useEffect, useState, type FormEvent } from 'react';
import { Lock, X } from 'lucide-react';
import type {
  ContactSubmission,
  Language,
  MediaAssetRecord,
  PortfolioData,
} from '../../types';
import { verifyPasscode } from '../../utils/portfolioLogic';
import {
  BackupSecurityTab,
  IdentityHeroTab,
  SectionsOrderTab,
} from './CmsGeneralTabs';
import {
  ClientsTab,
  ContactEditorTab,
  ProjectsTab,
  ServicesCategoriesTab,
} from './CmsContentTabs';
import { ThemeBrandingTab } from './ThemeBrandingTab';
import { AboutEditorTab } from './AboutEditorTab';

interface CmsPanelProps {
  open: boolean;
  data: PortfolioData;
  mediaMap: Record<string, MediaAssetRecord>;
  inquiries: ContactSubmission[];
  lang: Language;
  onClose: () => void;
  onUpdateData: (
    next: PortfolioData | ((prev: PortfolioData) => PortfolioData),
  ) => void;
  onMediaAdded: (record: MediaAssetRecord) => void;
  onMediaRemoved: (id: string) => void;
  onReplaceAllMedia: (nextMap: Record<string, MediaAssetRecord>) => void;
  onResetDefaults: () => void;
}

type CmsTabId =
  | 'identity'
  | 'about'
  | 'theme'
  | 'sections'
  | 'projects'
  | 'services'
  | 'clients'
  | 'contact'
  | 'backup';

const TABS: { id: CmsTabId; ar: string; en: string }[] = [
  { id: 'identity', ar: 'الهوية والواجهة', en: 'Identity & Hero' },
  { id: 'about', ar: 'نبذة عني', en: 'About / Bio' },
  { id: 'theme', ar: 'المظهر والهوية', en: 'Theme & Branding' },
  { id: 'sections', ar: 'ترتيب الأقسام', en: 'Sections' },
  { id: 'projects', ar: 'المشاريع', en: 'Projects' },
  { id: 'services', ar: 'الخدمات والتصنيفات', en: 'Services' },
  { id: 'clients', ar: 'العملاء', en: 'Clients' },
  { id: 'contact', ar: 'التواصل', en: 'Contact' },
  { id: 'backup', ar: 'النسخ والأمان', en: 'Backup & Lock' },
];

export function CmsPanel({
  open,
  data,
  mediaMap,
  inquiries,
  lang,
  onClose,
  onUpdateData,
  onMediaAdded,
  onMediaRemoved,
  onReplaceAllMedia,
  onResetDefaults,
}: CmsPanelProps) {
  const [activeTab, setActiveTab] = useState<CmsTabId>('identity');
  const [compressUploads, setCompressUploads] = useState(true);
  const [unlocked, setUnlocked] = useState(!data.security.passcodeEnabled);
  const [passInput, setPassInput] = useState('');
  const [passError, setPassError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (open) {
      setUnlocked(!data.security.passcodeEnabled);
      setPassInput('');
      setPassError('');
    }
  }, [open, data.security.passcodeEnabled]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const notify = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(''), 2800);
  };

  const handleUnlock = (e: FormEvent) => {
    e.preventDefault();
    if (verifyPasscode(passInput, data.security.passcodeHash)) {
      setUnlocked(true);
      setPassError('');
    } else {
      setPassError(
        lang === 'ar' ? 'رمز المرور غير صحيح.' : 'Incorrect passcode.',
      );
    }
  };

  const commonProps = {
    data,
    mediaMap,
    lang,
    compressUploads,
    onUpdateData,
    onMediaAdded,
    onMediaRemoved,
    onReplaceAllMedia,
    onNotify: notify,
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cms-panel-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl h-full flex flex-col bg-[#F8F8F6] dark:bg-[#0E0E11] text-[#0D0E11] dark:text-[#F4F4F5] border-s border-[#E4E4E7] dark:border-[#27272A] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="px-5 py-4 border-b border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2 id="cms-panel-title" className="font-display text-lg font-bold">
              {lang === 'ar'
                ? 'لوحة التعديل وإدارة الملفات'
                : 'No-Code CMS & Media Manager'}
            </h2>
            <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
              {lang === 'ar'
                ? 'التغييرات تُحفظ تلقائياً في المتصفح.'
                : 'Changes save automatically in your browser.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {unlocked && (
              <label className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[#52525B] dark:text-[#A1A1AA] cursor-pointer">
                <input
                  type="checkbox"
                  checked={compressUploads}
                  onChange={(e) => setCompressUploads(e.target.checked)}
                  className="w-3.5 h-3.5 accent-[#2563EB]"
                />
                <span>{lang === 'ar' ? 'ضغط الصور تلقائياً' : 'Auto-compress'}</span>
              </label>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'ar' ? 'إغلاق لوحة التعديل' : 'Close CMS Panel'}
              className="w-9 h-9 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-center hover:bg-[#F4F4F2] dark:hover:bg-[#18181B] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {notice && (
          <div
            role="status"
            className="px-5 py-2.5 bg-[#2563EB] text-white text-xs font-semibold shrink-0"
          >
            {notice}
          </div>
        )}

        {!unlocked ? (
          <div className="flex-1 flex items-center justify-center p-6">
            <form
              onSubmit={handleUnlock}
              className="w-full max-w-sm p-6 rounded-2xl border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] space-y-4 text-center"
            >
              <div className="w-12 h-12 mx-auto rounded-full bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center">
                <Lock className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold">
                  {lang === 'ar' ? 'أدخل رمز المرور' : 'Enter Passcode'}
                </h3>
                <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-1">
                  {lang === 'ar'
                    ? 'لوحة التعديل محمية برمز مرور اختياري.'
                    : 'This CMS panel is protected by your optional passcode.'}
                </p>
              </div>
              <input
                type="password"
                value={passInput}
                onChange={(e) => setPassInput(e.target.value)}
                placeholder="••••"
                autoFocus
                className="w-full px-3.5 py-2.5 text-center tracking-widest text-sm rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-[#F8F8F6] dark:bg-[#09090B]"
              />
              {passError && (
                <p className="text-xs text-red-600 dark:text-red-400">{passError}</p>
              )}
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold cursor-pointer"
              >
                {lang === 'ar' ? 'دخول' : 'Unlock Panel'}
              </button>
            </form>
          </div>
        ) : (
          <>
            {/* Navigation Tabs */}
            <div
              role="tablist"
              aria-label={lang === 'ar' ? 'أقسام لوحة التعديل' : 'CMS sections'}
              className="flex items-center gap-1.5 px-4 py-2.5 border-b border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] overflow-x-auto shrink-0"
            >
              {TABS.map((tab) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      selected
                        ? 'bg-[#0D0E11] dark:bg-[#F4F4F5] text-white dark:text-[#09090B]'
                        : 'text-[#52525B] dark:text-[#A1A1AA] hover:bg-[#ECECE8] dark:hover:bg-[#18181B]'
                    }`}
                  >
                    {tab[lang]}
                  </button>
                );
              })}
            </div>

            {/* Tab Content Body */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden cms-scroll p-5 min-w-0">
              {activeTab === 'identity' && <IdentityHeroTab {...commonProps} />}
              {activeTab === 'about' && (
                <AboutEditorTab
                  data={data}
                  mediaMap={mediaMap}
                  lang={lang}
                  compressUploads={compressUploads}
                  onUpdateData={onUpdateData}
                  onMediaAdded={onMediaAdded}
                  onMediaRemoved={onMediaRemoved}
                  onNotify={notify}
                />
              )}
              {activeTab === 'theme' && (
                <ThemeBrandingTab
                  data={data}
                  mediaMap={mediaMap}
                  lang={lang}
                  onUpdateData={onUpdateData}
                  onMediaAdded={onMediaAdded}
                  onMediaRemoved={onMediaRemoved}
                  onNotify={notify}
                />
              )}
              {activeTab === 'sections' && (
                <SectionsOrderTab
                  data={data}
                  lang={lang}
                  onUpdateData={onUpdateData}
                />
              )}
              {activeTab === 'projects' && <ProjectsTab {...commonProps} />}
              {activeTab === 'services' && (
                <ServicesCategoriesTab
                  data={data}
                  lang={lang}
                  onUpdateData={onUpdateData}
                  onNotify={notify}
                />
              )}
              {activeTab === 'clients' && <ClientsTab {...commonProps} />}
              {activeTab === 'contact' && (
                <ContactEditorTab
                  data={data}
                  lang={lang}
                  onUpdateData={onUpdateData}
                />
              )}
              {activeTab === 'backup' && (
                <BackupSecurityTab
                  {...commonProps}
                  inquiries={inquiries}
                  onResetDefaults={onResetDefaults}
                />
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
