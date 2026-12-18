import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import theme from '../../../theme/theme';

export const styles = StyleSheet.create({
  // Horizontal Scroll / Grid Card
  gridCard: {
    width: 156,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    minHeight: 84,
    justifyContent: 'space-between',
    ...theme.shadows.xs,
  },

  gridCardDarkOpd: {
    backgroundColor: colors.cardOpdBg,
  },

  gridCardMint: {
    backgroundColor: colors.cardMintBg,
  },

  gridCardBlue: {
    backgroundColor: colors.actionBlueBg,
  },

  gridCardSalmon: {
    backgroundColor: colors.actionPinkBg,
  },

  gridCardPurple: {
    backgroundColor: colors.actionPurpleBg,
  },

  gridCardGold: {
    backgroundColor: colors.cardGoldLightBg,
  },

  gridCardCyan: {
    backgroundColor: colors.cardCyanBg,
  },

  gridCardEmerald: {
    backgroundColor: colors.cardEmeraldBg,
  },

  gridTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  gridValue: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 22,
    color: colors.textBrandHigh,
    lineHeight: 26,
  },

  gridBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },

  gridLabel: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 12,
    flex: 1,
    marginRight: 4,
  },

  // Row Variant (3-item secondary row)
  rowCard: {
    flex: 1,
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 10,
    minHeight: 74,
    justifyContent: 'space-between',
  },

  rowTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  rowIconWrapper: {
    width: 24,
    height: 24,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },

  rowValue: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 17,
    color: colors.textBrandHigh,
    lineHeight: 20,
  },

  rowLabel: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 11.5,
    marginTop: 4,
  },
});

export default styles;
