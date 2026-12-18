import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import theme from '../../../theme/theme';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: colors.navBarBg,
    borderTopWidth: 1,
    borderTopColor: colors.navBarBorder,
    paddingVertical: 8,
    paddingHorizontal: 8,
  },

  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 12,
  },

  tabText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 4,
  },

  tabTextActive: {
    color: colors.primary,
    fontFamily: theme.fonts.family.bold,
  },
});
