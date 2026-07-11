export const colors = {
  bg: '#1A1A17',
  bgRaised: '#232320', // one step lighter, for cards/banners
  textPrimary: '#F4EDE4',
  textSecondary: '#8F8A80',
  accent: '#E8A87C', // active node, streak flame, CTAs, unit banners — ONLY
  success: '#6FC7B8', // completed nodes, correct feedback
  error: '#D8785A', // muted coral-red for incorrect feedback — distinct from accent, desaturated so it doesn't compete
  locked: 'rgba(232,168,124,0.35)', // accent at low opacity for locked states
  border: 'rgba(244,237,228,0.12)',
  accentTint: 'rgba(232,168,124,0.1)', // accent at low opacity, for selected-state fills
  successTint: 'rgba(111,199,184,0.12)', // success at low opacity, for correct-state fills
  errorTint: 'rgba(216,120,90,0.12)', // error at low opacity, for incorrect-state fills
} as const;

export const typography = {
  display: 'Sora_700Bold', // headers, streak numbers, celebration text
  displayMedium: 'Sora_600SemiBold',
  body: 'Inter_400Regular', // lesson/question text, default UI
  bodyMedium: 'Inter_500Medium',
  bodySemiBold: 'Inter_600SemiBold',
  mono: 'JetBrainsMono_400Regular', // code blocks, fill-in-the-blank
  monoMedium: 'JetBrainsMono_500Medium',
  sizes: { xs: 12, sm: 14, base: 16, lg: 18, xl: 24, xxl: 32 },
} as const;

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;

export const radius = { sm: 6, md: 8, lg: 12, pill: 999 } as const;

export const theme = { colors, typography, spacing, radius } as const;

export type Theme = typeof theme;
