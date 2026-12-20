import { useEffect, useState } from 'react';
import type {
  ContactSubmission,
  Language,
  MediaAssetRecord,
  PortfolioData,
  ProjectItem,
  SectionConfig,
  ServiceItem,
  Theme,
} from './types';
import { DEFAULT_PORTFOLIO_DATA } from './data/defaultData';
import {
  clearAllMediaAssets,
  loadAllMediaAssets,
  resolveMediaSrc,
} from './utils/mediaStore';
import {
  loadContactSubmissions,
  loadLanguage,
  loadPortfolioData,
  loadTheme,
  resetPortfolioData,
  saveContactSubmission,
  saveLanguage,
  savePortfolioData,
  saveTheme,
} from './utils/storage';
import { applyThemeToDocument, normalizeThemeConfig } from './utils/themeEngine';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ClientsSection } from './components/ClientsSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ServiceModal } from './components/ServiceModal';
import { CmsPanel } from './components/cms/CmsPanel';

export default function App() {
  const [data, setData] = useState<PortfolioData>(() => loadPortfolioData());
  const [lang, setLang] = useState<Language>(() => loadLanguage());
  const [theme, setTheme] = useState<Theme>(() => loadTheme());
  const [mediaMap, setMediaMap] = useState<Record<string, MediaAssetRecord>>({});
  const [inquiries, setInquiries] = useState<ContactSubmission[]>(() =>
    loadContactSubmissions(),
  );

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [cmsOpen, setCmsOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string>('');

  // Sync HTML lang, dir, and dark theme class
  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    saveLanguage(lang);
  }, [lang]);

  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  // Persist portfolio text/settings to localStorage
  useEffect(() => {
    savePortfolioData(data);
  }, [data]);

  // Load uploaded media assets from IndexedDB (with safe fallback)
  useEffect(() => {
    let active = true;
    loadAllMediaAssets().then((assets) => {
      if (active) setMediaMap(assets);
    });
    return () => {
      active = false;
    };
  }, []);

  const themeConfig = normalizeThemeConfig(data.theme);
  const aboutContent = data.about ?? DEFAULT_PORTFOLIO_DATA.about!;

  // Sync live Theme & Branding CSS variables, Google Fonts, and custom @font-face rules
  useEffect(() => {
    applyThemeToDocument(themeConfig, theme, lang, mediaMap);
  }, [themeConfig, theme, lang, mediaMap]);

  const logoSrc = resolveMediaSrc(
    mediaMap,
    data.identity.logoMediaId,
    data.identity.logoUrl,
  );

  const scrollToSection = (id: SectionConfig['id']) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFilterPortfolio = (categoryKey: string) => {
    setActiveCategory(categoryKey);
    scrollToSection('portfolio');
  };

  const handleRequestQuote = (categoryKey?: string) => {
    if (categoryKey) {
      setPreselectedService(categoryKey);
    }
    scrollToSection('contact');
  };

  const handleResetDefaults = () => {
    void clearAllMediaAssets();
    setMediaMap({});
    const fresh = resetPortfolioData();
    setData(fresh);
    setActiveCategory('all');
  };

  const handleInquirySubmit = (submission: ContactSubmission) => {
    const next = saveContactSubmission(submission);
    setInquiries(next);
  };

  const renderSection = (section: SectionConfig) => {
    if (!section.visible) return null;
    const sectionColor = themeConfig.sectionColors[section.id];
    switch (section.id) {
      case 'hero':
        return (
          <HeroSection
            key="hero"
            hero={data.hero}
            projects={data.projects}
            categories={data.categories}
            mediaMap={mediaMap}
            iconsConfig={themeConfig.icons}
            sectionColor={sectionColor}
            lang={lang}
            onSelectProject={setSelectedProject}
            onExploreWork={() => scrollToSection('portfolio')}
            onRequestQuote={() => handleRequestQuote()}
          />
        );
      case 'about':
        return (
          <AboutSection
            key="about"
            about={aboutContent}
            mediaMap={mediaMap}
            lang={lang}
            alignment={themeConfig.alignment.globalCards}
            sectionColor={sectionColor}
          />
        );
      case 'clients':
        return (
          <ClientsSection
            key="clients"
            clients={data.clients}
            mediaMap={mediaMap}
            lang={lang}
            clientLogoHeight={themeConfig.sizing.clientLogoHeight}
            alignment={themeConfig.alignment.clients}
            sectionColor={sectionColor}
          />
        );
      case 'services':
        return (
          <ServicesSection
            key="services"
            services={data.services}
            iconsConfig={themeConfig.icons}
            serviceIconSize={themeConfig.sizing.serviceIconSize}
            mediaMap={mediaMap}
            lang={lang}
            alignment={themeConfig.alignment.globalCards}
            sectionColor={sectionColor}
            onFilterPortfolio={handleFilterPortfolio}
            onOpenServiceDetails={setSelectedService}
          />
        );
      case 'portfolio':
        return (
          <PortfolioSection
            key="portfolio"
            projects={data.projects}
            categories={data.categories}
            activeCategory={activeCategory}
            mediaMap={mediaMap}
            lang={lang}
            alignment={themeConfig.alignment.globalCards}
            sectionColor={sectionColor}
            onChangeCategory={setActiveCategory}
            onSelectProject={setSelectedProject}
          />
        );
      case 'process':
        return (
          <ProcessSection
            key="process"
            steps={data.process}
            lang={lang}
            alignment={themeConfig.alignment.globalCards}
            sectionColor={sectionColor}
          />
        );
      case 'contact':
        return (
          <ContactSection
            key="contact"
            contact={data.contact}
            services={data.services}
            iconsConfig={themeConfig.icons}
            mediaMap={mediaMap}
            sectionColor={sectionColor}
            lang={lang}
            preselectedService={preselectedService}
            onSubmitInquiry={handleInquirySubmit}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col mk-page">
      <Header
        identity={data.identity}
        logoSrc={logoSrc}
        headerLogoHeight={themeConfig.sizing.headerLogoHeight}
        sections={data.sections}
        lang={lang}
        theme={theme}
        onToggleLang={setLang}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenCms={() => setCmsOpen(true)}
      />

      <main className="flex-1">
        {data.sections.map(renderSection)}
      </main>

      <Footer
        identity={data.identity}
        logoSrc={logoSrc}
        services={data.services}
        sections={data.sections}
        lang={lang}
        onToggleLang={setLang}
        onFilterPortfolio={handleFilterPortfolio}
        onOpenCms={() => setCmsOpen(true)}
      />

      <ProjectModal
        project={selectedProject}
        categories={data.categories}
        mediaMap={mediaMap}
        lang={lang}
        onClose={() => setSelectedProject(null)}
        onRequestQuote={handleRequestQuote}
      />

      <ServiceModal
        service={selectedService}
        lang={lang}
        onClose={() => setSelectedService(null)}
        onFilterPortfolio={handleFilterPortfolio}
        onRequestQuote={handleRequestQuote}
      />

      <CmsPanel
        open={cmsOpen}
        data={data}
        mediaMap={mediaMap}
        inquiries={inquiries}
        lang={lang}
        onClose={() => setCmsOpen(false)}
        onUpdateData={setData}
        onMediaAdded={(record) =>
          setMediaMap((prev) => ({ ...prev, [record.id]: record }))
        }
        onMediaRemoved={(id) =>
          setMediaMap((prev) => {
            const next = { ...prev };
            delete next[id];
            return next;
          })
        }
        onReplaceAllMedia={setMediaMap}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}
