import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import theme from '../../../theme/theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...theme.shadows.xs,
  },

  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  walletIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.cardGoldBg,
    alignItems: 'center',
    justifyContent: 'center',
  },

  amountContainer: {
    gap: 2,
  },

  title: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12,
    color: colors.textSecondary,
  },

  amount: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 20,
    color: colors.textBrandHigh,
  },

  middleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  trendBadge: {
    backgroundColor: colors.tagConfirmedBg,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 10,
    gap: 2,
  },

  trendText: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 11,
    color: colors.tagConfirmedText,
  },

  chartContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
    height: 28,
  },

  bar: {
    width: 5,
    borderRadius: 3,
  },

  bar1: {
    height: 12,
    backgroundColor: colors.chartBar1,
  },

  bar2: {
    height: 20,
    backgroundColor: colors.chartBar2,
  },

  bar3: {
    height: 28,
    backgroundColor: colors.chartBar3,
  },

  viewDetailsBtn: {
    backgroundColor: colors.viewDetailsBtnBg,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  viewDetailsText: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 11.5,
    color: colors.primary,
  },
});

export default styles;
