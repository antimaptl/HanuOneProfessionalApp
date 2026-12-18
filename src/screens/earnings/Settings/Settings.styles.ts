import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import theme from '../../../theme/theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 36,
  },

  sectionHeader: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 8,
    marginTop: 12,
    letterSpacing: 0.2,
  },

  groupCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    overflow: 'hidden',
    marginBottom: 10,
  },

  rowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    gap: 12,
  },

  rowItemLast: {
    borderBottomWidth: 0,
  },

  rowIconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: colors.mintTint,
    alignItems: 'center',
    justifyContent: 'center',
  },

  rowLabel: {
    fontFamily: theme.fonts.family.medium,
    fontWeight: '500',
    fontSize: 14,
    color: colors.black,
    flex: 1,
  },

  rowRightValue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  valueText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 13,
    color: colors.textMuted,
  },

  // Logout Button
  logoutButton: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.errorLight,
    backgroundColor: colors.errorLight,
    gap: 8,
  },

  logoutText: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 14,
    color: colors.error,
  },
});
