import { Platform, StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import theme from '../../../theme/theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  // Filter Chips Row
  chipsRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    marginBottom: 14,
  },

  chip: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },

  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  chipText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12.5,
    color: colors.textSecondary,
  },

  chipTextActive: {
    color: colors.white,
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },

  // Pending Amount Card
  pendingCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 6,
      },
      android: {
        elevation: 2,
      },
    }),
  },

  pendingCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  pendingIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.cardGoldBg,
    alignItems: 'center',
    justifyContent: 'center',
  },

  pendingLabel: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12.5,
    color: colors.textSecondary,
    marginBottom: 2,
  },

  pendingAmount: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 22,
    color: colors.black,
    letterSpacing: -0.3,
  },

  pendingCountText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 1,
  },

  exportBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.mintTint,
  },

  exportBtnText: {
    fontFamily: theme.fonts.family.semiBold,
    fontWeight: '600',
    fontSize: 12,
    color: colors.primary,
  },

  // Pending Transactions List
  pendingList: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    overflow: 'hidden',
    marginBottom: 20,
  },

  pendingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    gap: 12,
  },

  itemIconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  itemInfoCol: {
    flex: 1,
  },

  itemTitle: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 14,
    color: colors.black,
    marginBottom: 2,
  },

  itemSub: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11.5,
    color: colors.textSecondary,
  },

  itemRightCol: {
    alignItems: 'flex-end',
    gap: 4,
  },

  itemAmount: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 14.5,
    color: colors.black,
  },

  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 10,
  },

  badgePending: {
    backgroundColor: colors.tagWaitingBg,
  },

  badgePendingText: {
    fontFamily: theme.fonts.family.semiBold,
    fontWeight: '600',
    fontSize: 10.5,
    color: colors.tagWaitingText,
  },

  badgePaid: {
    backgroundColor: colors.tagConfirmedBg,
  },

  badgePaidText: {
    fontFamily: theme.fonts.family.semiBold,
    fontWeight: '600',
    fontSize: 10.5,
    color: colors.tagConfirmedText,
  },

  // Payout History Section
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  sectionTitle: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 16,
    color: colors.black,
  },

  dropdownBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },

  dropdownText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12,
    color: colors.textSecondary,
  },

  historyList: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    overflow: 'hidden',
  },

  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    gap: 12,
  },

  bankIconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: colors.cardMintBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
