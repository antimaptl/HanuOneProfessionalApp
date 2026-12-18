import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import theme from '../../../theme/theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  // Filter Tabs matching screenshot
  filterTabsRow: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
    marginBottom: 16,
    marginTop: 4,
  },

  filterTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 22,
    backgroundColor: '#E6FAF5',
  },

  filterTabActive: {
    backgroundColor: colors.primary,
  },

  filterTabText: {
    fontFamily: theme.fonts.family.semiBold,
    fontWeight: '600',
    fontSize: 13,
    color: colors.primary,
  },

  filterTabTextActive: {
    color: colors.white,
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
  },

  // Appointments List
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },

  // Empty Search State
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 56,
    paddingHorizontal: 24,
  },

  emptyIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E6FAF5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  emptyTitle: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 16,
    color: colors.black,
    marginBottom: 6,
  },

  emptySub: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 18,
  },

  resetSearchBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.primary,
  },

  resetSearchText: {
    fontFamily: theme.fonts.family.semiBold,
    fontWeight: '600',
    fontSize: 13,
    color: colors.white,
  },
});

export default styles;
