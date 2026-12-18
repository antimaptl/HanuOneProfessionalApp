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
    justifyContent: 'space-between',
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

  title: {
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

  cardsContainer: {
    gap: theme.spacing[4],
  },

  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    borderRadius: 16,
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[4],
    borderWidth: 1.5,
    borderColor: theme.colors.borderLight,
    position: 'relative',
    ...theme.shadows.sm,
  },

  roleCardSelected: {
    backgroundColor: theme.colors.mintTint,
    borderColor: theme.colors.primary,
    borderWidth: 1.8,
    ...theme.shadows.medium,
  },

  avatarContainer: {
    width: 54,
    height: 54,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.mintSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing[4],
  },

  avatarContainerSelected: {
    backgroundColor: theme.colors.border,
  },

  textContainer: {
    flex: 1,
    paddingRight: theme.spacing[4],
  },

  roleTitle: {
    fontSize: 16,
    fontFamily: theme.fonts.family.bold,
    color: theme.colors.textBrandHigh,
    marginBottom: 4,
  },

  roleTitleSelected: {
    color: theme.colors.primaryDark,
  },

  roleDescription: {
    fontSize: 13,
    fontFamily: theme.fonts.family.regular,
    color: theme.colors.textSecondary,
    lineHeight: 18,
  },

  checkBadge: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 22,
    height: 22,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  bottomContainer: {
    paddingBottom: theme.spacing[6],
    paddingTop: theme.spacing[4],
  },

  continueButton: {
    borderRadius: theme.radius.pill,
    height: 52,
  },
});

export default styles;
