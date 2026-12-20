import { useRef, useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Check,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Trash2,
  Type,
  Upload,
} from 'lucide-react';
import type {
  BorderRadiusPreset,
  ButtonStylePreset,
  CardAlignment,
  CustomFontRecord,
  IconChoice,
  Language,
  MediaAssetRecord,
  PaletteModeColors,
  PortfolioData,
  SectionColorOverride,
  SectionId,
  ThemeConfig,
} from '../../types';
import { deleteMediaAsset, processUploadedImage } from '../../utils/mediaStore';
import { t } from '../../utils/portfolioLogic';
import {
  ARABIC_FONT_OPTIONS,
  COLOR_PRESETS,
  DEFAULT_SECTION_COLORS_LIGHT,
  DEFAULT_THEME_CONFIG,
  ENGLISH_FONT_OPTIONS,
  SECTION_COLOR_KEYS,
  normalizeThemeConfig,
  processUploadedFontFile,
} from '../../utils/themeEngine';
import { DynamicIcon, LUCIDE_ICON_NAMES } from '../DynamicIcon';

interface ThemeBrandingTabProps {
  data: PortfolioData;
  mediaMap: Record<string, MediaAssetRecord>;
  lang: Language;
  onUpdateData: (
    next: PortfolioData | ((prev: PortfolioData) => PortfolioData),
  ) => void;
  onMediaAdded: (record: MediaAssetRecord) => void;
  onMediaRemoved: (id: string) => void;
  onNotify: (msg: string) => void;
}

function ColorPickerField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (hex: string) => void;
}) {
  const [draft, setDraft] = useState(value);
  const [prevValue, setPrevValue] = useState(value);

  if (value !== prevValue) {
    setPrevValue(value);
    setDraft(value);
  }

  const handleTextChange = (raw: string) => {
    setDraft(raw);
    const trimmed = raw.trim();
    if (/^#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/.test(trimmed)) {
      onChange(trimmed);
    }
  };

  return (
    <div className="space-y-1.5 min-w-0">
      <label className="block text-xs font-semibold text-[#3F3F46] dark:text-[#D4D4D8] truncate">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={/^#[0-9a-fA-F]{6}$/.test(value) ? value : '#2563EB'}
          onChange={(e) => {
            setDraft(e.target.value);
            onChange(e.target.value);
          }}
          aria-label={label}
          className="w-9 h-9 rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-white dark:bg-[#09090B] p-0.5 cursor-pointer shrink-0"
        />
        <input
          type="text"
          dir="ltr"
          value={draft}
          onChange={(e) => handleTextChange(e.target.value)}
          onBlur={() => setDraft(value)}
          maxLength={7}
          className="w-full min-w-0 px-2.5 py-2 text-xs font-mono rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-white dark:bg-[#09090B] text-[#0D0E11] dark:text-[#F4F4F5] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
        />
      </div>
    </div>
  );
}

function IconPickerRow({
  label,
  sublabel,
  choice,
  fallbackName,
  allowNone = false,
  mediaMap,
  lang,
  onChange,
  onMediaAdded,
  onMediaRemoved,
  onNotify,
}: {
  label: string;
  sublabel?: string;
  choice: IconChoice | undefined;
  fallbackName: string;
  allowNone?: boolean;
  mediaMap: Record<string, MediaAssetRecord>;
  lang: Language;
  onChange: (next: IconChoice) => void;
  onMediaAdded: (record: MediaAssetRecord) => void;
  onMediaRemoved: (id: string) => void;
  onNotify: (msg: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const currentChoice = choice ?? { name: fallbackName };
  const hasCustomUpload = Boolean(currentChoice.customMediaId || currentChoice.customUrl);

  const handleUpload = async (file: File | undefined) => {
    if (!file) return;
    try {
      const record = await processUploadedImage(file, { compress: false });
      onMediaAdded(record);
      if (currentChoice.customMediaId && currentChoice.customMediaId !== record.id) {
        void deleteMediaAsset(currentChoice.customMediaId);
        onMediaRemoved(currentChoice.customMediaId);
      }
      onChange({
        name: currentChoice.name || fallbackName,
        customMediaId: record.id,
      });
      onNotify(
        lang === 'ar'
          ? 'تم رفع الأيقونة المخصصة وحفظها.'
          : 'Custom icon uploaded and saved.',
      );
    } catch {
      onNotify(
        lang === 'ar'
          ? 'تعذّر قراءة ملف الأيقونة.'
          : 'Could not read icon file.',
      );
    } finally {
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const handleClearCustom = () => {
    if (currentChoice.customMediaId) {
      void deleteMediaAsset(currentChoice.customMediaId);
      onMediaRemoved(currentChoice.customMediaId);
    }
    onChange({ name: currentChoice.name || fallbackName });
  };

  return (
    <div className="rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-[#F8F8F6] dark:bg-[#09090B] overflow-hidden">
      <div className="px-3 py-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-white dark:bg-[#111114] flex items-center justify-center text-[#0D0E11] dark:text-[#F4F4F5] shrink-0">
            <DynamicIcon
              choice={currentChoice}
              fallbackName={fallbackName}
              mediaMap={mediaMap}
              size={18}
            />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold truncate">{label}</p>
            <p className="text-[11px] text-[#71717A] dark:text-[#A1A1AA] truncate">
              {hasCustomUpload
                ? lang === 'ar'
                  ? 'أيقونة مخصصة مرفوعة'
                  : 'Custom uploaded icon'
                : currentChoice.name === 'None'
                  ? lang === 'ar'
                    ? 'بدون أيقونة'
                    : 'No icon'
                  : currentChoice.name}
              {sublabel ? ` · ${sublabel}` : ''}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <input
            ref={fileRef}
            type="file"
            accept=".svg,.png,.webp,image/svg+xml,image/png,image/webp"
            className="hidden"
            onChange={(e) => void handleUpload(e.target.files?.[0])}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-white dark:bg-[#111114] hover:border-[#2563EB] cursor-pointer"
          >
            <Upload className="w-3 h-3" aria-hidden="true" />
            <span className="hidden sm:inline">
              {lang === 'ar' ? 'رفع SVG/PNG' : 'Upload'}
            </span>
          </button>

          {hasCustomUpload && (
            <button
              type="button"
              onClick={handleClearCustom}
              aria-label={lang === 'ar' ? 'إزالة الأيقونة المخصصة' : 'Remove custom icon'}
              className="w-7 h-7 flex items-center justify-center rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-white dark:bg-[#111114] text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold rounded-lg bg-[#0D0E11] dark:bg-[#F4F4F5] text-white dark:text-[#09090B] cursor-pointer"
          >
            <span>{lang === 'ar' ? 'اختيار' : 'Pick'}</span>
            {expanded ? (
              <ChevronUp className="w-3 h-3" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3 h-3" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="p-3 border-t border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114]">
          <div className="grid grid-cols-6 sm:grid-cols-9 gap-1.5">
            {allowNone && (
              <button
                type="button"
                onClick={() => {
                  onChange({ name: 'None' });
                  setExpanded(false);
                }}
                className={`h-9 rounded-lg border text-[10px] font-semibold flex items-center justify-center cursor-pointer transition-colors ${
                  !hasCustomUpload && currentChoice.name === 'None'
                    ? 'border-[#2563EB] bg-[#2563EB]/10 text-[#2563EB]'
                    : 'border-[#E4E4E7] dark:border-[#27272A] hover:border-[#2563EB]'
                }`}
              >
                {lang === 'ar' ? 'لا' : 'Off'}
              </button>
            )}
            {LUCIDE_ICON_NAMES.map((iconName) => {
              const selected = !hasCustomUpload && currentChoice.name === iconName;
              return (
                <button
                  key={iconName}
                  type="button"
                  title={iconName}
                  aria-label={iconName}
                  onClick={() => {
                    if (currentChoice.customMediaId) {
                      void deleteMediaAsset(currentChoice.customMediaId);
                      onMediaRemoved(currentChoice.customMediaId);
                    }
                    onChange({ name: iconName });
                    setExpanded(false);
                  }}
                  className={`h-9 rounded-lg border flex items-center justify-center cursor-pointer transition-colors ${
                    selected
                      ? 'border-[#2563EB] bg-[#2563EB]/10 text-[#2563EB]'
                      : 'border-[#E4E4E7] dark:border-[#27272A] text-[#3F3F46] dark:text-[#D4D4D8] hover:border-[#2563EB]'
                  }`}
                >
                  <DynamicIcon
                    choice={{ name: iconName }}
                    mediaMap={mediaMap}
                    size={16}
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function SliderNumberField({
  label,
  hint,
  value,
  min,
  max,
  unit = 'px',
  onChange,
}: {
  label: string;
  hint?: string;
  value: number;
  min: number;
  max: number;
  unit?: string;
  onChange: (next: number) => void;
}) {
  const clamp = (n: number) =>
    Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : min;

  return (
    <div className="space-y-1.5 min-w-0">
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-semibold text-[#3F3F46] dark:text-[#D4D4D8] truncate">
          {label}
        </label>
        <div className="flex items-center gap-1 shrink-0" dir="ltr">
          <input
            type="number"
            min={min}
            max={max}
            step={1}
            value={value}
            aria-label={label}
            onChange={(e) => {
              const raw = Number(e.target.value);
              if (Number.isFinite(raw) && e.target.value !== '') {
                onChange(clamp(raw));
              }
            }}
            onBlur={(e) => onChange(clamp(Number(e.target.value)))}
            className="w-16 px-2 py-1 text-xs font-mono text-center tabular-nums rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-[#F8F8F6] dark:bg-[#09090B]"
          />
          <span className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">{unit}</span>
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={1}
        value={clamp(value)}
        onChange={(e) => onChange(clamp(Number(e.target.value)))}
        className="w-full accent-[#2563EB] cursor-pointer"
      />
      {hint && (
        <p className="text-[11px] text-[#71717A] dark:text-[#A1A1AA] leading-snug">{hint}</p>
      )}
    </div>
  );
}

export function ThemeBrandingTab({
  data,
  mediaMap,
  lang,
  onUpdateData,
  onMediaAdded,
  onMediaRemoved,
  onNotify,
}: ThemeBrandingTabProps) {
  const themeConfig = normalizeThemeConfig(data.theme);
  const [fontNameInput, setFontNameInput] = useState('');
  const [fontLangTarget, setFontLangTarget] = useState<CustomFontRecord['lang']>('ar');
  const [uploadingFont, setUploadingFont] = useState(false);
  const [expandedSectionColor, setExpandedSectionColor] = useState<SectionId | null>('contact');
  const fontFileRef = useRef<HTMLInputElement | null>(null);

  const patchTheme = (updater: (prev: ThemeConfig) => ThemeConfig) => {
    onUpdateData((prev) => ({
      ...prev,
      theme: updater(normalizeThemeConfig(prev.theme)),
    }));
  };

  const patchModeColors = (
    mode: 'light' | 'dark',
    key: keyof PaletteModeColors,
    hex: string,
  ) => {
    patchTheme((prev) => ({
      ...prev,
      colors: {
        ...prev.colors,
        [mode]: {
          ...prev.colors[mode],
          [key]: hex,
        },
      },
    }));
  };

  const handleApplyPreset = (presetId: string) => {
    const preset = COLOR_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    patchTheme((prev) => ({
      ...prev,
      colors: structuredClone(preset.colors),
    }));
    onNotify(
      lang === 'ar'
        ? `تم تطبيق قالب: ${preset.label.ar}`
        : `Applied preset: ${preset.label.en}`,
    );
  };

  const handleResetColors = () => {
    patchTheme((prev) => ({
      ...prev,
      colors: structuredClone(DEFAULT_THEME_CONFIG.colors),
    }));
    onNotify(
      lang === 'ar'
        ? 'تمت استعادة الألوان الافتراضية دون المساس بالبيانات.'
        : 'Default colors restored without altering your content.',
    );
  };

  const handleResetEntireTheme = () => {
    patchTheme((prev) => ({
      ...structuredClone(DEFAULT_THEME_CONFIG),
      typography: {
        ...structuredClone(DEFAULT_THEME_CONFIG.typography),
        customFonts: prev.typography.customFonts,
      },
    }));
    onNotify(
      lang === 'ar'
        ? 'تمت استعادة إعدادات المظهر الافتراضية.'
        : 'Theme settings reset to defaults.',
    );
  };

  const handleFontUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploadingFont(true);
    try {
      const { font, asset } = await processUploadedFontFile(
        file,
        fontNameInput.trim(),
        fontLangTarget,
      );
      onMediaAdded(asset);
      patchTheme((prev) => ({
        ...prev,
        typography: {
          ...prev.typography,
          customFonts: [...prev.typography.customFonts, font],
          arabicCustomFontId:
            fontLangTarget === 'ar' || fontLangTarget === 'both'
              ? font.id
              : prev.typography.arabicCustomFontId,
          englishCustomFontId:
            fontLangTarget === 'en' || fontLangTarget === 'both'
              ? font.id
              : prev.typography.englishCustomFontId,
        },
      }));
      setFontNameInput('');
      onNotify(
        lang === 'ar'
          ? `تم رفع الخط "${font.name}" وتطبيقه فوراً.`
          : `Font "${font.name}" uploaded and applied.`,
      );
    } catch {
      onNotify(
        lang === 'ar'
          ? 'تعذّر قراءة ملف الخط. جرّب woff2 أو ttf أو otf.'
          : 'Failed to read font file. Use woff2, woff, ttf, or otf.',
      );
    } finally {
      setUploadingFont(false);
      if (fontFileRef.current) fontFileRef.current.value = '';
    }
  };

  const handleDeleteFont = (font: CustomFontRecord) => {
    void deleteMediaAsset(font.mediaId);
    onMediaRemoved(font.mediaId);
    patchTheme((prev) => ({
      ...prev,
      typography: {
        ...prev.typography,
        customFonts: prev.typography.customFonts.filter((f) => f.id !== font.id),
        arabicCustomFontId:
          prev.typography.arabicCustomFontId === font.id
            ? undefined
            : prev.typography.arabicCustomFontId,
        englishCustomFontId:
          prev.typography.englishCustomFontId === font.id
            ? undefined
            : prev.typography.englishCustomFontId,
      },
    }));
    onNotify(lang === 'ar' ? 'تم حذف الخط المخصص.' : 'Custom font removed.');
  };

  const activePresetId = COLOR_PRESETS.find(
    (p) =>
      p.colors.primary.toLowerCase() === themeConfig.colors.primary.toLowerCase() &&
      p.colors.light.background.toLowerCase() ===
        themeConfig.colors.light.background.toLowerCase() &&
      p.colors.dark.background.toLowerCase() ===
        themeConfig.colors.dark.background.toLowerCase(),
  )?.id;

  const radiusOptions: { id: BorderRadiusPreset; ar: string; en: string; preview: string }[] = [
    { id: 'sharp', ar: 'حاد', en: 'Sharp', preview: 'rounded-[2px]' },
    { id: 'medium', ar: 'متوسط', en: 'Medium', preview: 'rounded-lg' },
    { id: 'round', ar: 'دائري', en: 'Round', preview: 'rounded-full' },
  ];

  const buttonOptions: { id: ButtonStylePreset; ar: string; en: string; sample: string }[] = [
    {
      id: 'solid',
      ar: 'ممتلئ',
      en: 'Solid',
      sample: 'bg-[#2563EB] text-white border border-[#2563EB]',
    },
    {
      id: 'outline',
      ar: 'مفرغ',
      en: 'Outline',
      sample: 'bg-transparent text-[#2563EB] border border-[#2563EB]',
    },
    {
      id: 'glass',
      ar: 'زجاجي',
      en: 'Glass',
      sample: 'bg-[#2563EB]/12 text-[#2563EB] border border-[#2563EB]/30 backdrop-blur-xs',
    },
  ];

  return (
    <div className="space-y-6">
      {/* 1. COLOR SYSTEM */}
      <section className="p-4 sm:p-5 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-sm font-bold">
              {lang === 'ar' ? '1. الألوان والهوية البصرية' : '1. Color System'}
            </h3>
            <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-0.5">
              {lang === 'ar'
                ? 'تُطبّق التعديلات فوراً على الوضعين النهاري والليلي.'
                : 'Changes apply live across light and dark modes.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetColors}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] text-xs font-semibold hover:bg-[#F4F4F2] dark:hover:bg-[#18181B] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {lang === 'ar' ? 'استعادة الألوان الافتراضية' : 'Reset Default Colors'}
            </span>
          </button>
        </div>

        {/* Presets */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
            {lang === 'ar' ? 'قوالب ألوان جاهزة' : 'One-Click Presets'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {COLOR_PRESETS.map((preset) => {
              const isActive = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleApplyPreset(preset.id)}
                  className={`p-3 rounded-xl border text-start flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                    isActive
                      ? 'border-[#2563EB] bg-[#2563EB]/5'
                      : 'border-[#E4E4E7] dark:border-[#27272A] hover:border-[#A1A1AA]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex items-center -space-x-1 rtl:space-x-reverse shrink-0">
                      <span
                        className="w-5 h-5 rounded-full border border-white/80"
                        style={{ backgroundColor: preset.colors.primary }}
                      />
                      <span
                        className="w-5 h-5 rounded-full border border-white/80"
                        style={{ backgroundColor: preset.colors.secondary }}
                      />
                      <span
                        className="w-5 h-5 rounded-full border border-black/15"
                        style={{ backgroundColor: preset.colors.dark.background }}
                      />
                    </span>
                    <span className="text-xs font-semibold truncate">
                      {preset.label[lang]}
                    </span>
                  </div>
                  {isActive && (
                    <Check className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Brand Primary & Secondary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#E4E4E7] dark:border-[#27272A]">
          <ColorPickerField
            label={lang === 'ar' ? 'اللون الأساسي (Primary)' : 'Primary Color'}
            value={themeConfig.colors.primary}
            onChange={(hex) =>
              patchTheme((prev) => ({
                ...prev,
                colors: { ...prev.colors, primary: hex },
              }))
            }
          />
          <ColorPickerField
            label={lang === 'ar' ? 'اللون الثانوي (Secondary)' : 'Secondary / Accent'}
            value={themeConfig.colors.secondary}
            onChange={(hex) =>
              patchTheme((prev) => ({
                ...prev,
                colors: { ...prev.colors, secondary: hex },
              }))
            }
          />
        </div>

        {/* Light Mode Colors */}
        <div className="space-y-2.5 pt-3 border-t border-[#E4E4E7] dark:border-[#27272A]">
          <p className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
            {lang === 'ar' ? 'ألوان الوضع النهاري (Light Mode)' : 'Light Mode Surface Colors'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <ColorPickerField
              label={lang === 'ar' ? 'الخلفية' : 'Background'}
              value={themeConfig.colors.light.background}
              onChange={(hex) => patchModeColors('light', 'background', hex)}
            />
            <ColorPickerField
              label={lang === 'ar' ? 'البطاقات' : 'Cards'}
              value={themeConfig.colors.light.card}
              onChange={(hex) => patchModeColors('light', 'card', hex)}
            />
            <ColorPickerField
              label={lang === 'ar' ? 'النصوص' : 'Text'}
              value={themeConfig.colors.light.text}
              onChange={(hex) => patchModeColors('light', 'text', hex)}
            />
          </div>
        </div>

        {/* Dark Mode Colors */}
        <div className="space-y-2.5 pt-3 border-t border-[#E4E4E7] dark:border-[#27272A]">
          <p className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
            {lang === 'ar' ? 'ألوان الوضع الليلي (Dark Mode)' : 'Dark Mode Surface Colors'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <ColorPickerField
              label={lang === 'ar' ? 'الخلفية' : 'Background'}
              value={themeConfig.colors.dark.background}
              onChange={(hex) => patchModeColors('dark', 'background', hex)}
            />
            <ColorPickerField
              label={lang === 'ar' ? 'البطاقات' : 'Cards'}
              value={themeConfig.colors.dark.card}
              onChange={(hex) => patchModeColors('dark', 'card', hex)}
            />
            <ColorPickerField
              label={lang === 'ar' ? 'النصوص' : 'Text'}
              value={themeConfig.colors.dark.text}
              onChange={(hex) => patchModeColors('dark', 'text', hex)}
            />
          </div>
        </div>
      </section>

      {/* 2. TYPOGRAPHY & CUSTOM FONTS */}
      <section className="p-4 sm:p-5 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] space-y-5">
        <div>
          <h3 className="font-display text-sm font-bold">
            {lang === 'ar'
              ? '2. الخطوط والخطوط المخصصة'
              : '2. Typography & Custom Fonts'}
          </h3>
          <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-0.5">
            {lang === 'ar'
              ? 'اختر خطاً مستقلاً لكل لغة أو ارفع ملف خطك الخاص (.woff2, .woff, .ttf, .otf).'
              : 'Choose separate fonts per language or upload your own font file.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5 min-w-0">
            <label className="block text-xs font-semibold">
              {lang === 'ar' ? 'الخط العربي' : 'Arabic Font'}
            </label>
            <select
              value={
                themeConfig.typography.arabicCustomFontId
                  ? `custom:${themeConfig.typography.arabicCustomFontId}`
                  : themeConfig.typography.arabicFont
              }
              onChange={(e) => {
                const val = e.target.value;
                if (val.startsWith('custom:')) {
                  patchTheme((prev) => ({
                    ...prev,
                    typography: {
                      ...prev.typography,
                      arabicCustomFontId: val.slice(7),
                    },
                  }));
                } else {
                  patchTheme((prev) => ({
                    ...prev,
                    typography: {
                      ...prev.typography,
                      arabicFont: val,
                      arabicCustomFontId: undefined,
                    },
                  }));
                }
              }}
              className="w-full px-3 py-2 text-xs rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-[#F8F8F6] dark:bg-[#09090B]"
            >
              <optgroup label={lang === 'ar' ? 'خطوط Google' : 'Google Fonts'}>
                {ARABIC_FONT_OPTIONS.map((f) => (
                  <option key={f.family} value={f.family}>
                    {f.label}
                  </option>
                ))}
              </optgroup>
              {themeConfig.typography.customFonts.length > 0 && (
                <optgroup label={lang === 'ar' ? 'خطوط مرفوعة' : 'Uploaded Fonts'}>
                  {themeConfig.typography.customFonts.map((f) => (
                    <option key={f.id} value={`custom:${f.id}`}>
                      {f.name} ({f.format})
                    </option>
                  ))}
                </optgroup>
              )}
            </select>
          </div>

          <div className="space-y-1.5 min-w-0">
            <label className="block text-xs font-semibold">
              {lang === 'ar' ? 'الخط الإنجليزي' : 'English Font'}
            </label>
            <select
              value={
                themeConfig.typography.englishCustomFontId
                  ? `custom:${themeConfig.typography.englishCustomFontId}`
                  : themeConfig.typography.englishFont
              }
              onChange={(e) => {
                const val = e.target.value;
                if (val.startsWith('custom:')) {
                  patchTheme((prev) => ({
                    ...prev,
                    typography: {
                      ...prev.typography,
                      englishCustomFontId: val.slice(7),
                    },
                  }));
                } else {
                  patchTheme((prev) => ({
                    ...prev,
                    typography: {
                      ...prev.typography,
                      englishFont: val,
                      englishCustomFontId: undefined,
                    },
                  }));
                }
              }}
              className="w-full px-3 py-2 text-xs rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-[#F8F8F6] dark:bg-[#09090B]"
            >
              <optgroup label={lang === 'ar' ? 'خطوط Google' : 'Google Fonts'}>
                {ENGLISH_FONT_OPTIONS.map((f) => (
                  <option key={f.family} value={f.family}>
                    {f.label}
                  </option>
                ))}
              </optgroup>
              {themeConfig.typography.customFonts.length > 0 && (
                <optgroup label={lang === 'ar' ? 'خطوط مرفوعة' : 'Uploaded Fonts'}>
                  {themeConfig.typography.customFonts.map((f) => (
                    <option key={f.id} value={`custom:${f.id}`}>
                      {f.name} ({f.format})
                    </option>
                  ))}
                </optgroup>
              )}
            </select>
          </div>
        </div>

        {/* Custom Font Upload */}
        <div className="p-3.5 rounded-xl border border-dashed border-[#D4D4D8] dark:border-[#3F3F46] bg-[#F8F8F6] dark:bg-[#09090B] space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <Type className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
            <span>
              {lang === 'ar' ? 'رفع خط خاص من الجهاز' : 'Upload Custom Font File'}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <input
              type="text"
              value={fontNameInput}
              onChange={(e) => setFontNameInput(e.target.value)}
              placeholder={lang === 'ar' ? 'اسم الخط (مثال: BrandSans)' : 'Font name (e.g. BrandSans)'}
              className="sm:col-span-5 px-3 py-2 text-xs rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-white dark:bg-[#111114]"
            />
            <select
              value={fontLangTarget}
              onChange={(e) =>
                setFontLangTarget(e.target.value as CustomFontRecord['lang'])
              }
              aria-label={lang === 'ar' ? 'لغة الخط المرفوع' : 'Target language'}
              className="sm:col-span-4 px-2.5 py-2 text-xs rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-white dark:bg-[#111114]"
            >
              <option value="ar">{lang === 'ar' ? 'تطبيق للعربية' : 'Apply to Arabic'}</option>
              <option value="en">{lang === 'ar' ? 'تطبيق للإنجليزية' : 'Apply to English'}</option>
              <option value="both">{lang === 'ar' ? 'لكلا اللغتين' : 'Both Languages'}</option>
            </select>
            <div className="sm:col-span-3">
              <input
                ref={fontFileRef}
                type="file"
                accept=".woff2,.woff,.ttf,.otf"
                className="hidden"
                onChange={(e) => void handleFontUpload(e.target.files?.[0])}
              />
              <button
                type="button"
                disabled={uploadingFont}
                onClick={() => fontFileRef.current?.click()}
                className="w-full h-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
              >
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'ar' ? 'رفع' : 'Upload'}</span>
              </button>
            </div>
          </div>

          {themeConfig.typography.customFonts.length > 0 && (
            <div className="space-y-1.5 pt-2 border-t border-[#E4E4E7] dark:border-[#27272A]">
              {themeConfig.typography.customFonts.map((font) => (
                <div
                  key={font.id}
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] text-xs"
                >
                  <div className="min-w-0">
                    <span className="font-semibold truncate block">{font.name}</span>
                    <span className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
                      {font.fileName} · {font.format.toUpperCase()}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteFont(font)}
                    aria-label={lang === 'ar' ? `حذف خط ${font.name}` : `Delete font ${font.name}`}
                    className="p-1.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-md cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sliders: Font Size, Heading Scale, Tracking */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <label className="space-y-1.5 block">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold">
                {lang === 'ar' ? 'حجم الخط الأساسي' : 'Base Font Size'}
              </span>
              <span className="tabular-nums text-[#71717A] dark:text-[#A1A1AA]" dir="ltr">
                {themeConfig.typography.baseFontSize}px
              </span>
            </div>
            <input
              type="range"
              min={13}
              max={20}
              step={0.5}
              value={themeConfig.typography.baseFontSize}
              onChange={(e) =>
                patchTheme((prev) => ({
                  ...prev,
                  typography: {
                    ...prev.typography,
                    baseFontSize: Number(e.target.value),
                  },
                }))
              }
              className="w-full accent-[#2563EB] cursor-pointer"
            />
          </label>

          <label className="space-y-1.5 block">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold">
                {lang === 'ar' ? 'مقياس العناوين' : 'Heading Scale'}
              </span>
              <span className="tabular-nums text-[#71717A] dark:text-[#A1A1AA]" dir="ltr">
                {themeConfig.typography.headingScale.toFixed(2)}×
              </span>
            </div>
            <input
              type="range"
              min={0.8}
              max={1.25}
              step={0.05}
              value={themeConfig.typography.headingScale}
              onChange={(e) =>
                patchTheme((prev) => ({
                  ...prev,
                  typography: {
                    ...prev.typography,
                    headingScale: Number(e.target.value),
                  },
                }))
              }
              className="w-full accent-[#2563EB] cursor-pointer"
            />
          </label>

          <label className="space-y-1.5 block">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold">
                {lang === 'ar' ? 'تباعد العناوين' : 'Heading Tracking'}
              </span>
              <span className="tabular-nums text-[#71717A] dark:text-[#A1A1AA]" dir="ltr">
                {themeConfig.typography.headingTracking.toFixed(2)}em
              </span>
            </div>
            <input
              type="range"
              min={-0.05}
              max={0.08}
              step={0.01}
              value={themeConfig.typography.headingTracking}
              onChange={(e) =>
                patchTheme((prev) => ({
                  ...prev,
                  typography: {
                    ...prev.typography,
                    headingTracking: Number(e.target.value),
                  },
                }))
              }
              className="w-full accent-[#2563EB] cursor-pointer"
            />
          </label>
        </div>
      </section>

      {/* 3. ICONS MANAGER */}
      <section className="p-4 sm:p-5 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] space-y-5">
        <div>
          <h3 className="font-display text-sm font-bold">
            {lang === 'ar' ? '3. مدير الأيقونات' : '3. Icons Manager'}
          </h3>
          <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-0.5">
            {lang === 'ar'
              ? 'غيّر أيقونات الخدمات، الأزرار الرئيسية، وروابط التواصل من Lucide أو برفع SVG/PNG.'
              : 'Swap service, button, and social icons using Lucide or custom SVG/PNG uploads.'}
          </p>
        </div>

        {/* Global Icon Size & Color Mode */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-[#E4E4E7] dark:border-[#27272A]">
          <SliderNumberField
            label={lang === 'ar' ? 'حجم الأيقونات العام' : 'Global Icon Size'}
            value={themeConfig.icons.size}
            min={14}
            max={48}
            onChange={(next) =>
              patchTheme((prev) => ({
                ...prev,
                icons: { ...prev.icons, size: next },
              }))
            }
          />

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold">
              {lang === 'ar' ? 'لون الأيقونات' : 'Icon Color Mode'}
            </label>
            <div className="flex items-center gap-2">
              <select
                value={themeConfig.icons.colorMode}
                onChange={(e) =>
                  patchTheme((prev) => ({
                    ...prev,
                    icons: {
                      ...prev.icons,
                      colorMode: e.target.value as ThemeConfig['icons']['colorMode'],
                    },
                  }))
                }
                className="flex-1 px-2.5 py-2 text-xs rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] bg-[#F8F8F6] dark:bg-[#09090B]"
              >
                <option value="auto">{lang === 'ar' ? 'تلقائي مع الهوية' : 'Auto (Theme)'}</option>
                <option value="primary">{lang === 'ar' ? 'اللون الأساسي' : 'Primary Color'}</option>
                <option value="secondary">{lang === 'ar' ? 'اللون الثانوي' : 'Secondary Color'}</option>
                <option value="custom">{lang === 'ar' ? 'لون مخصص' : 'Custom Color'}</option>
              </select>
              {themeConfig.icons.colorMode === 'custom' && (
                <input
                  type="color"
                  value={themeConfig.icons.customColor}
                  onChange={(e) =>
                    patchTheme((prev) => ({
                      ...prev,
                      icons: { ...prev.icons, customColor: e.target.value },
                    }))
                  }
                  className="w-9 h-9 rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] p-0.5 cursor-pointer shrink-0"
                />
              )}
            </div>
          </div>
        </div>

        {/* Service Icons */}
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
            {lang === 'ar' ? 'أيقونات الخدمات' : 'Service Icons'}
          </p>
          <div className="space-y-2">
            {data.services.map((srv) => (
              <IconPickerRow
                key={srv.id}
                label={t(srv.title, lang)}
                sublabel={srv.number}
                choice={themeConfig.icons.services[srv.id]}
                fallbackName={srv.icon}
                mediaMap={mediaMap}
                lang={lang}
                onChange={(next) =>
                  patchTheme((prev) => ({
                    ...prev,
                    icons: {
                      ...prev.icons,
                      services: { ...prev.icons.services, [srv.id]: next },
                    },
                  }))
                }
                onMediaAdded={onMediaAdded}
                onMediaRemoved={onMediaRemoved}
                onNotify={onNotify}
              />
            ))}
          </div>
        </div>

        {/* Main CTA Button Icons */}
        <div className="space-y-2.5 pt-3 border-t border-[#E4E4E7] dark:border-[#27272A]">
          <p className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
            {lang === 'ar' ? 'أيقونات الأزرار الرئيسية' : 'Main Button Icons'}
          </p>
          <div className="space-y-2">
            <IconPickerRow
              label={lang === 'ar' ? 'زر استعراض الأعمال (Hero)' : 'Hero Primary Button'}
              choice={themeConfig.icons.heroPrimaryButton}
              fallbackName="ArrowDown"
              allowNone
              mediaMap={mediaMap}
              lang={lang}
              onChange={(next) =>
                patchTheme((prev) => ({
                  ...prev,
                  icons: { ...prev.icons, heroPrimaryButton: next },
                }))
              }
              onMediaAdded={onMediaAdded}
              onMediaRemoved={onMediaRemoved}
              onNotify={onNotify}
            />
            <IconPickerRow
              label={lang === 'ar' ? 'زر طلب عرض سعر (Hero)' : 'Hero Secondary Button'}
              choice={themeConfig.icons.heroSecondaryButton}
              fallbackName="None"
              allowNone
              mediaMap={mediaMap}
              lang={lang}
              onChange={(next) =>
                patchTheme((prev) => ({
                  ...prev,
                  icons: { ...prev.icons, heroSecondaryButton: next },
                }))
              }
              onMediaAdded={onMediaAdded}
              onMediaRemoved={onMediaRemoved}
              onNotify={onNotify}
            />
            <IconPickerRow
              label={lang === 'ar' ? 'زر إرسال التواصل' : 'Contact Submit Button'}
              choice={themeConfig.icons.contactSubmitButton}
              fallbackName="Send"
              allowNone
              mediaMap={mediaMap}
              lang={lang}
              onChange={(next) =>
                patchTheme((prev) => ({
                  ...prev,
                  icons: { ...prev.icons, contactSubmitButton: next },
                }))
              }
              onMediaAdded={onMediaAdded}
              onMediaRemoved={onMediaRemoved}
              onNotify={onNotify}
            />
          </div>
        </div>

        {/* Social Link Icons */}
        {data.contact.socialLinks.length > 0 && (
          <div className="space-y-2.5 pt-3 border-t border-[#E4E4E7] dark:border-[#27272A]">
            <p className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
              {lang === 'ar' ? 'أيقونات روابط التواصل' : 'Social Link Icons'}
            </p>
            <div className="space-y-2">
              {data.contact.socialLinks.map((soc) => (
                <IconPickerRow
                  key={soc.id}
                  label={soc.platform}
                  choice={themeConfig.icons.social[soc.id]}
                  fallbackName="ExternalLink"
                  allowNone
                  mediaMap={mediaMap}
                  lang={lang}
                  onChange={(next) =>
                    patchTheme((prev) => ({
                      ...prev,
                      icons: {
                        ...prev.icons,
                        social: { ...prev.icons.social, [soc.id]: next },
                      },
                    }))
                  }
                  onMediaAdded={onMediaAdded}
                  onMediaRemoved={onMediaRemoved}
                  onNotify={onNotify}
                />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 4. UI STYLE CONTROLS */}
      <section className="p-4 sm:p-5 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] space-y-5">
        <div>
          <h3 className="font-display text-sm font-bold">
            {lang === 'ar' ? '4. شكل الواجهة والتفاعل' : '4. UI Style Controls'}
          </h3>
          <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-0.5">
            {lang === 'ar'
              ? 'تحكم باستدارة الحواف ونمط الأزرار والظلال وحركة البطاقات.'
              : 'Configure border radius, button style, shadows, and hover motion.'}
          </p>
        </div>

        {/* Border Radius */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
            {lang === 'ar' ? 'استدارة الحواف (Border Radius)' : 'Border Radius'}
          </p>
          <div className="grid grid-cols-3 gap-2.5">
            {radiusOptions.map((opt) => {
              const selected = themeConfig.ui.borderRadius === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    patchTheme((prev) => ({
                      ...prev,
                      ui: { ...prev.ui, borderRadius: opt.id },
                    }))
                  }
                  className={`p-3 rounded-xl border flex flex-col items-center gap-2 cursor-pointer transition-colors ${
                    selected
                      ? 'border-[#2563EB] bg-[#2563EB]/5 text-[#2563EB]'
                      : 'border-[#E4E4E7] dark:border-[#27272A] hover:border-[#A1A1AA]'
                  }`}
                >
                  <span
                    className={`w-10 h-6 border-2 border-current ${opt.preview}`}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold">{opt[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Button Style */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
            {lang === 'ar' ? 'نمط الأزرار (Button Style)' : 'Button Style'}
          </p>
          <div className="grid grid-cols-3 gap-2.5">
            {buttonOptions.map((opt) => {
              const selected = themeConfig.ui.buttonStyle === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    patchTheme((prev) => ({
                      ...prev,
                      ui: { ...prev.ui, buttonStyle: opt.id },
                    }))
                  }
                  className={`p-3 rounded-xl border flex flex-col items-center gap-2 cursor-pointer transition-colors ${
                    selected
                      ? 'border-[#2563EB] bg-[#2563EB]/5'
                      : 'border-[#E4E4E7] dark:border-[#27272A] hover:border-[#A1A1AA]'
                  }`}
                >
                  <span
                    className={`px-3 py-1 text-[11px] font-semibold rounded-md ${opt.sample}`}
                    aria-hidden="true"
                  >
                    {lang === 'ar' ? 'زر' : 'Btn'}
                  </span>
                  <span className="text-xs font-semibold">{opt[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Shadows & Hover Toggles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <label className="flex items-center justify-between gap-3 p-3 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-[#F8F8F6] dark:bg-[#09090B] cursor-pointer">
            <div>
              <span className="block text-xs font-semibold">
                {lang === 'ar' ? 'ظلال البطاقات' : 'Card Shadows'}
              </span>
              <span className="block text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
                {lang === 'ar' ? 'إظهار عمق ناعم أسفل البطاقات' : 'Soft elevation under cards'}
              </span>
            </div>
            <input
              type="checkbox"
              checked={themeConfig.ui.cardShadow}
              onChange={(e) =>
                patchTheme((prev) => ({
                  ...prev,
                  ui: { ...prev.ui, cardShadow: e.target.checked },
                }))
              }
              className="w-4 h-4 accent-[#2563EB] shrink-0"
            />
          </label>

          <label className="flex items-center justify-between gap-3 p-3 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-[#F8F8F6] dark:bg-[#09090B] cursor-pointer">
            <div>
              <span className="block text-xs font-semibold">
                {lang === 'ar' ? 'تأثير Hover للبطاقات' : 'Card Hover Lift'}
              </span>
              <span className="block text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
                {lang === 'ar' ? 'ارتفاع لطيف عند تمرير المؤشر' : 'Subtle lift on pointer hover'}
              </span>
            </div>
            <input
              type="checkbox"
              checked={themeConfig.ui.cardHoverLift}
              onChange={(e) =>
                patchTheme((prev) => ({
                  ...prev,
                  ui: { ...prev.ui, cardHoverLift: e.target.checked },
                }))
              }
              className="w-4 h-4 accent-[#2563EB] shrink-0"
            />
          </label>
        </div>

      </section>

      {/* 5. INDEPENDENT LOGO & ICON SIZES */}
      <section className="p-4 sm:p-5 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-sm font-bold">
              {lang === 'ar'
                ? '5. أحجام الشعارات والأيقونات'
                : '5. Logo & Icon Sizes'}
            </h3>
            <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-0.5">
              {lang === 'ar'
                ? 'تحكم مستقل بحجم شعار الهيدر وشعارات العملاء وأيقونات الخدمات والأيقونات العامة.'
                : 'Independently size header logo, client logos, service icons, and general UI icons.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              patchTheme((prev) => ({
                ...prev,
                sizing: structuredClone(DEFAULT_THEME_CONFIG.sizing),
                icons: { ...prev.icons, size: DEFAULT_THEME_CONFIG.icons.size },
              }));
              onNotify(
                lang === 'ar'
                  ? 'تمت استعادة الأحجام الافتراضية.'
                  : 'Default sizes restored.',
              );
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] text-[11px] font-semibold text-[#52525B] dark:text-[#D4D4D8] hover:text-[#0D0E11] dark:hover:text-white cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
            <span>{lang === 'ar' ? 'افتراضي' : 'Reset'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-3.5 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-[#F8F8F6] dark:bg-[#09090B]">
            <SliderNumberField
              label={lang === 'ar' ? 'حجم شعار الهيدر' : 'Header Logo Size'}
              hint={
                lang === 'ar'
                  ? 'يغيّر ارتفاع الشعار أو النص في الشريط العلوي (24–96px).'
                  : 'Adjusts header logo height or wordmark size (24–96px).'
              }
              value={themeConfig.sizing.headerLogoHeight}
              min={24}
              max={96}
              onChange={(next) =>
                patchTheme((prev) => ({
                  ...prev,
                  sizing: { ...prev.sizing, headerLogoHeight: next },
                }))
              }
            />
          </div>

          <div className="p-3.5 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-[#F8F8F6] dark:bg-[#09090B]">
            <SliderNumberField
              label={lang === 'ar' ? 'حجم شعارات العملاء' : 'Client Logos Size'}
              hint={
                lang === 'ar'
                  ? 'الافتراضي 64px لظهور أكبر وأوضح للشعارات (32–128px).'
                  : 'Default 64px for clearer, larger client logos (32–128px).'
              }
              value={themeConfig.sizing.clientLogoHeight}
              min={32}
              max={128}
              onChange={(next) =>
                patchTheme((prev) => ({
                  ...prev,
                  sizing: { ...prev.sizing, clientLogoHeight: next },
                }))
              }
            />
          </div>

          <div className="p-3.5 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-[#F8F8F6] dark:bg-[#09090B]">
            <SliderNumberField
              label={lang === 'ar' ? 'حجم أيقونات الخدمات الستة' : 'Service Icons Size'}
              hint={
                lang === 'ar'
                  ? 'يتحكم بأيقونات بطاقات الخدمات والإطار المحيط بها (14–48px).'
                  : 'Controls service card icons and container scale (14–48px).'
              }
              value={themeConfig.sizing.serviceIconSize}
              min={14}
              max={48}
              onChange={(next) =>
                patchTheme((prev) => ({
                  ...prev,
                  sizing: { ...prev.sizing, serviceIconSize: next },
                }))
              }
            />
          </div>

          <div className="p-3.5 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-[#F8F8F6] dark:bg-[#09090B]">
            <SliderNumberField
              label={lang === 'ar' ? 'حجم الأيقونات العامة' : 'General UI Icons Size'}
              hint={
                lang === 'ar'
                  ? 'يطبق على أيقونات الأزرار الرئيسية وروابط التواصل (14–48px).'
                  : 'Applies to primary CTA buttons and social icons (14–48px).'
              }
              value={themeConfig.icons.size}
              min={14}
              max={48}
              onChange={(next) =>
                patchTheme((prev) => ({
                  ...prev,
                  icons: { ...prev.icons, size: next },
                }))
              }
            />
          </div>
        </div>
      </section>

      {/* 6. CARD & CONTENT ALIGNMENT */}
      <section className="p-4 sm:p-5 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] space-y-4">
        <div>
          <h3 className="font-display text-sm font-bold">
            {lang === 'ar'
              ? '6. محاذاة البطاقات والعناصر'
              : '6. Card & Section Alignment'}
          </h3>
          <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-0.5">
            {lang === 'ar'
              ? 'تحكم عام بجميع البطاقات، مع خيار محاذاة مستقل لقسم العملاء.'
              : 'Set global alignment for all cards and override the Clients section independently.'}
          </p>
        </div>

        <div className="space-y-4">
          {(
            [
              {
                key: 'globalCards',
                title: lang === 'ar' ? 'المحاذاة العامة لجميع البطاقات' : 'Global Card Alignment',
                subtitle:
                  lang === 'ar'
                    ? 'تشمل الخدمات والأعمال وآلية العمل وقسم نبذة عني.'
                    : 'Applies to Services, Portfolio, Process, and About sections.',
                value: themeConfig.alignment.globalCards,
              },
              {
                key: 'clients',
                title: lang === 'ar' ? 'محاذاة بطاقات العملاء (مستقل)' : 'Clients Section Alignment',
                subtitle:
                  lang === 'ar'
                    ? 'لتوسيط شعارات وأسماء العملاء أو محاذاتها لليمين/اليسار بشكل مستقل.'
                    : 'Center or align client logos and labels independently from other cards.',
                value: themeConfig.alignment.clients,
              },
            ] as const
          ).map((group) => {
            const options: Array<{
              id: CardAlignment;
              label: string;
              icon: typeof AlignRight | null;
            }> = [
              { id: 'auto', label: lang === 'ar' ? 'تلقائي' : 'Auto', icon: null },
              { id: 'right', label: lang === 'ar' ? 'يمين' : 'Right', icon: AlignRight },
              { id: 'center', label: lang === 'ar' ? 'توسيط' : 'Center', icon: AlignCenter },
              { id: 'left', label: lang === 'ar' ? 'يسار' : 'Left', icon: AlignLeft },
            ];
            return (
              <div
                key={group.key}
                className="p-3.5 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-[#F8F8F6] dark:bg-[#09090B] space-y-2.5"
              >
                <div>
                  <p className="text-xs font-semibold">{group.title}</p>
                  <p className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">{group.subtitle}</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {options.map((opt) => {
                    const Icon = opt.icon;
                    const active = group.value === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          patchTheme((prev) => ({
                            ...prev,
                            alignment: {
                              ...prev.alignment,
                              [group.key]: opt.id,
                            },
                          }))
                        }
                        className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                          active
                            ? 'border-[#2563EB] bg-[#2563EB]/10 text-[#2563EB]'
                            : 'border-[#D4D4D8] dark:border-[#3F3F46] bg-white dark:bg-[#111114] text-[#52525B] dark:text-[#D4D4D8] hover:border-[#A1A1AA]'
                        }`}
                      >
                        {Icon && <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. PER-SECTION INDEPENDENT COLORS */}
      <section className="p-4 sm:p-5 rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] space-y-4">
        <div>
          <h3 className="font-display text-sm font-bold">
            {lang === 'ar'
              ? '7. ألوان كل سكشن بشكل مستقل'
              : '7. Per-Section Custom Colors'}
          </h3>
          <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-0.5">
            {lang === 'ar'
              ? 'خصّص لون الخلفية والنص والحدود لأي قسم بشكل منفصل مع إمكانية استعادة افتراضيه بضغطة زر.'
              : 'Override background, text, and border colors for individual sections with one-click reset.'}
          </p>
        </div>

        <div className="space-y-2">
          {SECTION_COLOR_KEYS.map(({ id: secId, label: secLabel }) => {
            const current: SectionColorOverride =
              themeConfig.sectionColors[secId] ?? {
                ...DEFAULT_SECTION_COLORS_LIGHT[secId],
                enabled: false,
              };
            const isExpanded = expandedSectionColor === secId;
            const updateSectionColor = (patch: Partial<SectionColorOverride>) => {
              patchTheme((prev) => {
                const existing = prev.sectionColors[secId] ?? {
                  ...DEFAULT_SECTION_COLORS_LIGHT[secId],
                  enabled: false,
                };
                return {
                  ...prev,
                  sectionColors: {
                    ...prev.sectionColors,
                    [secId]: { ...existing, ...patch },
                  },
                };
              });
            };
            const resetSectionColor = () => {
              patchTheme((prev) => {
                const next = { ...prev.sectionColors };
                delete next[secId];
                return { ...prev, sectionColors: next };
              });
              onNotify(
                lang === 'ar'
                  ? `تمت استعادة ألوان قسم "${secLabel.ar}".`
                  : `Restored default colors for ${secLabel.en}.`,
              );
            };

            return (
              <div
                key={secId}
                className="rounded-xl border border-[#E4E4E7] dark:border-[#27272A] bg-[#F8F8F6] dark:bg-[#09090B] overflow-hidden"
              >
                <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                  <button
                    type="button"
                    onClick={() => setExpandedSectionColor(isExpanded ? null : secId)}
                    className="flex-1 flex items-center gap-2.5 min-w-0 text-start cursor-pointer"
                  >
                    <span className="flex items-center -space-x-1 rtl:space-x-reverse shrink-0">
                      <span
                        className="w-4 h-4 rounded-full border border-black/15"
                        style={{
                          backgroundColor: current.enabled
                            ? current.background
                            : 'transparent',
                        }}
                        aria-hidden="true"
                      />
                      <span
                        className="w-4 h-4 rounded-full border border-black/15"
                        style={{
                          backgroundColor: current.enabled ? current.text : 'transparent',
                        }}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="text-xs font-semibold truncate">
                      {secLabel[lang]}
                    </span>
                    <span
                      className={`text-[11px] font-medium shrink-0 ${
                        current.enabled
                          ? 'text-[#2563EB]'
                          : 'text-[#71717A] dark:text-[#A1A1AA]'
                      }`}
                    >
                      {current.enabled
                        ? lang === 'ar'
                          ? 'مخصّص'
                          : 'Custom'
                        : lang === 'ar'
                          ? 'افتراضي'
                          : 'Default'}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5 ms-auto shrink-0 text-[#71717A]" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5 ms-auto shrink-0 text-[#71717A]" />
                    )}
                  </button>

                  <label className="flex items-center gap-1.5 shrink-0 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={current.enabled}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        updateSectionColor({ enabled: checked });
                        if (checked) setExpandedSectionColor(secId);
                      }}
                      className="w-4 h-4 accent-[#2563EB]"
                      aria-label={
                        lang === 'ar'
                          ? `تفعيل ألوان مخصصة لقسم ${secLabel.ar}`
                          : `Enable custom colors for ${secLabel.en}`
                      }
                    />
                  </label>
                </div>

                {isExpanded && (
                  <div className="px-3.5 pb-3.5 pt-2 border-t border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <ColorPickerField
                        label={lang === 'ar' ? 'خلفية القسم' : 'Background'}
                        value={current.background}
                        onChange={(hex) => updateSectionColor({ background: hex, enabled: true })}
                      />
                      <ColorPickerField
                        label={lang === 'ar' ? 'لون النص' : 'Text Color'}
                        value={current.text}
                        onChange={(hex) => updateSectionColor({ text: hex, enabled: true })}
                      />
                      <ColorPickerField
                        label={lang === 'ar' ? 'لون الحدود' : 'Border Color'}
                        value={current.border}
                        onChange={(hex) => updateSectionColor({ border: hex, enabled: true })}
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <div
                        className="px-3 py-1.5 rounded-lg border text-[11px] font-semibold truncate"
                        style={{
                          backgroundColor: current.background,
                          color: current.text,
                          borderColor: current.border,
                        }}
                      >
                        {lang === 'ar' ? 'معاينة ألوان القسم' : 'Section color preview'}
                      </div>
                      <button
                        type="button"
                        onClick={resetSectionColor}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] text-[11px] font-semibold text-[#52525B] dark:text-[#D4D4D8] hover:text-[#0D0E11] dark:hover:text-white cursor-pointer shrink-0"
                      >
                        <RotateCcw className="w-3 h-3" aria-hidden="true" />
                        <span>
                          {lang === 'ar' ? 'استعادة الافتراضي' : 'Reset Default'}
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* GLOBAL THEME RESET */}
      <div className="flex justify-end pt-1">
        <button
          type="button"
          onClick={handleResetEntireTheme}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D4D4D8] dark:border-[#3F3F46] text-xs font-semibold text-[#52525B] dark:text-[#D4D4D8] hover:text-[#0D0E11] dark:hover:text-white cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            {lang === 'ar' ? 'استعادة كامل المظهر الافتراضي' : 'Reset Entire Theme'}
          </span>
        </button>
      </div>
    </div>
  );
}
