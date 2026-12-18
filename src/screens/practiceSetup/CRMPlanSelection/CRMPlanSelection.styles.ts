import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import theme from '../../../theme/theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },

  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },

  skipButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  skipText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 14,
    color: colors.primary,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },

  // Hero Section
  heroContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    minHeight: 120,
  },

  heroTextContainer: {
    flex: 1,
    paddingRight: 12,
  },

  title: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 24,
    color: colors.textBrandHigh,
    lineHeight: 30,
    marginBottom: 6,
  },

  subtitle: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },

  heroImageWrapper: {
    width: 120,
    height: 120,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },

  heroImage: {
    width: 110,
    height: 110,
    resizeMode: 'contain',
  },

  shieldBadge: {
    position: 'absolute',
    left: -4,
    top: 26,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },

  crownBadge: {
    position: 'absolute',
    left: 8,
    top: 4,
  },

  // Billing Toggle
  billingToggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.scheduleSlotBg,
    borderRadius: 24,
    padding: 4,
    alignSelf: 'flex-start',
    marginBottom: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },

  billingTab: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },

  billingTabActive: {
    backgroundColor: colors.primary,
  },

  billingTabText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 13,
    color: colors.textSecondary,
  },

  billingTabTextActive: {
    color: colors.white,
    fontFamily: theme.fonts.family.semiBold,
  },

  discountBadge: {
    backgroundColor: colors.discountBadgeBg,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    marginLeft: 6,
  },

  discountBadgeText: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 10,
    color: colors.discountBadgeText,
  },

  // Plan Cards
  plansList: {
    gap: 14,
    marginBottom: 20,
  },

  planCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1.2,
    borderColor: colors.unselectedCardBorder,
    padding: 16,
  },

  planCardSelected: {
    backgroundColor: colors.selectedCardBg,
    borderColor: colors.selectedCardBorder,
    borderWidth: 1.5,
  },

  planHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  planHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  planIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  planTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  planTitle: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 17,
    color: colors.textBrandHigh,
  },

  popularBadge: {
    backgroundColor: colors.planPopularBadgeBg,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },

  popularBadgeText: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 10,
    color: colors.planPopularBadgeText,
  },

  planSubtitle: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },

  planHeaderRight: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    gap: 10,
  },

  priceContainer: {
    alignItems: 'flex-end',
  },

  priceText: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 18,
    color: colors.textBrandHigh,
  },

  priceUnit: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11,
    color: colors.textMuted,
  },

  radioUnselected: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
    marginTop: 2,
  },

  radioSelected: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },

  featureDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 10,
  },

  featuresList: {
    gap: 7,
    marginTop: 4,
  },

  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  featureIcon: {
    marginRight: 8,
  },

  featureText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12.5,
    color: colors.textSecondary,
    flex: 1,
  },

  // Bottom Footer
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    alignItems: 'center',
  },

  continueButton: {
    backgroundColor: colors.primary,
    borderRadius: 24,
    height: 50,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  continueButtonText: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 16,
    color: colors.white,
  },

  trustBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 10,
  },

  trustBadgeText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11.5,
    color: colors.textMuted,
  },
});
