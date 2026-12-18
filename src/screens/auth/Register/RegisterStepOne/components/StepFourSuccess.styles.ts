import { StyleSheet } from 'react-native';
import { colors } from '../../../../../theme/colors';
import theme from '../../../../../theme/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 8,
    paddingBottom: 24,
  },

  badgeWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
    height: 130,
    position: 'relative',
  },

  confettiSvg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },

  badgeOuter: {
    width: 106,
    height: 106,
    borderRadius: 53,
    backgroundColor: '#D9F5EF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  badgeMiddle: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: '#A3E8DC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  badgeInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.medium,
  },

  titleSection: {
    alignItems: 'center',
    marginBottom: 8,
  },

  title: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 24,
    lineHeight: 30,
    color: colors.textBrandHigh,
    textAlign: 'center',
    letterSpacing: -0.4,
  },

  brandWelcome: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.primary,
    textAlign: 'center',
    marginTop: 6,
  },

  middleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 125,
    marginTop: 4,
    marginBottom: 6,
    position: 'relative',
  },

  descriptionText: {
    flex: 1,
    fontFamily: theme.fonts.family.regular,
    fontSize: 14,
    lineHeight: 21,
    color: colors.textSecondary,
    paddingRight: 8,
    zIndex: 2,
  },

  doctorContainer: {
    width: 135,
    height: 145,
    justifyContent: 'flex-end',
    alignItems: 'center',
    position: 'relative',
  },

  doctorBlob: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: '#E6F8F4',
    zIndex: 0,
  },

  doctorImage: {
    width: 128,
    height: 142,
    zIndex: 1,
  },

  checklistCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1.2,
    borderColor: colors.border,
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 12,
    marginTop: 8,
    ...theme.shadows.sm,
  },

  checklistItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  checkIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.mintSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  checklistText: {
    flex: 1,
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 14,
    color: colors.textBrandHigh,
  },

  buttonWrapper: {
    marginTop: 20,
  },
});

export default styles;
