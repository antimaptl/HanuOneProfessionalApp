import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import theme from '../../../theme/theme';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },

  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.2,
    borderColor: colors.border,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  circleActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },

  circleCompleted: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },

  stepText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12,
    color: colors.textMuted,
    lineHeight: 14,
  },

  stepTextActive: {
    color: colors.white,
    fontFamily: theme.fonts.family.bold,
  },

  line: {
    width: 28,
    height: 2,
    backgroundColor: colors.border,
    marginHorizontal: 4,
  },

  lineCompleted: {
    backgroundColor: colors.primary,
  },
});
