import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import theme from '../../../theme/theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  headerTitle: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },

  unreadPill: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },

  unreadPillText: {
    color: '#DC2626',
    fontSize: 11,
    fontWeight: '700',
    fontFamily: theme.fonts.family.bold,
  },

  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  headerActionBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  headerActionText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12,
    color: colors.primary,
    fontWeight: '600',
  },

  // Segmented Mode Switcher (Feed vs Preferences)
  modeSwitcher: {
    flexDirection: 'row',
    padding: 4,
    marginHorizontal: 16,
    marginVertical: 12,
    backgroundColor: '#E2E8F0',
    borderRadius: 12,
  },

  modeTab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 9,
  },

  modeTabActive: {
    backgroundColor: colors.white,
    ...theme.shadows.xs,
  },

  modeTabText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },

  modeTabTextActive: {
    fontFamily: theme.fonts.family.bold,
    color: colors.primary,
    fontWeight: '700',
  },

  // Filter Categories Row
  categoryScroll: {
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 12,
  },

  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  categoryChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  categoryChipText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12.5,
    color: '#475569',
  },

  categoryChipTextActive: {
    color: colors.white,
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
  },

  categoryDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },

  // Notification List
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 10,
  },

  notificationCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    position: 'relative',
    ...theme.shadows.xs,
  },

  notificationCardUnread: {
    borderColor: '#CCFBF1',
    backgroundColor: '#F8FCFA',
  },

  unreadIndicatorBar: {
    position: 'absolute',
    left: 0,
    top: 14,
    bottom: 14,
    width: 4,
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
    backgroundColor: colors.primary,
  },

  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  notifContent: {
    flex: 1,
  },

  notifHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },

  notifCategoryTag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },

  notifCategoryText: {
    fontSize: 10.5,
    fontWeight: '700',
    fontFamily: theme.fonts.family.bold,
  },

  notifTime: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11,
    color: '#94A3B8',
  },

  notifTitle: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },

  notifMessage: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 12.5,
    color: '#475569',
    lineHeight: 18,
    marginBottom: 8,
  },

  actionPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
  },

  actionPillText: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 11.5,
    color: colors.primary,
    fontWeight: '600',
  },

  // Empty State
  emptyBox: {
    paddingVertical: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  emptyTitle: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },

  emptySub: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    maxWidth: 240,
  },

  // Preferences Screen Styles
  preferencesContainer: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },

  prefSectionHeader: {
    marginBottom: 12,
    marginTop: 4,
  },

  prefSectionTitle: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 2,
  },

  prefSectionSub: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 12,
    color: '#64748B',
  },

  prefCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    overflow: 'hidden',
    marginBottom: 16,
    ...theme.shadows.xs,
  },

  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },

  prefRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
    paddingRight: 10,
  },

  prefIconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  prefLabel: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 13.5,
    fontWeight: '600',
    color: '#0F172A',
    marginBottom: 2,
  },

  prefSubLabel: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11.5,
    color: '#64748B',
  },
});

export default styles;
