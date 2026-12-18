import { Platform, StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import theme from '../../../theme/theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 24,
  },

  // Time Range Filter Chips
  chipsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },

  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },

  filterChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  filterChipText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12.5,
    color: colors.textSecondary,
  },

  filterChipTextActive: {
    color: colors.white,
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
  },

  // Total Earnings Card
  totalCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
    }),
  },

  totalLabel: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 4,
  },

  totalAmountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  totalAmountText: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 26,
    color: colors.black,
    letterSpacing: -0.5,
  },

  growthBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    backgroundColor: colors.tagConfirmedBg,
    gap: 2,
  },

  growthText: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 11,
    color: colors.tagConfirmedText,
  },

  miniChartWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 48,
    gap: 4,
  },

  miniBar: {
    width: 6,
    borderRadius: 3,
    backgroundColor: colors.primaryLight,
  },

  // 2x2 Grid Category Cards
  gridRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },

  categoryCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.borderLight,
    padding: 14,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 4,
      },
      android: {
        elevation: 1,
      },
    }),
  },

  categoryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },

  categoryIconBox: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  categoryTitle: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12.5,
    color: colors.textSecondary,
    flex: 1,
  },

  categoryBottom: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },

  categoryAmount: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 17,
    color: colors.black,
  },

  categoryCount: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 12,
    color: colors.textMuted,
  },

  // Section Headers
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    marginBottom: 12,
  },

  sectionTitle: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 16,
    color: colors.black,
  },

  viewAllText: {
    fontFamily: theme.fonts.family.semiBold,
    fontWeight: '600',
    fontSize: 13,
    color: colors.primary,
  },

  slideHintBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.mintSoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },

  slideHintText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11,
    color: colors.primary,
  },

  // Trend Chart Card
  trendCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    paddingTop: 16,
    paddingBottom: 12,
    paddingHorizontal: 12,
    marginBottom: 16,
  },

  chartAreaWrapper: {
    flexDirection: 'row',
    height: 160,
    alignItems: 'flex-start',
    position: 'relative',
  },

  yAxisLabels: {
    justifyContent: 'space-between',
    height: 124,
    paddingRight: 6,
    width: 32,
    marginTop: 8,
  },

  axisLabelText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 10,
    color: colors.textMuted,
    textAlign: 'right',
  },

  slideableChartContainer: {
    flex: 1,
    height: 160,
    position: 'relative',
  },

  gridLinesContainer: {
    position: 'absolute',
    top: 8,
    left: 0,
    right: 0,
    height: 124,
    justifyContent: 'space-between',
  },

  gridLine: {
    height: 1,
    backgroundColor: colors.borderLight,
    width: '100%',
    opacity: 0.8,
  },

  gridLineBase: {
    backgroundColor: colors.border,
  },

  scrollableBarsContent: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 10,
    paddingTop: 42,
    minWidth: '100%',
  },

  barColumn: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: 38,
    marginHorizontal: 1,
    position: 'relative',
  },

  chartBar: {
    width: 14,
    borderRadius: 5,
    backgroundColor: '#80DDD1',
  },

  chartBarActive: {
    backgroundColor: colors.primary,
  },

  barDateText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 9.5,
    color: colors.textMuted,
    marginTop: 6,
    textAlign: 'center',
    height: 14,
  },

  barDateTextActive: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    color: colors.primary,
  },

  tooltipBubble: {
    position: 'absolute',
    top: -42,
    minWidth: 70,
    backgroundColor: '#0F172A',
    borderRadius: 7,
    paddingVertical: 3,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 30,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },

  tooltipArrow: {
    position: 'absolute',
    bottom: -3,
    width: 6,
    height: 6,
    backgroundColor: '#0F172A',
    transform: [{ rotate: '45deg' }],
  },

  tooltipAmount: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 10,
    color: colors.white,
  },

  tooltipDate: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 8,
    color: '#94A3B8',
    marginTop: 1,
  },

  // Recent Earnings List Items
  recentList: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    overflow: 'hidden',
    marginBottom: 16,
  },

  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    gap: 12,
  },

  recentIconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  recentInfoCol: {
    flex: 1,
  },

  recentTitle: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 14,
    color: colors.black,
    marginBottom: 2,
  },

  recentSub: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11.5,
    color: colors.textSecondary,
  },

  recentRightCol: {
    alignItems: 'flex-end',
    gap: 4,
  },

  recentAmount: {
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
