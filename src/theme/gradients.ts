export const gradients = {
  primary: ['#005953', '#00A884'] as const,
  secondary: ['#0D9488', '#2DD4BF'] as const,
  pineTeal: ['#005953', '#003E39'] as const,
  softBrand: ['#E6F7F5', '#F0FDFA', '#FFFFFF'] as const,
  accent: ['#00A884', '#14B8A6'] as const,
  card: ['#FFFFFF', '#F0FDFA'] as const,
  danger: ['#DC2626', '#EF4444'] as const,
} as const;

export type Gradients = typeof gradients;
