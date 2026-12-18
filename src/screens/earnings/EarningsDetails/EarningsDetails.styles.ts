import { Platform, StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import theme from '../../../theme/theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  filterBtn: {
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

  filterBtnText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12,
    color: colors.black,
  },

  // Category Chips
  chipsScrollView: {
    maxHeight: 44,
    marginBottom: 14,
  },

  chipsContent: {
    paddingHorizontal: 16,
    gap: 8,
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

  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },

  // Summary Card
  summaryCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    padding: 16,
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

  summaryHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  summaryHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  summaryIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.cardGoldBg,
    alignItems: 'center',
    justifyContent: 'center',
  },

  summaryCategoryTitle: {
    fontFamily: theme.fonts.family.semiBold,
    fontWeight: '600',
    fontSize: 15,
    color: colors.black,
  },

  thisMonthBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    backgroundColor: colors.tagPatientBadgeBg,
  },

  thisMonthBadgeText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 11,
    color: colors.primary,
  },

  summaryTotalAmount: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 24,
    color: colors.black,
    letterSpacing: -0.3,
    marginBottom: 16,
  },

  // 4 metrics sub-row
  statsRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    paddingTop: 12,
  },

  statCol: {
    flex: 1,
    alignItems: 'center',
    borderRightWidth: 1,
    borderRightColor: colors.borderLight,
    paddingHorizontal: 2,
  },

  statColLast: {
    borderRightWidth: 0,
  },

  statLabel: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 10.5,
    color: colors.textMuted,
    marginBottom: 2,
    textAlign: 'center',
  },

  statValue: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 13,
    color: colors.black,
  },

  statValuePending: {
    color: colors.tagWaitingText,
  },

  statValueSettled: {
    color: colors.tagConfirmedText,
  },

  // Transactions Section Header
  sectionHeader: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 15,
    color: colors.black,
    marginBottom: 12,
  },

  // Transaction Patient Card
  txnCard: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#EEF2F6',
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.03,
        shadowRadius: 4,
      },
      android: {
        elevation: 1,
      },
    }),
  },

  patientAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
  },

  patientInfo: {
    flex: 1,
  },

  patientName: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 14.5,
    color: colors.black,
    marginBottom: 2,
  },

  txnMeta: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11,
    color: colors.textMuted,
    marginBottom: 2,
  },

  txnType: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 11.5,
    color: colors.textSecondary,
  },

  txnRightCol: {
    alignItems: 'flex-end',
    gap: 6,
  },

  txnAmount: {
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

  badgeSettled: {
    backgroundColor: colors.tagConfirmedBg,
  },

  badgeSettledText: {
    fontFamily: theme.fonts.family.semiBold,
    fontWeight: '600',
    fontSize: 10.5,
    color: colors.tagConfirmedText,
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
});
