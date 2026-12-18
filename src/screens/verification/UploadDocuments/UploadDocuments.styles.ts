import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import theme from '../../../theme/theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.white,
  },

  header: {
    paddingHorizontal: theme.spacing[5],
    paddingTop: theme.spacing[2],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -theme.spacing[2],
  },

  scrollContent: {
    paddingHorizontal: theme.spacing[5],
    paddingTop: theme.spacing[3],
    paddingBottom: theme.spacing[8],
  },

  titleSection: {
    marginBottom: 20,
  },

  title: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 24,
    lineHeight: 30,
    color: colors.textBrandHigh,
    letterSpacing: -0.4,
  },

  subtitle: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
    marginTop: 4,
  },

  cardsList: {
    gap: 14,
  },

  docCard: {
    backgroundColor: colors.white,
    borderRadius: 14,
    borderWidth: 1.2,
    borderColor: colors.border,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    ...theme.shadows.xs,
  },

  docIconBox: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: colors.chipBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  docTextWrapper: {
    flex: 1,
    paddingRight: 8,
  },

  docTitle: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 13.5,
    lineHeight: 18,
    color: colors.textBrandHigh,
  },

  required: {
    color: colors.error,
  },

  docFormat: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11.5,
    color: colors.textMuted,
    marginTop: 3,
  },

  uploadButton: {
    backgroundColor: colors.chipBg,
    borderRadius: theme.radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: colors.chipBorder,
  },

  uploadButtonText: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 12.5,
    color: colors.primary,
  },

  uploadedBadge: {
    backgroundColor: colors.successLight,
    borderRadius: theme.radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  uploadedText: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 11.5,
    color: colors.successDark,
  },

  bottomContainer: {
    paddingHorizontal: theme.spacing[5],
    paddingBottom: theme.spacing[6],
    paddingTop: theme.spacing[2],
  },

  continueButton: {
    height: 52,
    borderRadius: theme.radius.pill,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.brand,
  },

  continueButtonText: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 15,
    color: colors.white,
  },

  buttonIcon: {
    marginLeft: 8,
  },
});

export default styles;
