/**
 * Trailbot design tokens - the single source of truth for color, spacing,
 * typography, radius, shadow and motion. Components import from here; screens
 * import components.
 *
 * Colors are explicit light/dark pairs (the brand needs values the platform
 * semantic colors do not provide). Read them with `useTheme()`.
 */

import { Platform, type TextStyle } from 'react-native';

export const Colors = {
  light: {
    background: '#F6F4EF',
    surface: '#FFFFFF',
    surfaceMuted: '#EEEBE3',
    text: '#14201C',
    textSecondary: '#5C6B65',
    textTertiary: '#8A958F',
    border: 'rgba(20, 32, 28, 0.08)',
    primary: '#0F766E',
    primaryContrast: '#FFFFFF',
    primarySoft: '#D7EEEA',
    accent: '#F26B4B',
    success: '#15803D',
    danger: '#DC2626',
    dangerSoft: '#FDE7E4',
  },
  dark: {
    background: '#0C1310',
    surface: '#16201C',
    surfaceMuted: '#202C27',
    text: '#F2F5F3',
    textSecondary: '#A3B0AA',
    textTertiary: '#74817B',
    border: 'rgba(255, 255, 255, 0.09)',
    primary: '#2DD4BF',
    primaryContrast: '#05221E',
    primarySoft: '#143A35',
    accent: '#FF8A6B',
    success: '#4ADE80',
    danger: '#F87171',
    dangerSoft: '#3A1D1B',
  },
} as const;

export type ThemeColors = { [K in keyof typeof Colors.light]: string };

/** Trip cover gradients. Static: they are identical in light and dark mode. */
export const Covers = {
  ocean: { from: '#0F766E', to: '#0EA5E9' },
  sunset: { from: '#F26B4B', to: '#E11D74' },
  forest: { from: '#166534', to: '#84CC16' },
  dusk: { from: '#4338CA', to: '#C026D3' },
  desert: { from: '#C2410C', to: '#FBBF24' },
  slate: { from: '#1E293B', to: '#64748B' },
} as const;

export type CoverKey = keyof typeof Covers;
export const COVER_KEYS = Object.keys(Covers) as CoverKey[];

export function coverGradient(key: CoverKey) {
  const { from, to } = Covers[key];
  return `linear-gradient(135deg, ${from} 0%, ${to} 100%)`;
}

/** Text on top of a cover gradient is always white, in both modes. */
export const onCover = '#FFFFFF';
export const onCoverMuted = 'rgba(255, 255, 255, 0.82)';

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'system-ui, sans-serif',
    serif: 'Georgia, serif',
    rounded: 'system-ui, sans-serif',
    mono: 'ui-monospace, monospace',
  },
})!;

/** 4-point grid. */
export const Spacing = {
  xs: 4,
  sm: 8,
  smd: 12,
  md: 16,
  mdl: 20,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

/** Horizontal padding shared by every screen. */
export const ScreenPadding = Spacing.mdl;

/** Translucent whites used on top of cover gradients. */
export const CoverOverlay = {
  glow: 'rgba(255, 255, 255, 0.14)',
  chip: 'rgba(255, 255, 255, 0.22)',
  track: 'rgba(255, 255, 255, 0.28)',
} as const;

export const Radius = {
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
  full: 9999,
} as const;

export const Shadows = {
  card: '0 1px 2px rgba(16, 32, 28, 0.06), 0 4px 16px rgba(16, 32, 28, 0.06)',
  raised: '0 8px 24px rgba(16, 32, 28, 0.16)',
  hero: '0 12px 32px rgba(15, 118, 110, 0.28)',
} as const;

export const Motion = {
  fast: 150,
  base: 250,
  slow: 400,
} as const;

/** Named text styles. Color is applied by `ThemedText`, not here. */
export const Type = {
  display: { fontFamily: Fonts.rounded, fontSize: 34, lineHeight: 40, fontWeight: '800', letterSpacing: -0.6 },
  title: { fontFamily: Fonts.rounded, fontSize: 24, lineHeight: 30, fontWeight: '700', letterSpacing: -0.3 },
  heading: { fontFamily: Fonts.rounded, fontSize: 19, lineHeight: 24, fontWeight: '700', letterSpacing: -0.2 },
  body: { fontFamily: Fonts.sans, fontSize: 16, lineHeight: 22, fontWeight: '400' },
  bodyStrong: { fontFamily: Fonts.sans, fontSize: 16, lineHeight: 22, fontWeight: '600' },
  subhead: { fontFamily: Fonts.sans, fontSize: 14, lineHeight: 20, fontWeight: '500' },
  caption: { fontFamily: Fonts.sans, fontSize: 12, lineHeight: 16, fontWeight: '600', letterSpacing: 0.6 },
} as const satisfies Record<string, TextStyle>;

export type TypeVariant = keyof typeof Type;

export const MaxContentWidth = 720;
