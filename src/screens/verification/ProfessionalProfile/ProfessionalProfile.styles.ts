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

  avatarContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12,
  },

  avatarWrapper: {
    position: 'relative',
    width: 96,
    height: 96,
  },

  avatarImage: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 2.5,
    borderColor: colors.border,
  },

  cameraBadge: {
    position: 'absolute',
    right: 0,
    bottom: 2,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  fieldGroup: {
    marginTop: 18,
  },

  fieldLabel: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 13,
    color: colors.textBrandHigh,
    marginBottom: 8,
  },

  textInputWrapper: {
    borderWidth: 1.2,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.white,
    paddingHorizontal: 12,
    height: 48,
    justifyContent: 'center',
  },

  textInput: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 14,
    color: colors.textBrandHigh,
    padding: 0,
  },

  dropdownWrapper: {
    borderWidth: 1.2,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.white,
    paddingHorizontal: 12,
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  dropdownText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 14,
    color: colors.textBrandHigh,
  },

  bioWrapper: {
    borderWidth: 1.2,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.white,
    padding: 12,
    minHeight: 100,
  },

  bioInput: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textBrandHigh,
    textAlignVertical: 'top',
    padding: 0,
    minHeight: 70,
  },

  charCount: {
    alignSelf: 'flex-end',
    fontFamily: theme.fonts.family.regular,
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 4,
  },

  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
  },

  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.chipBg,
    borderWidth: 1,
    borderColor: colors.chipBorder,
    borderRadius: theme.radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 7,
    gap: 6,
  },

  chipText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 13,
    color: colors.primary,
  },

  addChipButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderWidth: 1.2,
    borderStyle: 'dashed',
    borderColor: colors.primary,
    borderRadius: theme.radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 7,
    gap: 4,
  },

  addChipText: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 13,
    color: colors.primary,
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
