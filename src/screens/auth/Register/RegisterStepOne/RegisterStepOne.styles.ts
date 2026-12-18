import { StyleSheet } from 'react-native';
import { colors } from '../../../../theme/colors';
import theme from '../../../../theme/theme';

export const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.white,
  },

  header: {
    height: 56,
    paddingHorizontal: theme.spacing[5],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
  },

  steps: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },

  stepPill: {
    height: 4,
    borderRadius: 2,
    marginHorizontal: 2,
  },

  stepPillActive: {
    width: 28,
    backgroundColor: colors.primary,
  },

  stepPillInactive: {
    width: 16,
    backgroundColor: colors.border,
  },

  content: {
    paddingHorizontal: theme.spacing[5],
    paddingTop: theme.spacing[2],
    paddingBottom: theme.spacing[8],
    flexGrow: 1,
    backgroundColor: colors.white,
  },

  title: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 26,
    lineHeight: 32,
    color: colors.textBrandHigh,
    letterSpacing: -0.4,
  },

  sub: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
    marginTop: 6,
  },

  field: {
    marginTop: 18,
  },

  label: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 13,
    color: colors.textBrandHigh,
    marginBottom: 8,
  },

  required: {
    color: colors.error,
  },

  inputWrap: {
    height: 50,
    borderWidth: 1.2,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },

  input: {
    flex: 1,
    height: '100%',
    padding: 0,
    color: colors.textBrandHigh,
    fontFamily: theme.fonts.family.regular,
    fontSize: 14,
  },

  mobile: {
    height: 50,
    borderWidth: 1.2,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
  },

  country: {
    paddingHorizontal: 14,
    borderRightWidth: 1,
    borderRightColor: colors.border,
    color: colors.textBrandHigh,
    fontFamily: theme.fonts.family.medium,
    fontSize: 14,
  },

  mobileInput: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 14,
    color: colors.textBrandHigh,
    fontFamily: theme.fonts.family.regular,
    fontSize: 14,
  },

  inputWrapError: {
    borderColor: colors.error,
    borderWidth: 1.5,
  },

  mobileError: {
    borderColor: colors.error,
    borderWidth: 1.5,
  },

  errorText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12,
    color: colors.error,
    marginTop: 4,
    marginLeft: 2,
  },

  button: {
    height: 52,
    borderRadius: theme.radius.pill,
    marginTop: 28,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.brand,
  },

  buttonDisabled: {
    backgroundColor: colors.textMuted,
    elevation: 0,
    shadowOpacity: 0,
  },

  buttonText: {
    color: colors.white,
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 15,
  },

  buttonIcon: {
    marginLeft: 8,
  },

  rules: {
    marginTop: 12,
    gap: 8,
  },

  rule: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  ruleText: {
    marginLeft: 8,
    color: colors.textSecondary,
    fontFamily: theme.fonts.family.regular,
    fontSize: 12,
  },

  ruleTextOk: {
    color: colors.successDark,
  },

  phone: {
    marginTop: 6,
    color: colors.textBrandHigh,
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 15,
  },

  otpRow: {
    marginTop: 28,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  otpBox: {
    width: 48,
    height: 54,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  otpFilled: {
    borderColor: colors.primary,
    backgroundColor: colors.mintSoft,
  },

  otpActive: {
    borderColor: colors.primary,
    borderWidth: 2,
  },

  otpText: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 20,
    color: colors.textBrandHigh,
  },

  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },

  resend: {
    marginTop: 22,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },

  subSmall: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 13,
    color: colors.textSecondary,
  },

  resendText: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 13,
    color: colors.primary,
  },

  muted: {
    color: colors.textSecondary,
  },

  success: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 40,
  },

  successCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.mintSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },

  successInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  successTitle: {
    marginTop: 28,
    textAlign: 'center',
    fontFamily: theme.fonts.family.bold,
    fontSize: 25,
    lineHeight: 32,
    color: colors.textBrandHigh,
  },

  successSub: {
    marginTop: 12,
    maxWidth: 300,
    textAlign: 'center',
    fontFamily: theme.fonts.family.regular,
    fontSize: 14,
    lineHeight: 22,
    color: colors.textSecondary,
  },

  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },

  footerText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 14,
    color: colors.textSecondary,
  },

  loginLink: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 14,
    color: colors.primary,
    textDecorationLine: 'underline',
  },
});

export default styles;
