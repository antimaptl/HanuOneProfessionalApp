import { colors } from './colors';
import { typography, fonts } from './typography';
import { spacing } from './spacing';
import { radius } from './radius';
import { shadows } from './shadows';
import { dimensions } from './dimensions';
import { gradients } from './gradients';
import { animation } from './animation';

export * from './colors';
export * from './typography';
export * from './spacing';
export * from './radius';
export * from './shadows';
export * from './dimensions';
export * from './gradients';
export * from './animation';

// ─────────────────────────────────────────────────────────────────
// LAYOUT & DIMENSIONS
// ─────────────────────────────────────────────────────────────────

export const layout = {
  windowWidth: dimensions.windowWidth,
  windowHeight: dimensions.windowHeight,
  isSmallScreen: dimensions.isSmallScreen,
  containerPadding: 16,
  screenPadding: 20,
  headerHeight: 56,
  bottomBarHeight: 64,
  maxContentWidth: 480,
  buttonHeight: 48,
  buttonHeightSmall: 36,
  buttonHeightLarge: 56,
} as const;

export type Layout = typeof layout;

// ─────────────────────────────────────────────────────────────────
// BORDER WIDTH
// ─────────────────────────────────────────────────────────────────

export const borderWidth = {
  none: 0,
  hairline: 1,
  thin: 1,
  regular: 1.5,
  medium: 2,
  thick: 3,
} as const;

export type BorderWidth = typeof borderWidth;

// ─────────────────────────────────────────────────────────────────
// ICONS & AVATARS
// ─────────────────────────────────────────────────────────────────

export const iconSize = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
  xxl: 40,
} as const;

export type IconSize = typeof iconSize;

export const avatarSize = {
  xs: 24,
  sm: 32,
  md: 40,
  lg: 48,
  xl: 56,
  xxl: 64,
  xxxl: 80,
} as const;

export type AvatarSize = typeof avatarSize;

// ─────────────────────────────────────────────────────────────────
// COMPONENT METRICS
// ─────────────────────────────────────────────────────────────────

export const components = {
  button: {
    height: {
      sm: 36,
      md: 48,
      lg: 54,
    },
    radius: radius.md,
    horizontalPadding: 16,
    borderWidth: 1,
  },
  input: {
    height: 48,
    radius: radius.md,
    borderWidth: 1,
  },
  card: {
    radius: radius.lg,
    padding: spacing[4],
  },
} as const;

export type Components = typeof components;

// ─────────────────────────────────────────────────────────────────
// STATUS & CLINICAL STATUS
// ─────────────────────────────────────────────────────────────────

export const status = {
  pending: {
    background: '#FEF3C7',
    text: '#D97706',
    border: '#FDE68A',
  },
  active: {
    background: '#D1FAE5',
    text: '#059669',
    border: '#A7F3D0',
  },
  completed: {
    background: '#DBEAFE',
    text: '#2563EB',
    border: '#BFDBFE',
  },
  cancelled: {
    background: '#FEE2E2',
    text: '#DC2626',
    border: '#FECACA',
  },
  scheduled: {
    background: '#F3E8FF',
    text: '#7C3AED',
    border: '#E9D5FF',
  },
} as const;

export type StatusTheme = typeof status;

export const clinicalStatus = {
  normal: {
    color: '#10B981',
    background: '#ECFDF5',
    label: 'Normal',
  },
  elevated: {
    color: '#F59E0B',
    background: '#FFFBEB',
    label: 'Elevated',
  },
  critical: {
    color: '#EF4444',
    background: '#FEF2F2',
    label: 'Critical',
  },
  stable: {
    color: '#3B82F6',
    background: '#EFF6FF',
    label: 'Stable',
  },
  recovering: {
    color: '#8B5CF6',
    background: '#F5F3FF',
    label: 'Recovering',
  },
} as const;

export type ClinicalStatusTheme = typeof clinicalStatus;

// ─────────────────────────────────────────────────────────────────
// Z-INDEX
// ─────────────────────────────────────────────────────────────────

export const zIndex = {
  hide: -1,
  base: 0,
  card: 1,
  header: 10,
  sticky: 20,
  drawer: 30,
  dropdown: 40,
  popover: 50,
  modal: 60,
  toast: 70,
  tooltip: 80,
} as const;

export type ZIndex = typeof zIndex;

// ─────────────────────────────────────────────────────────────────
// SCREEN-SPECIFIC TOKENS
// These are intentionally small and reusable.
// ─────────────────────────────────────────────────────────────────

export const screenTokens = {
  auth: {
    heroHeight: 280,
    horizontalPadding: 24,
    formGap: 16,
    titleSize: fonts.size.h2,
    subtitleSize: fonts.size.body,
  },

  onboarding: {
    illustrationSize: 240,
    indicatorSize: 8,
    indicatorActiveWidth: 24,
    contentBottomSpacing: 28,
  },

  dashboard: {
    statCardRadius: radius.lg,
    statCardPadding: spacing[4],
    gridGap: spacing[3],
    chartHeight: 180,
  },

  patient: {
    avatarSize: avatarSize.lg,
    tabHeight: 44,
    timelineLineWidth: 2,
    timelineDotSize: 10,
  },

  clinical: {
    noteMinHeight: 140,
    textareaRadius: radius.md,
    sectionGap: 20,
    actionBarHeight: 72,
  },

  admission: {
    timelineDotSize: 12,
    roundCardRadius: radius.lg,
    feeTextColor: colors.primary,
  },

  finance: {
    chartHeight: 190,
    amountPositive: colors.successDark,
    amountPending: colors.warningDark,
    amountNegative: colors.errorDark,
  },

  profile: {
    profileAvatar: avatarSize.xxl,
    coverHeight: 150,
    itemHeight: 56,
  },
} as const;

export type ScreenTokens = typeof screenTokens;

// ─────────────────────────────────────────────────────────────────
// ACCESSIBILITY / INTERACTION
// ─────────────────────────────────────────────────────────────────

export const accessibility = {
  minTouchTarget: 44,
  recommendedTouchTarget: 48,
  focusBorderWidth: 2,
  disabledOpacity: 0.5,
} as const;

export type Accessibility = typeof accessibility;

// ─────────────────────────────────────────────────────────────────
// THEME OBJECT
// Import this single object when a component needs the complete theme.
// ─────────────────────────────────────────────────────────────────

export const theme = {
  colors,
  fonts,
  spacing,
  layout,
  radius,
  borderWidth,
  shadows,
  iconSize,
  avatarSize,
  components,
  status,
  clinicalStatus,
  animation,
  zIndex,
  screenTokens,
  accessibility,
} as const;

export type Theme = typeof theme;

export default theme;
