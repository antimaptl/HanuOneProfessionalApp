import { Platform, StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import theme from '../../../theme/theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  editBtnText: {
    fontFamily: theme.fonts.family.semiBold,
    fontWeight: '600',
    fontSize: 14,
    color: colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },

  // Hero Profile Card
  heroCard: {
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    marginBottom: 16,
  },

  avatarBox: {
    position: 'relative',
    marginBottom: 12,
  },

  avatarImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: colors.border,
  },

  cameraBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },

  doctorName: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 18,
    color: colors.black,
  },

  verifiedTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.tagConfirmedBg,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    gap: 3,
  },

  verifiedTagText: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 10,
    color: colors.tagConfirmedText,
  },

  specializationText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 13.5,
    color: colors.textSecondary,
    marginBottom: 4,
  },

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  ratingText: {
    fontFamily: theme.fonts.family.semiBold,
    fontWeight: '600',
    fontSize: 12.5,
    color: colors.warningDark,
  },

  reviewsText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 12,
    color: colors.textMuted,
  },

  // 3 Highlights Row
  highlightsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },

  highlightBox: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.borderLight,
    padding: 10,
    alignItems: 'center',
    gap: 4,
  },

  highlightLabel: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 10.5,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 14,
  },

  // Menu List Group
  menuGroup: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    overflow: 'hidden',
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.03,
        shadowRadius: 4,
      },
      android: {
        elevation: 1,
      },
    }),
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    gap: 12,
  },

  menuItemLast: {
    borderBottomWidth: 0,
  },

  menuIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.mintTint,
    alignItems: 'center',
    justifyContent: 'center',
  },

  menuTextCol: {
    flex: 1,
  },

  menuTitle: {
    fontFamily: theme.fonts.family.semiBold,
    fontWeight: '600',
    fontSize: 13.5,
    color: colors.black,
  },

  menuSubtitle: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },

  activeBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 8,
    backgroundColor: colors.tagConfirmedBg,
    marginRight: 6,
  },

  activeBadgeText: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 10,
    color: colors.tagConfirmedText,
  },

  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.errorLight,
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 14,
    paddingVertical: 14,
    marginTop: 20,
    marginBottom: 16,
    gap: 8,
  },

  logoutText: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 15,
    color: colors.error,
  },
});

