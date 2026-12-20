export type Language = 'ar' | 'en';
export type Theme = 'light' | 'dark';

export interface LocalizedText {
  ar: string;
  en: string;
}

export type SectionId =
  | 'hero'
  | 'about'
  | 'clients'
  | 'services'
  | 'portfolio'
  | 'process'
  | 'contact';

export interface SectionConfig {
  id: SectionId;
  visible: boolean;
  label: LocalizedText;
}

export interface SiteIdentity {
  brandName: string;
  logoMediaId?: string;
  logoUrl?: string;
  tagline: LocalizedText;
  location: LocalizedText;
  copyright: LocalizedText;
}

export interface HeroStat {
  id: string;
  value: string;
  label: LocalizedText;
}

export interface HeroContent {
  kicker: LocalizedText;
  headline: LocalizedText;
  subtitle: LocalizedText;
  primaryCta: LocalizedText;
  secondaryCta: LocalizedText;
  featuredLabel: LocalizedText;
  stats: HeroStat[];
}

export interface ClientItem {
  id: string;
  name: LocalizedText;
  sector: LocalizedText;
  url?: string;
  logoMediaId?: string;
  logoUrl?: string;
  monogram: string;
}

export interface ServiceItem {
  id: string;
  categoryKey: string;
  number: string;
  icon: 'Palette' | 'Package' | 'Megaphone' | 'Share2' | 'Clapperboard' | 'Globe';
  title: LocalizedText;
  summary: LocalizedText;
  deliverables: LocalizedText[];
  timeline: LocalizedText;
  idealFor: LocalizedText;
}

export interface CategoryItem {
  key: string;
  label: LocalizedText;
}

export interface ProjectGalleryImage {
  id: string;
  mediaId?: string;
  url?: string;
  caption?: LocalizedText;
}

export interface ProjectItem {
  id: string;
  categoryKey: string;
  title: LocalizedText;
  client: LocalizedText;
  year: string;
  role: LocalizedText;
  coverMediaId?: string;
  coverUrl?: string;
  gallery: ProjectGalleryImage[];
  summary: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  result: LocalizedText;
  tools: string[];
  projectUrl?: string;
  videoUrl?: string;
  videoPosterMediaId?: string;
  videoPosterUrl?: string;
  showVideoPreview: boolean;
  showProjectLink: boolean;
  featured?: boolean;
}

export interface ProcessStep {
  id: string;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
  deliverable: LocalizedText;
}

export interface AboutFact {
  id: string;
  label: LocalizedText;
  value: LocalizedText;
}

export interface AboutContent {
  kicker: LocalizedText;
  name: LocalizedText;
  role: LocalizedText;
  bio: LocalizedText;
  avatarMediaId?: string;
  avatarUrl?: string;
  avatarSize: number;
  facts: AboutFact[];
}

export interface ContactInfo {
  headline: LocalizedText;
  subtitle: LocalizedText;
  email: string;
  whatsapp: string;
  phoneDisplay: string;
  whatsappButtonLabel?: LocalizedText;
  whatsappMessage?: LocalizedText;
  availability: LocalizedText;
  socialLinks: {
    id: string;
    platform: string;
    url: string;
  }[];
}

export interface SecuritySettings {
  passcodeEnabled: boolean;
  passcodeHash: string;
}

export interface PaletteModeColors {
  background: string;
  card: string;
  text: string;
}

export interface ThemeColors {
  primary: string;
  secondary: string;
  light: PaletteModeColors;
  dark: PaletteModeColors;
}

export interface CustomFontRecord {
  id: string;
  name: string;
  familyName: string;
  mediaId: string;
  fileName: string;
  format: 'woff2' | 'woff' | 'truetype' | 'opentype';
  target: 'display' | 'body' | 'both';
  lang: 'ar' | 'en' | 'both';
}

export interface TypographyConfig {
  arabicFont: string;
  englishFont: string;
  arabicCustomFontId?: string;
  englishCustomFontId?: string;
  baseFontSize: number;
  headingScale: number;
  headingTracking: number;
  customFonts: CustomFontRecord[];
}

export interface IconChoice {
  name: string;
  customMediaId?: string;
  customUrl?: string;
}

export interface IconsConfig {
  size: number;
  colorMode: 'auto' | 'primary' | 'secondary' | 'custom';
  customColor: string;
  heroPrimaryButton: IconChoice;
  heroSecondaryButton: IconChoice;
  contactSubmitButton: IconChoice;
  services: Record<string, IconChoice>;
  social: Record<string, IconChoice>;
}

export type BorderRadiusPreset = 'sharp' | 'medium' | 'round';
export type ButtonStylePreset = 'solid' | 'outline' | 'glass';

export interface UiStyleConfig {
  borderRadius: BorderRadiusPreset;
  buttonStyle: ButtonStylePreset;
  cardShadow: boolean;
  cardHoverLift: boolean;
}

export type CardAlignment = 'auto' | 'right' | 'center' | 'left';

export interface ThemeSizingConfig {
  headerLogoHeight: number;
  clientLogoHeight: number;
  serviceIconSize: number;
}

export interface ThemeAlignmentConfig {
  globalCards: CardAlignment;
  clients: CardAlignment;
}

export interface SectionColorOverride {
  enabled: boolean;
  background: string;
  text: string;
  border: string;
}

export type SectionColorOverrides = Partial<Record<SectionId, SectionColorOverride>>;

export interface ThemeConfig {
  colors: ThemeColors;
  typography: TypographyConfig;
  icons: IconsConfig;
  ui: UiStyleConfig;
  sizing: ThemeSizingConfig;
  alignment: ThemeAlignmentConfig;
  sectionColors: SectionColorOverrides;
}

export interface PortfolioData {
  version: number;
  updatedAt: string;
  identity: SiteIdentity;
  hero: HeroContent;
  about?: AboutContent;
  sections: SectionConfig[];
  categories: CategoryItem[];
  clients: ClientItem[];
  services: ServiceItem[];
  projects: ProjectItem[];
  process: ProcessStep[];
  contact: ContactInfo;
  security: SecuritySettings;
  theme?: ThemeConfig;
}

export interface MediaAssetRecord {
  id: string;
  name: string;
  mimeType: string;
  dataUrl: string;
  sizeBytes: number;
  createdAt: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  serviceKey: string;
  message: string;
  createdAt: string;
}

export interface ExportBundle {
  format: 'makrageh-portfolio-backup';
  version: number;
  exportedAt: string;
  data: PortfolioData;
  media: Record<string, MediaAssetRecord>;
}
