import { StyleSheet } from 'react-native';
import theme from '../../../theme/theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  container: {
    flex: 1,
    paddingHorizontal: theme.spacing[5],
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing[5],
    paddingBottom: theme.spacing[6],
  },

  header: {
    paddingTop: theme.spacing[2],
    paddingBottom: theme.spacing[1],
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: theme.radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -theme.spacing[2],
  },

  titleContainer: {
    marginTop: theme.spacing[4],
    marginBottom: theme.spacing[6],
  },

  titleWelcome: {
    fontSize: 28,
    fontFamily: theme.fonts.family.bold,
    color: theme.colors.textBrandHigh,
    letterSpacing: -0.4,
    lineHeight: 34,
  },

  titleRole: {
    fontSize: 28,
    fontFamily: theme.fonts.family.bold,
    color: theme.colors.textBrandHigh,
    letterSpacing: -0.4,
    lineHeight: 34,
  },

  subtitle: {
    fontSize: 15,
    fontFamily: theme.fonts.family.regular,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing[2],
    lineHeight: 22,
    letterSpacing: -0.2,
  },

  formContainer: {
    gap: theme.spacing[4],
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    borderRadius: 16,
    borderWidth: 1.2,
    borderColor: theme.colors.borderLight,
    paddingHorizontal: theme.spacing[4],
    height: 54,
    ...theme.shadows.xs,
  },

  inputWrapperFocused: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.card,
    borderWidth: 1.5,
    ...theme.shadows.sm,
  },

  inputWrapperError: {
    borderColor: theme.colors.error,
    borderWidth: 1.5,
  },

  fieldContainer: {
    gap: 4,
  },

  errorText: {
    fontSize: 12,
    fontFamily: theme.fonts.family.medium,
    color: theme.colors.error,
    marginLeft: theme.spacing[2],
    marginTop: 2,
  },

  inputIcon: {
    marginRight: theme.spacing[3],
    alignItems: 'center',
    justifyContent: 'center',
  },

  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: theme.fonts.family.regular,
    color: theme.colors.text,
    height: '100%',
  },

  eyeButton: {
    padding: theme.spacing[2],
    marginRight: -theme.spacing[1],
    alignItems: 'center',
    justifyContent: 'center',
  },

  forgotPasswordContainer: {
    alignSelf: 'flex-end',
    marginTop: -theme.spacing[1],
    marginBottom: theme.spacing[2],
    paddingVertical: theme.spacing[1],
  },

  forgotPasswordText: {
    fontSize: 13,
    fontFamily: theme.fonts.family.semiBold,
    color: theme.colors.primary,
  },

  signInButton: {
    borderRadius: theme.radius.pill,
    height: 52,
    marginTop: theme.spacing[1],
  },

  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: theme.spacing[5],
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: theme.colors.borderLight,
  },

  dividerText: {
    paddingHorizontal: theme.spacing[3],
    fontSize: 12,
    fontFamily: theme.fonts.family.semiBold,
    color: theme.colors.textMuted,
    letterSpacing: 0.8,
  },

  socialButtonsContainer: {
    gap: theme.spacing[3],
  },

  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.card,
    borderRadius: 16,
    borderWidth: 1.2,
    borderColor: theme.colors.borderLight,
    height: 52,
    paddingHorizontal: theme.spacing[4],
    ...theme.shadows.xs,
  },

  socialButtonIcon: {
    marginRight: theme.spacing[3],
  },

  socialButtonText: {
    fontSize: 14,
    fontFamily: theme.fonts.family.semiBold,
    color: theme.colors.textBrandHigh,
  },

  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: theme.spacing[6],
  },

  footerText: {
    fontSize: 14,
    fontFamily: theme.fonts.family.regular,
    color: theme.colors.textSecondary,
  },

  registerLink: {
    fontSize: 14,
    fontFamily: theme.fonts.family.semiBold,
    color: theme.colors.primary,
    textDecorationLine: 'underline',
  },
});

export default styles;
