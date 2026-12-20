import assert from 'node:assert/strict';
import test from 'node:test';
import { DEFAULT_PORTFOLIO_DATA } from '../data/defaultData.ts';
import {
  createExportBundle,
  normalizePortfolioData,
  parseImportBundle,
} from './portfolioLogic.ts';
import { resolveBaseAssetUrl } from './mediaStore.ts';
import {
  COLOR_PRESETS,
  DEFAULT_THEME_CONFIG,
  computeSectionOverrideVars,
  computeThemeCssVariables,
  detectFontFormat,
  getAlignmentClasses,
  getContrastForeground,
  getRadiusValues,
  normalizeThemeConfig,
  sanitizeFontFamilyName,
  sanitizeHexColor,
} from './themeEngine.ts';

test('sanitizeHexColor accepts valid hex codes and rejects malformed strings', () => {
  assert.equal(sanitizeHexColor('#2563EB', '#000000'), '#2563EB');
  assert.equal(sanitizeHexColor('  #fff  ', '#000000'), '#fff');
  assert.equal(sanitizeHexColor('red', '#111111'), '#111111');
  assert.equal(sanitizeHexColor('#12345', '#111111'), '#111111');
  assert.equal(sanitizeHexColor(undefined, '#222222'), '#222222');
});

test('sanitizeFontFamilyName strips unsafe characters and defaults safely', () => {
  assert.equal(sanitizeFontFamilyName('Cairo Bold'), 'Cairo Bold');
  assert.equal(
    sanitizeFontFamilyName("Bad'; } body { display: none; }"),
    'Bad body display none',
  );
  assert.equal(sanitizeFontFamilyName('!!!'), 'CustomBrandFont');
});

test('COLOR_PRESETS contains 4 presets with valid light and dark hex palettes', () => {
  assert.equal(COLOR_PRESETS.length, 4);
  for (const preset of COLOR_PRESETS) {
    assert.match(preset.colors.primary, /^#[0-9a-fA-F]{6}$/);
    assert.match(preset.colors.secondary, /^#[0-9a-fA-F]{6}$/);
    assert.match(preset.colors.light.background, /^#[0-9a-fA-F]{6}$/);
    assert.match(preset.colors.light.card, /^#[0-9a-fA-F]{6}$/);
    assert.match(preset.colors.light.text, /^#[0-9a-fA-F]{6}$/);
    assert.match(preset.colors.dark.background, /^#[0-9a-fA-F]{6}$/);
    assert.match(preset.colors.dark.card, /^#[0-9a-fA-F]{6}$/);
    assert.match(preset.colors.dark.text, /^#[0-9a-fA-F]{6}$/);
  }
});

test('normalizeThemeConfig clamps extreme values and repairs corrupted inputs', () => {
  const normalized = normalizeThemeConfig({
    colors: {
      primary: 'not-a-color',
      secondary: '#D4AF37',
      light: { background: '#FAFAFA', card: 'bad', text: '#111111' },
      dark: { background: '#0B1324', card: '#131F38', text: '#F5F2E8' },
    },
    typography: {
      arabicFont: 'IBM Plex Sans Arabic',
      englishFont: 'Space Grotesk',
      baseFontSize: 99,
      headingScale: 0.2,
      headingTracking: 2,
      customFonts: [
        {
          id: 'f1',
          name: 'MyBrand',
          familyName: 'MyBrand',
          mediaId: 'm1',
          fileName: 'mybrand.woff2',
          format: 'woff2',
          target: 'both',
          lang: 'ar',
        },
        { id: '', name: 'Broken' },
      ],
    },
    icons: {
      size: 5,
      colorMode: 'invalid-mode',
      customColor: '#C59B27',
    },
    ui: {
      borderRadius: 'invalid-radius',
      buttonStyle: 'glass',
      cardShadow: true,
      cardHoverLift: false,
    },
  });

  assert.equal(normalized.colors.primary, DEFAULT_THEME_CONFIG.colors.primary);
  assert.equal(normalized.colors.secondary, '#D4AF37');
  assert.equal(normalized.colors.light.card, DEFAULT_THEME_CONFIG.colors.light.card);
  assert.equal(normalized.colors.dark.background, '#0B1324');
  assert.equal(normalized.typography.baseFontSize, 20);
  assert.equal(normalized.typography.headingScale, 0.8);
  assert.equal(normalized.typography.headingTracking, 0.08);
  assert.equal(normalized.typography.customFonts.length, 1);
  assert.equal(normalized.icons.size, 14);
  assert.equal(normalized.icons.colorMode, 'auto');
  assert.equal(normalized.ui.borderRadius, 'medium');
  assert.equal(normalized.ui.buttonStyle, 'glass');
  assert.equal(normalized.ui.cardShadow, true);
  assert.equal(normalized.ui.cardHoverLift, false);
});

test('getRadiusValues maps sharp, medium, and round presets', () => {
  assert.equal(getRadiusValues('sharp').button, '2px');
  assert.equal(getRadiusValues('medium').card, '16px');
  assert.equal(getRadiusValues('round').button, '9999px');
});

test('computeThemeCssVariables separates light/dark modes and applies custom fonts and icon colors', () => {
  const customConfig = normalizeThemeConfig({
    ...DEFAULT_THEME_CONFIG,
    colors: COLOR_PRESETS[1].colors, // Navy & Gold
    typography: {
      ...DEFAULT_THEME_CONFIG.typography,
      arabicFont: 'Alexandria',
      englishFont: 'Poppins',
      arabicCustomFontId: 'cf-ar',
      customFonts: [
        {
          id: 'cf-ar',
          name: 'StudioArabic',
          familyName: 'StudioArabic',
          mediaId: 'font-media-1',
          fileName: 'studio.woff2',
          format: 'woff2',
          target: 'both',
          lang: 'ar',
        },
      ],
    },
    icons: {
      ...DEFAULT_THEME_CONFIG.icons,
      colorMode: 'custom',
      customColor: '#C59B27',
    },
    ui: {
      borderRadius: 'round',
      buttonStyle: 'outline',
      cardShadow: true,
      cardHoverLift: true,
    },
  });

  const darkAr = computeThemeCssVariables(customConfig, 'dark', 'ar');
  assert.equal(darkAr['--mk-bg'], '#0B1324');
  assert.equal(darkAr['--mk-surface'], '#131F38');
  assert.equal(darkAr['--mk-primary'], '#C59B27');
  assert.equal(darkAr['--mk-primary-fg'], '#0B0E14');
  assert.equal(getContrastForeground('#2563EB'), '#FFFFFF');
  assert.equal(darkAr['--mk-radius-btn'], '9999px');
  assert.equal(darkAr['--mk-icon-color'], '#C59B27');
  assert.ok(darkAr['--font-display'].startsWith("'StudioArabic'"));
  assert.notEqual(darkAr['--mk-card-shadow'], 'none');

  const lightEn = computeThemeCssVariables(customConfig, 'light', 'en');
  assert.equal(lightEn['--mk-bg'], '#F4F6FA');
  assert.equal(lightEn['--mk-surface'], '#FFFFFF');
  assert.ok(lightEn['--font-display'].startsWith("'Poppins'"));
});

test('detectFontFormat identifies supported font extensions', () => {
  assert.equal(detectFontFormat('Display.WOFF2'), 'woff2');
  assert.equal(detectFontFormat('body.woff'), 'woff');
  assert.equal(detectFontFormat('Heading.otf'), 'opentype');
  assert.equal(detectFontFormat('Legacy.ttf'), 'truetype');
});

test('normalizePortfolioData preserves existing content while adding default theme', () => {
  const legacy = structuredClone(DEFAULT_PORTFOLIO_DATA);
  delete legacy.theme;

  const upgraded = normalizePortfolioData(legacy);
  assert.equal(upgraded.projects.length, DEFAULT_PORTFOLIO_DATA.projects.length);
  assert.equal(upgraded.clients.length, DEFAULT_PORTFOLIO_DATA.clients.length);
  assert.equal(upgraded.services.length, DEFAULT_PORTFOLIO_DATA.services.length);
  assert.ok(upgraded.theme);
  assert.equal(upgraded.theme.colors.primary, '#2563EB');
});

test('export and import backup round-trip retains theme settings and custom font media', () => {
  const customized = normalizePortfolioData({
    ...structuredClone(DEFAULT_PORTFOLIO_DATA),
    theme: {
      ...structuredClone(DEFAULT_THEME_CONFIG),
      colors: structuredClone(COLOR_PRESETS[3].colors),
      ui: {
        borderRadius: 'sharp',
        buttonStyle: 'glass',
        cardShadow: true,
        cardHoverLift: false,
      },
    },
  });
  const media = {
    'font-media-1': {
      id: 'font-media-1',
      name: 'brand.woff2',
      mimeType: 'font/woff2',
      dataUrl: 'data:font/woff2;base64,AAAA',
      sizeBytes: 4,
      createdAt: '2026-01-01T00:00:00.000Z',
    },
  };

  const bundle = createExportBundle(customized, media);
  const parsed = parseImportBundle(JSON.stringify(bundle));
  assert.equal(parsed.ok, true);
  if (!parsed.ok) return;
  assert.equal(parsed.data.theme?.colors.primary, '#1E4D3B');
  assert.equal(parsed.data.theme?.ui.borderRadius, 'sharp');
  assert.equal(parsed.data.theme?.ui.buttonStyle, 'glass');
  assert.equal(parsed.media['font-media-1']?.name, 'brand.woff2');
});

test('sizing defaults use larger clearer client logos and clamp extremes', () => {
  const defaults = normalizeThemeConfig(undefined);
  assert.equal(defaults.sizing.headerLogoHeight, 36);
  assert.equal(defaults.sizing.clientLogoHeight, 64);
  assert.equal(defaults.sizing.serviceIconSize, 24);

  const clamped = normalizeThemeConfig({
    sizing: {
      headerLogoHeight: 200,
      clientLogoHeight: 8,
      serviceIconSize: 80,
    },
    icons: {
      size: 64,
    },
  });
  assert.equal(clamped.sizing.headerLogoHeight, 96);
  assert.equal(clamped.sizing.clientLogoHeight, 32);
  assert.equal(clamped.sizing.serviceIconSize, 48);
  assert.equal(clamped.icons.size, 48);

  const vars = computeThemeCssVariables(clamped, 'light', 'ar');
  assert.equal(vars['--mk-header-logo-h'], '96px');
  assert.equal(vars['--mk-client-logo-h'], '32px');
  assert.equal(vars['--mk-service-icon-size'], '48px');
});

test('alignment normalization and getAlignmentClasses handle auto/right/center/left', () => {
  const normalized = normalizeThemeConfig({
    alignment: {
      globalCards: 'invalid',
      clients: 'center',
    },
  });
  assert.equal(normalized.alignment.globalCards, 'auto');
  assert.equal(normalized.alignment.clients, 'center');

  assert.equal(getAlignmentClasses('auto').text, 'text-start');
  assert.equal(getAlignmentClasses('center').text, 'text-center');
  assert.equal(getAlignmentClasses('center').justify, 'justify-center');
  assert.equal(getAlignmentClasses('right').text, 'text-right');
  assert.equal(getAlignmentClasses('left').text, 'text-left');
});

test('computeSectionOverrideVars emits scoped vars only when enabled', () => {
  assert.equal(computeSectionOverrideVars(undefined), undefined);
  assert.equal(
    computeSectionOverrideVars({
      enabled: false,
      background: '#0E172A',
      text: '#F8FAFC',
      border: '#334155',
    }),
    undefined,
  );

  const styleVars = computeSectionOverrideVars({
    enabled: true,
    background: '#0E172A',
    text: '#F8FAFC',
    border: '#334155',
  });
  assert.ok(styleVars);
  assert.equal(styleVars['--mk-bg'], '#0E172A');
  assert.equal(styleVars['--mk-text'], '#F8FAFC');
  assert.equal(styleVars['--mk-border'], '#334155');
  assert.ok(String(styleVars['--mk-surface']).includes('color-mix'));
});

test('normalizePortfolioData inserts about after hero while preserving 27 clients including خليج عدن للأسماك', () => {
  const legacy = structuredClone(DEFAULT_PORTFOLIO_DATA);
  legacy.sections = legacy.sections.filter((s) => s.id !== 'about');
  delete legacy.about;
  legacy.clients = Array.from({ length: 27 }, (_, idx) => ({
    id: `c-${idx + 1}`,
    name:
      idx === 0
        ? { ar: 'خليج عدن للأسماك', en: 'Gulf of Aden Seafood' }
        : { ar: `عميل ${idx + 1}`, en: `Client ${idx + 1}` },
    sector: { ar: 'أغذية وبحريات', en: 'Seafood' },
    monogram: idx === 0 ? 'خع' : `C${idx + 1}`,
  }));

  const upgraded = normalizePortfolioData(legacy);
  assert.equal(upgraded.clients.length, 27);
  assert.equal(upgraded.clients[0]?.name.ar, 'خليج عدن للأسماك');
  assert.equal(upgraded.sections[0]?.id, 'hero');
  assert.equal(upgraded.sections[1]?.id, 'about');
  assert.ok(upgraded.about);
  assert.equal(upgraded.about.avatarSize, 200);
  assert.ok(upgraded.contact.whatsappButtonLabel?.ar);
  assert.ok(upgraded.contact.whatsappMessage?.ar);
});

test('export and import backup round-trip preserves about, sizing, alignment, sectionColors, and whatsapp copy', () => {
  const customized = normalizePortfolioData({
    ...structuredClone(DEFAULT_PORTFOLIO_DATA),
    about: {
      ...structuredClone(DEFAULT_PORTFOLIO_DATA.about!),
      avatarMediaId: 'avatar-1',
      avatarSize: 240,
      name: { ar: 'مكرجة ديزاين', en: 'Makrageh Design' },
    },
    contact: {
      ...structuredClone(DEFAULT_PORTFOLIO_DATA.contact),
      whatsappButtonLabel: { ar: 'تواصل فوري عبر واتساب', en: 'Instant WhatsApp Chat' },
      whatsappMessage: { ar: 'مرحباً أريد طلب خدمة', en: 'Hello, I need a service' },
    },
    theme: {
      ...structuredClone(DEFAULT_THEME_CONFIG),
      sizing: {
        headerLogoHeight: 48,
        clientLogoHeight: 88,
        serviceIconSize: 32,
      },
      alignment: {
        globalCards: 'right',
        clients: 'center',
      },
      sectionColors: {
        contact: {
          enabled: true,
          background: '#0E172A',
          text: '#F8FAFC',
          border: '#334155',
        },
      },
    },
  });

  const media = {
    'avatar-1': {
      id: 'avatar-1',
      name: 'portrait.webp',
      mimeType: 'image/webp',
      dataUrl: 'data:image/webp;base64,BBBB',
      sizeBytes: 4,
      createdAt: '2026-01-01T00:00:00.000Z',
    },
  };

  const bundle = createExportBundle(customized, media);
  const parsed = parseImportBundle(JSON.stringify(bundle));
  assert.equal(parsed.ok, true);
  if (!parsed.ok) return;
  assert.equal(parsed.data.about?.avatarSize, 240);
  assert.equal(parsed.data.about?.name.ar, 'مكرجة ديزاين');
  assert.equal(parsed.data.theme?.sizing.clientLogoHeight, 88);
  assert.equal(parsed.data.theme?.alignment.clients, 'center');
  assert.equal(parsed.data.theme?.sectionColors.contact?.background, '#0E172A');
  assert.equal(parsed.data.contact.whatsappButtonLabel?.ar, 'تواصل فوري عبر واتساب');
  assert.equal(parsed.media['avatar-1']?.name, 'portrait.webp');
});

test('resolveBaseAssetUrl rewrites /src/assets/ for GitHub Pages subpaths without breaking external or data URLs', () => {
  assert.equal(
    resolveBaseAssetUrl('/src/assets/images/demo.jpg', '/makrageh/'),
    '/makrageh/src/assets/images/demo.jpg',
  );
  assert.equal(
    resolveBaseAssetUrl('/src/assets/images/demo.jpg', '/makrageh'),
    '/makrageh/src/assets/images/demo.jpg',
  );
  assert.equal(
    resolveBaseAssetUrl('/src/assets/images/demo.jpg', './'),
    './src/assets/images/demo.jpg',
  );
  assert.equal(
    resolveBaseAssetUrl('https://example.com/photo.jpg', '/makrageh/'),
    'https://example.com/photo.jpg',
  );
  assert.equal(
    resolveBaseAssetUrl('data:image/png;base64,AAAA', '/makrageh/'),
    'data:image/png;base64,AAAA',
  );
});
