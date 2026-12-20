import {
  ArrowDown,
  ArrowDownLeft,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  Box,
  Briefcase,
  Brush,
  Camera,
  Clapperboard,
  Compass,
  ExternalLink,
  Film,
  Globe,
  Image,
  Layers,
  Link2,
  Mail,
  Megaphone,
  MessageCircle,
  Monitor,
  Package,
  Palette,
  PenTool,
  Phone,
  Send,
  Share2,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Star,
  Video,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { IconChoice, IconsConfig, MediaAssetRecord } from '../types';
import { resolveMediaSrc } from '../utils/mediaStore';

export const LUCIDE_ICON_REGISTRY: Record<string, LucideIcon> = {
  Palette,
  Package,
  Megaphone,
  Share2,
  Clapperboard,
  Globe,
  PenTool,
  Brush,
  Layers,
  Box,
  Camera,
  Video,
  Film,
  Monitor,
  Smartphone,
  ShoppingBag,
  Image,
  Compass,
  Briefcase,
  Sparkles,
  Star,
  Zap,
  Send,
  Mail,
  MessageCircle,
  Phone,
  Link2,
  ExternalLink,
  ArrowDown,
  ArrowDownLeft,
  ArrowDownRight,
  ArrowUpLeft,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
};

export const LUCIDE_ICON_NAMES = Object.keys(LUCIDE_ICON_REGISTRY);

export function resolveIconColor(config: IconsConfig): string | undefined {
  if (config.colorMode === 'primary') return 'var(--mk-primary)';
  if (config.colorMode === 'secondary') return 'var(--mk-secondary)';
  if (config.colorMode === 'custom' && config.customColor) return config.customColor;
  return undefined;
}

interface DynamicIconProps {
  choice?: IconChoice;
  fallbackName?: string;
  mediaMap: Record<string, MediaAssetRecord>;
  size?: number;
  color?: string;
  className?: string;
}

export function DynamicIcon({
  choice,
  fallbackName = 'Palette',
  mediaMap,
  size = 18,
  color,
  className = '',
}: DynamicIconProps) {
  if (choice?.name === 'None' && !choice.customMediaId && !choice.customUrl) {
    return null;
  }

  const customSrc = resolveMediaSrc(
    mediaMap,
    choice?.customMediaId,
    choice?.customUrl,
  );

  if (customSrc) {
    return (
      <img
        src={customSrc}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        style={{ width: size, height: size }}
        className={`object-contain shrink-0 ${className}`}
      />
    );
  }

  const iconName = choice?.name || fallbackName;
  const Icon = LUCIDE_ICON_REGISTRY[iconName] ?? LUCIDE_ICON_REGISTRY[fallbackName] ?? Palette;

  return (
    <Icon
      aria-hidden="true"
      size={size}
      style={color ? { color } : undefined}
      className={`shrink-0 ${className}`}
    />
  );
}
