import type {
  BorderRadiusPreset,
  CardAlignment,
  CustomFontRecord,
  Language,
  MediaAssetRecord,
  SectionColorOverride,
  SectionId,
  Theme,
  ThemeColors,
  ThemeConfig,
} from '../types';
import { saveMediaAsset } from './mediaStore';

export interface FontOption {
  family: string;
  label: string;
  googleSpec: string;
}

export const ARABIC_FONT_OPTIONS: FontOption[] = [
  { family: 'Cairo', label: 'Cairo', googleSpec: 'Cairo:wght@400;500;600;700;800' },
  { family: 'Tajawal', label: 'Tajawal', googleSpec: 'Tajawal:wght@400;500;700;800' },
  {
    family: 'IBM Plex Sans Arabic',
    label: 'IBM Plex Sans Arabic',
    googleSpec: 'IBM+Plex+Sans+Arabic:wght@400;500;600;700',
  },
  {
    family: 'Alexandria',
    label: 'Alexandria',
    googleSpec: 'Alexandria:wght@400;500;600;700;800',
  },
  {
    family: 'Almarai',
    label: 'Almarai',
    googleSpec: 'Almarai:wght@400;700;800',
  },
];

export const ENGLISH_FONT_OPTIONS: FontOption[] = [
  {
    family: 'Plus Jakarta Sans',
    label: 'Plus Jakarta Sans',
    googleSpec: 'Plus+Jakarta+Sans:wght@400;500;600;700;800',
  },
  { family: 'Inter', label: 'Inter', googleSpec: 'Inter:wght@400;500;600;700;800' },
  {
    family: 'Poppins',
    label: 'Poppins',
    googleSpec: 'Poppins:wght@400;500;600;700;800',
  },
  {
    family: 'Space Grotesk',
    label: 'Space Grotesk',
    googleSpec: 'Space+Grotesk:wght@400;500;600;700',
  },
  {
    family: 'DM Sans',
    label: 'DM Sans',
    googleSpec: 'DM+Sans:wght@400;500;600;700',
  },
];

export interface ColorPreset {
  id: string;
  label: { ar: string; en: string };
  colors: ThemeColors;
}

export const COLOR_PRESETS: ColorPreset[] = [
  {
    id: 'clean-cobalt',
    label: { ar: 'أبيض نظيف وأزرق', en: 'Clean White & Blue' },
    colors: {
      primary: '#2563EB',
      secondary: '#3B82F6',
      light: {
        background: '#F8F8F6',
        card: '#FFFFFF',
        text: '#0D0E11',
      },
      dark: {
        background: '#09090B',
        card: '#111114',
        text: '#F4F4F5',
      },
    },
  },
  {
    id: 'navy-gold',
    label: { ar: 'كحلي وذهبي', en: 'Navy & Gold' },
    colors: {
      primary: '#C59B27',
      secondary: '#D4AF37',
      light: {
        background: '#F4F6FA',
        card: '#FFFFFF',
        text: '#0E172A',
      },
      dark: {
        background: '#0B1324',
        card: '#131F38',
        text: '#F5F2E8',
      },
    },
  },
  {
    id: 'obsidian-silver',
    label: { ar: 'أسود وفضي', en: 'Obsidian & Silver' },
    colors: {
      primary: '#3F3F46',
      secondary: '#A1A1AA',
      light: {
        background: '#F5F5F5',
        card: '#FFFFFF',
        text: '#111111',
      },
      dark: {
        background: '#0A0A0A',
        card: '#141414',
        text: '#F2F2F2',
      },
    },
  },
  {
    id: 'forest-sand',
    label: { ar: 'أخضر داكن وبيج', en: 'Forest & Beige' },
    colors: {
      primary: '#1E4D3B',
      secondary: '#B08968',
      light: {
        background: '#F5F1E9',
        card: '#FDFBF7',
        text: '#172821',
      },
      dark: {
        background: '#0D1914',
        card: '#152720',
        text: '#F2ECE1',
      },
    },
  },
];

export const DEFAULT_THEME_CONFIG: ThemeConfig = {
  colors: structuredClone(COLOR_PRESETS[0].colors),
  typography: {
    arabicFont: 'Cairo',
    englishFont: 'Plus Jakarta Sans',
    baseFontSize: 16,
    headingScale: 1,
    headingTracking: -0.02,
    customFonts: [],
  },
  icons: {
    size: 18,
    colorMode: 'auto',
    customColor: '#2563EB',
    heroPrimaryButton: { name: 'ArrowDown' },
    heroSecondaryButton: { name: 'None' },
    contactSubmitButton: { name: 'Send' },
    services: {
      'srv-branding': { name: 'Palette' },
      'srv-packaging': { name: 'Package' },
      'srv-signage': { name: 'Megaphone' },
      'srv-social': { name: 'Share2' },
      'srv-video': { name: 'Clapperboard' },
      'srv-web': { name: 'Globe' },
    },
    social: {},
  },
  ui: {
    borderRadius: 'medium',
    buttonStyle: 'solid',
    cardShadow: false,
    cardHoverLift: true,
  },
  sizing: {
    headerLogoHeight: 36,
    clientLogoHeight: 64,
    serviceIconSize: 24,
  },
  alignment: {
    globalCards: 'auto',
    clients: 'auto',
  },
  sectionColors: {},
};

export const SECTION_COLOR_KEYS: {
  id: SectionId;
  label: { ar: string; en: string };
}[] = [
  { id: 'hero', label: { ar: 'الواجهة الرئيسية (Hero)', en: 'Hero' } },
  { id: 'about', label: { ar: 'نبذة عني (About / Bio)', en: 'About / Bio' } },
  { id: 'clients', label: { ar: 'العملاء (Clients)', en: 'Clients' } },
  { id: 'services', label: { ar: 'الخدمات (Services)', en: 'Services' } },
  { id: 'portfolio', label: { ar: 'المشاريع (Projects)', en: 'Projects' } },
  { id: 'process', label: { ar: 'آلية العمل (Process)', en: 'Process' } },
  { id: 'contact', label: { ar: 'التواصل (Contact)', en: 'Contact' } },
];

export const DEFAULT_SECTION_COLORS_LIGHT: Record<SectionId, SectionColorOverride> = {
  hero: { enabled: false, background: '#F8F8F6', text: '#0D0E11', border: '#E4E4E7' },
  about: { enabled: false, background: '#FFFFFF', text: '#0D0E11', border: '#E4E4E7' },
  clients: { enabled: false, background: '#FFFFFF', text: '#0D0E11', border: '#E4E4E7' },
  services: { enabled: false, background: '#F8F8F6', text: '#0D0E11', border: '#E4E4E7' },
  portfolio: { enabled: false, background: '#FFFFFF', text: '#0D0E11', border: '#E4E4E7' },
  process: { enabled: false, background: '#F8F8F6', text: '#0D0E11', border: '#E4E4E7' },
  contact: { enabled: false, background: '#FFFFFF', text: '#0D0E11', border: '#E4E4E7' },
};

export function sanitizeHexColor(raw: string | undefined, fallback: string): string {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  if (/^#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/.test(trimmed)) {
    return trimmed;
  }
  return fallback;
}

export function sanitizeFontFamilyName(raw: string): string {
  return (
    raw
      .replace(/[^a-zA-Z0-9\s_-]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 48) || 'CustomBrandFont'
  );
}

export function normalizeThemeConfig(raw: unknown): ThemeConfig {
  const defaults = structuredClone(DEFAULT_THEME_CONFIG);
  if (!raw || typeof raw !== 'object') return defaults;
  const c = raw as Partial<ThemeConfig>;

  const colors: ThemeColors = {
    primary: sanitizeHexColor(c.colors?.primary, defaults.colors.primary),
    secondary: sanitizeHexColor(c.colors?.secondary, defaults.colors.secondary),
    light: {
      background: sanitizeHexColor(
        c.colors?.light?.background,
        defaults.colors.light.background,
      ),
      card: sanitizeHexColor(c.colors?.light?.card, defaults.colors.light.card),
      text: sanitizeHexColor(c.colors?.light?.text, defaults.colors.light.text),
    },
    dark: {
      background: sanitizeHexColor(
        c.colors?.dark?.background,
        defaults.colors.dark.background,
      ),
      card: sanitizeHexColor(c.colors?.dark?.card, defaults.colors.dark.card),
      text: sanitizeHexColor(c.colors?.dark?.text, defaults.colors.dark.text),
    },
  };

  const baseSize = Number(c.typography?.baseFontSize);
  const scale = Number(c.typography?.headingScale);
  const tracking = Number(c.typography?.headingTracking);
  const iconSize = Number(c.icons?.size);

  const validRadius: BorderRadiusPreset[] = ['sharp', 'medium', 'round'];
  const radius = validRadius.includes(c.ui?.borderRadius as BorderRadiusPreset)
    ? (c.ui?.borderRadius as BorderRadiusPreset)
    : defaults.ui.borderRadius;

  const validBtnStyles = ['solid', 'outline', 'glass'] as const;
  const buttonStyle = validBtnStyles.includes(c.ui?.buttonStyle as (typeof validBtnStyles)[number])
    ? (c.ui?.buttonStyle as ThemeConfig['ui']['buttonStyle'])
    : defaults.ui.buttonStyle;

  const validColorModes = ['auto', 'primary', 'secondary', 'custom'] as const;
  const colorMode = validColorModes.includes(c.icons?.colorMode as (typeof validColorModes)[number])
    ? (c.icons?.colorMode as ThemeConfig['icons']['colorMode'])
    : defaults.icons.colorMode;

  const validAlignments: CardAlignment[] = ['auto', 'right', 'center', 'left'];
  const clampNum = (rawVal: unknown, min: number, max: number, fallback: number) => {
    const n = Number(rawVal);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
  };

  const normalizedSectionColors: ThemeConfig['sectionColors'] = {};
  if (c.sectionColors && typeof c.sectionColors === 'object') {
    for (const { id } of SECTION_COLOR_KEYS) {
      const entry = c.sectionColors[id];
      if (!entry || typeof entry !== 'object') continue;
      const fallback = DEFAULT_SECTION_COLORS_LIGHT[id];
      normalizedSectionColors[id] = {
        enabled: Boolean(entry.enabled),
        background: sanitizeHexColor(entry.background, fallback.background),
        text: sanitizeHexColor(entry.text, fallback.text),
        border: sanitizeHexColor(entry.border, fallback.border),
      };
    }
  }

  return {
    colors,
    typography: {
      arabicFont: c.typography?.arabicFont?.trim() || defaults.typography.arabicFont,
      englishFont: c.typography?.englishFont?.trim() || defaults.typography.englishFont,
      arabicCustomFontId: c.typography?.arabicCustomFontId,
      englishCustomFontId: c.typography?.englishCustomFontId,
      baseFontSize: Number.isFinite(baseSize)
        ? Math.min(20, Math.max(13, baseSize))
        : defaults.typography.baseFontSize,
      headingScale: Number.isFinite(scale)
        ? Math.min(1.25, Math.max(0.8, scale))
        : defaults.typography.headingScale,
      headingTracking: Number.isFinite(tracking)
        ? Math.min(0.08, Math.max(-0.05, tracking))
        : defaults.typography.headingTracking,
      customFonts: Array.isArray(c.typography?.customFonts)
        ? c.typography.customFonts.filter((f) => f && f.id && f.familyName && f.mediaId)
        : [],
    },
    icons: {
      size: Number.isFinite(iconSize)
        ? Math.min(48, Math.max(14, iconSize))
        : defaults.icons.size,
      colorMode,
      customColor: sanitizeHexColor(c.icons?.customColor, defaults.icons.customColor),
      heroPrimaryButton:
        c.icons?.heroPrimaryButton ?? defaults.icons.heroPrimaryButton,
      heroSecondaryButton:
        c.icons?.heroSecondaryButton ?? defaults.icons.heroSecondaryButton,
      contactSubmitButton:
        c.icons?.contactSubmitButton ?? defaults.icons.contactSubmitButton,
      services: {
        ...defaults.icons.services,
        ...(c.icons?.services ?? {}),
      },
      social: {
        ...(c.icons?.social ?? {}),
      },
    },
    ui: {
      borderRadius: radius,
      buttonStyle,
      cardShadow:
        typeof c.ui?.cardShadow === 'boolean'
          ? c.ui.cardShadow
          : defaults.ui.cardShadow,
      cardHoverLift:
        typeof c.ui?.cardHoverLift === 'boolean'
          ? c.ui.cardHoverLift
          : defaults.ui.cardHoverLift,
    },
    sizing: {
      headerLogoHeight: clampNum(
        c.sizing?.headerLogoHeight,
        24,
        96,
        defaults.sizing.headerLogoHeight,
      ),
      clientLogoHeight: clampNum(
        c.sizing?.clientLogoHeight,
        32,
        128,
        defaults.sizing.clientLogoHeight,
      ),
      serviceIconSize: clampNum(
        c.sizing?.serviceIconSize,
        14,
        48,
        defaults.sizing.serviceIconSize,
      ),
    },
    alignment: {
      globalCards: validAlignments.includes(c.alignment?.globalCards as CardAlignment)
        ? (c.alignment?.globalCards as CardAlignment)
        : defaults.alignment.globalCards,
      clients: validAlignments.includes(c.alignment?.clients as CardAlignment)
        ? (c.alignment?.clients as CardAlignment)
        : defaults.alignment.clients,
    },
    sectionColors: normalizedSectionColors,
  };
}

export function getAlignmentClasses(alignment: CardAlignment): {
  text: string;
  items: string;
  justify: string;
  self: string;
} {
  switch (alignment) {
    case 'center':
      return {
        text: 'text-center',
        items: 'items-center',
        justify: 'justify-center',
        self: 'self-center mx-auto',
      };
    case 'right':
      return {
        text: 'text-right',
        items: 'items-end',
        justify: 'justify-end',
        self: 'ms-auto',
      };
    case 'left':
      return {
        text: 'text-left',
        items: 'items-start',
        justify: 'justify-start',
        self: 'me-auto',
      };
    case 'auto':
    default:
      return {
        text: 'text-start',
        items: 'items-start',
        justify: 'justify-between',
        self: '',
      };
  }
}

export function computeSectionOverrideVars(
  override: SectionColorOverride | undefined,
): Record<string, string> | undefined {
  if (!override?.enabled) return undefined;
  return {
    backgroundColor: override.background,
    color: override.text,
    borderColor: override.border,
    '--mk-bg': override.background,
    '--mk-surface': `color-mix(in srgb, ${override.background} 93%, ${override.text} 7%)`,
    '--mk-text': override.text,
    '--mk-muted': hexToRgba(override.text, 0.72),
    '--mk-border': override.border,
  };
}

export function getRadiusValues(preset: BorderRadiusPreset): {
  card: string;
  button: string;
  inner: string;
} {
  switch (preset) {
    case 'sharp':
      return { card: '4px', button: '2px', inner: '2px' };
    case 'round':
      return { card: '26px', button: '9999px', inner: '16px' };
    case 'medium':
    default:
      return { card: '16px', button: '10px', inner: '10px' };
  }
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : clean;
  if (full.length !== 6) return `rgba(37, 99, 235, ${alpha})`;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function getContrastForeground(hex: string): string {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : clean;
  if (full.length !== 6) return '#FFFFFF';
  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  const luminance =
    0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  return luminance > 0.34 ? '#0B0E14' : '#FFFFFF';
}

export function computeThemeCssVariables(
  config: ThemeConfig,
  mode: Theme,
  lang: Language,
): Record<string, string> {
  const palette = mode === 'dark' ? config.colors.dark : config.colors.light;
  const radii = getRadiusValues(config.ui.borderRadius);

  const customFontMap = new Map(
    config.typography.customFonts.map((f) => [f.id, f]),
  );

  const arCustom = config.typography.arabicCustomFontId
    ? customFontMap.get(config.typography.arabicCustomFontId)
    : undefined;
  const enCustom = config.typography.englishCustomFontId
    ? customFontMap.get(config.typography.englishCustomFontId)
    : undefined;

  const activeArFont = arCustom
    ? `'${sanitizeFontFamilyName(arCustom.familyName)}', '${config.typography.arabicFont}', sans-serif`
    : `'${config.typography.arabicFont}', 'Tajawal', sans-serif`;

  const activeEnFont = enCustom
    ? `'${sanitizeFontFamilyName(enCustom.familyName)}', '${config.typography.englishFont}', sans-serif`
    : `'${config.typography.englishFont}', 'Inter', sans-serif`;

  const displayFont = lang === 'ar' ? activeArFont : activeEnFont;
  const bodyFont = lang === 'ar' ? activeArFont : activeEnFont;

  const mutedText =
    mode === 'dark'
      ? hexToRgba(palette.text, 0.68)
      : hexToRgba(palette.text, 0.66);

  const subtleBorder =
    mode === 'dark'
      ? hexToRgba(palette.text, 0.14)
      : hexToRgba(palette.text, 0.12);

  const iconColor =
    config.icons.colorMode === 'primary'
      ? config.colors.primary
      : config.icons.colorMode === 'secondary'
        ? config.colors.secondary
        : config.icons.colorMode === 'custom'
          ? config.icons.customColor
          : '';

  const shadowValue = config.ui.cardShadow
    ? mode === 'dark'
      ? '0 14px 36px -14px rgba(0, 0, 0, 0.65)'
      : '0 12px 30px -12px rgba(15, 23, 42, 0.14)'
    : 'none';

  return {
    '--mk-primary': config.colors.primary,
    '--mk-primary-fg': getContrastForeground(config.colors.primary),
    '--mk-primary-soft': hexToRgba(config.colors.primary, mode === 'dark' ? 0.18 : 0.1),
    '--mk-primary-border': hexToRgba(config.colors.primary, mode === 'dark' ? 0.45 : 0.3),
    '--mk-secondary': config.colors.secondary,
    '--mk-secondary-soft': hexToRgba(config.colors.secondary, mode === 'dark' ? 0.18 : 0.12),
    '--mk-bg': palette.background,
    '--mk-surface': palette.card,
    '--mk-text': palette.text,
    '--mk-muted': mutedText,
    '--mk-border': subtleBorder,
    '--mk-radius-card': radii.card,
    '--mk-radius-btn': radii.button,
    '--mk-radius-inner': radii.inner,
    '--mk-font-size': `${config.typography.baseFontSize}px`,
    '--mk-heading-scale': String(config.typography.headingScale),
    '--mk-heading-tracking': `${config.typography.headingTracking}em`,
    '--mk-card-shadow': shadowValue,
    '--mk-icon-size': `${config.icons.size}px`,
    '--mk-header-logo-h': `${config.sizing.headerLogoHeight}px`,
    '--mk-client-logo-h': `${config.sizing.clientLogoHeight}px`,
    '--mk-service-icon-size': `${config.sizing.serviceIconSize}px`,
    '--mk-icon-color': iconColor,
    '--font-display': displayFont,
    '--font-body': bodyFont,
  };
}

export function ensureGoogleFontLoaded(familyName: string): void {
  if (typeof document === 'undefined') return;
  const allOptions = [...ARABIC_FONT_OPTIONS, ...ENGLISH_FONT_OPTIONS];
  const option = allOptions.find((o) => o.family === familyName);
  if (!option) return;

  const linkId = `mk-gfont-${option.family.toLowerCase().replace(/\s+/g, '-')}`;
  if (document.getElementById(linkId)) return;

  const link = document.createElement('link');
  link.id = linkId;
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${option.googleSpec}&display=swap`;
  document.head.appendChild(link);
}

export function syncCustomFontFaces(
  customFonts: CustomFontRecord[],
  mediaMap: Record<string, MediaAssetRecord>,
): void {
  if (typeof document === 'undefined') return;
  const styleId = 'mk-custom-font-faces';
  let styleEl = document.getElementById(styleId) as HTMLStyleElement | null;
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = styleId;
    document.head.appendChild(styleEl);
  }

  const rules: string[] = [];
  for (const font of customFonts) {
    const asset = mediaMap[font.mediaId];
    if (!asset?.dataUrl) continue;
    const safeFamily = sanitizeFontFamilyName(font.familyName);
    rules.push(
      `@font-face {\n  font-family: '${safeFamily}';\n  src: url('${asset.dataUrl}') format('${font.format}');\n  font-display: swap;\n}`,
    );
  }
  styleEl.textContent = rules.join('\n\n');
}

export function applyThemeToDocument(
  config: ThemeConfig,
  mode: Theme,
  lang: Language,
  mediaMap: Record<string, MediaAssetRecord>,
): void {
  if (typeof document === 'undefined') return;
  ensureGoogleFontLoaded(config.typography.arabicFont);
  ensureGoogleFontLoaded(config.typography.englishFont);
  syncCustomFontFaces(config.typography.customFonts, mediaMap);

  const root = document.documentElement;
  const vars = computeThemeCssVariables(config, mode, lang);
  for (const [key, value] of Object.entries(vars)) {
    if (value) {
      root.style.setProperty(key, value);
    } else {
      root.style.removeProperty(key);
    }
  }
  root.setAttribute('data-btn-style', config.ui.buttonStyle);
  root.setAttribute('data-card-shadow', String(config.ui.cardShadow));
  root.setAttribute('data-card-hover', String(config.ui.cardHoverLift));
}

export function detectFontFormat(
  fileName: string,
): CustomFontRecord['format'] {
  const lower = fileName.toLowerCase();
  if (lower.endsWith('.woff2')) return 'woff2';
  if (lower.endsWith('.woff')) return 'woff';
  if (lower.endsWith('.otf')) return 'opentype';
  return 'truetype';
}

export async function processUploadedFontFile(
  file: File,
  customName: string,
  lang: CustomFontRecord['lang'],
): Promise<{ font: CustomFontRecord; asset: MediaAssetRecord }> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(reader.error ?? new Error('Font read failed'));
    reader.readAsDataURL(file);
  });

  const format = detectFontFormat(file.name);
  const safeFamily = sanitizeFontFamilyName(
    customName || file.name.replace(/\.(woff2|woff|ttf|otf)$/i, ''),
  );
  const mediaId = `font-media-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const fontId = `font-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

  const asset: MediaAssetRecord = {
    id: mediaId,
    name: file.name,
    mimeType: file.type || `font/${format}`,
    dataUrl,
    sizeBytes: file.size || Math.round((dataUrl.length * 3) / 4),
    createdAt: new Date().toISOString(),
  };

  await saveMediaAsset(asset);

  const font: CustomFontRecord = {
    id: fontId,
    name: customName.trim() || safeFamily,
    familyName: safeFamily,
    mediaId,
    fileName: file.name,
    format,
    target: 'both',
    lang,
  };

  return { font, asset };
}
