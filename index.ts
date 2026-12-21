export const colors = {
  primary: '#0B7A4B',
  primaryDark: '#08603A',
  primaryLight: '#E6F4EE',
  accent: '#F5A524',
  danger: '#D64545',
  success: '#2E9E5B',
  warning: '#E8930C',
  info: '#2A7FBF',
  bg: '#F6F7F9',
  surface: '#FFFFFF',
  text: '#1A1D21',
  textSecondary: '#5B6470',
  textLight: '#9AA3AE',
  border: '#E4E7EB',
  wallet: '#0E5FA8',
};

export const spacing = (n: number) => n * 8;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export const typeScale = {
  h1: { fontSize: 28, fontWeight: '700' as const, lineHeight: 34 },
  h2: { fontSize: 22, fontWeight: '700' as const, lineHeight: 28 },
  h3: { fontSize: 17, fontWeight: '600' as const, lineHeight: 22 },
  body: { fontSize: 15, fontWeight: '400' as const, lineHeight: 22 },
  small: { fontSize: 13, fontWeight: '400' as const, lineHeight: 18 },
  tiny: { fontSize: 11, fontWeight: '500' as const, lineHeight: 15 },
};

export const formatINR = (n: number | string | null | undefined) => {
  const num = typeof n === 'string' ? parseFloat(n) : (n ?? 0);
  return '\u20B9' + num.toLocaleString('en-IN', { maximumFractionDigits: 2 });
};
