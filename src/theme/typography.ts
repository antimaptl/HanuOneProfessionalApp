export const typography = {
  fontFamilies: {
    regular: 'System',
    medium: 'System',
    semiBold: 'System',
    bold: 'System',
  },
  fontSizes: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 20,
    xxl: 24,
    heading: 30,
  },
  lineHeights: {
    xs: 14,
    sm: 18,
    md: 22,
    lg: 24,
    xl: 28,
    xxl: 32,
    heading: 38,
  },
} as const;

export const fonts = {
  family: {
    regular: 'System',
    medium: 'System',
    semiBold: 'System',
    bold: 'System',
  },
  size: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 20,
    xxl: 24,
    h1: 30,
    h2: 24,
    h3: 20,
    h4: 18,
    body: 15,
    bodyLarge: 16,
    bodySmall: 13,
    caption: 11,
  },
  weight: {
    regular: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
  },
  lineHeight: {
    xs: 14,
    sm: 18,
    md: 22,
    lg: 24,
    xl: 28,
    xxl: 32,
    h1: 38,
    h2: 32,
    h3: 28,
    body: 22,
    bodyLarge: 24,
    bodySmall: 18,
    caption: 14,
  },
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
  },
} as const;

export type Typography = typeof typography;
export type Fonts = typeof fonts;
