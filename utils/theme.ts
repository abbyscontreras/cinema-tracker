export const colors = {
  background: '#0D0D0D',
  surface: '#1A1A1A',
  surfaceRaised: '#242424',
  border: '#2E2E2E',
  primary: '#E50914',
  primaryLight: '#FF1F2E',
  text: '#FFFFFF',
  textSecondary: '#A0A0A0',
  textMuted: '#606060',
  success: '#22C55E',
  warning: '#F59E0B',
  error: '#EF4444',
  watchedGreen: '#22C55E',
  unwatchedGray: '#404040',
  starYellow: '#FBBF24',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 6,
  md: 10,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const typography = {
  h1: { fontSize: 28, fontWeight: '700' as const, letterSpacing: -0.5 },
  h2: { fontSize: 22, fontWeight: '700' as const, letterSpacing: -0.3 },
  h3: { fontSize: 18, fontWeight: '600' as const },
  body: { fontSize: 15, fontWeight: '400' as const },
  bodySmall: { fontSize: 13, fontWeight: '400' as const },
  caption: { fontSize: 11, fontWeight: '400' as const, letterSpacing: 0.5 },
  label: { fontSize: 12, fontWeight: '600' as const, letterSpacing: 0.8 },
};
