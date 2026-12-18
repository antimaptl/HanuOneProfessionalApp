import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import theme from '../../../theme/theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  scrollContent: {
    paddingBottom: 28,
  },

  // Soft Blurred Top Background
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 240,
    width: '100%',
    opacity: 0.12,
  },

  // Top App Bar
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },

  brandCol: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },

  brandText: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 22,
    fontWeight: '800',
    color: colors.primary,
    letterSpacing: -0.5,
  },

  brandSubText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },

  topBarActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  bellBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...theme.shadows.xs,
  },

  bellBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 1.5,
    borderColor: colors.white,
  },

  bellBadgeText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '700',
    fontFamily: theme.fonts.family.bold,
  },

  topProfileAvatarBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.primary,
    overflow: 'hidden',
    position: 'relative',
  },

  topProfileAvatar: {
    width: '100%',
    height: '100%',
  },

  onlineDot: {
    position: 'absolute',
    bottom: 1,
    right: 1,
    width: 9,
    height: 9,
    borderRadius: 4.5,
    backgroundColor: '#10B981',
    borderWidth: 1.5,
    borderColor: colors.white,
  },

  // Doctor Profile Card
  doctorProfileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginBottom: 12,
  },

  doctorProfileAvatarWrap: {
    position: 'relative',
    marginRight: 14,
  },

  doctorProfileAvatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    borderWidth: 2,
    borderColor: colors.primaryLight,
  },

  doctorProfileInfo: {
    flex: 1,
  },

  doctorGreeting: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 2,
  },

  doctorName: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 2,
  },

  doctorSpecialtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  doctorSpecialtyText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 13,
    color: colors.primary,
  },

  // CRM Subscription Card
  subscriptionCard: {
    marginHorizontal: 16,
    borderRadius: 18,
    backgroundColor: '#064E3B', // Deep medical emerald
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
    ...theme.shadows.sm,
  },

  subscriptionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },

  crownIconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.3)',
  },

  subscriptionTitle: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12,
    color: '#A7F3D0',
    marginBottom: 2,
  },

  subscriptionPlanName: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 16,
    fontWeight: '700',
    color: colors.white,
    marginBottom: 2,
  },

  subscriptionValidity: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11.5,
    color: '#D1FAE5',
  },

  subscriptionRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  activeBadge: {
    backgroundColor: '#10B981',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },

  activeBadgeText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '700',
    fontFamily: theme.fonts.family.bold,
  },

  // Quick Actions 3x2 Grid
  quickActionsGrid: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
    marginBottom: 20,
  },

  quickActionCard: {
    width: '31%',
    backgroundColor: colors.white,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 6,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    ...theme.shadows.xs,
  },

  quickActionIconBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },

  quickActionLabel: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 11,
    fontWeight: '600',
    color: '#1E293B',
    textAlign: 'center',
  },

  // Section Headers
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 12,
  },

  sectionTitle: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },

  viewAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },

  viewAllText: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 13,
    color: colors.primary,
    fontWeight: '600',
  },

  // Today's Overview (2x2 Grid)
  overviewGrid: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 10,
    marginBottom: 20,
  },

  overviewCard: {
    width: '48.5%',
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    ...theme.shadows.xs,
  },

  overviewIconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  overviewVal: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
    lineHeight: 22,
  },

  overviewLabel: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 11,
    color: '#64748B',
  },

  // Appointments List
  appointmentsList: {
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 20,
  },

  appointmentCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    ...theme.shadows.xs,
  },

  appointmentTimeBox: {
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  appointmentTimeText: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },

  appointmentAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
    backgroundColor: '#E2E8F0',
  },

  appointmentContent: {
    flex: 1,
  },

  appointmentName: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 14.5,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 2,
  },

  appointmentDetail: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12,
    color: '#64748B',
  },

  // Bottom Follow-up Banner
  followupBanner: {
    marginHorizontal: 16,
    backgroundColor: '#EFF6FF',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    marginBottom: 16,
  },

  followupLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },

  followupIconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  followupTitle: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 13,
    fontWeight: '700',
    color: '#1E3A8A',
  },

  followupSub: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11,
    color: '#3B82F6',
  },

  followupBtn: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  followupBtnText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '600',
    fontFamily: theme.fonts.family.semiBold,
  },
});

export default styles;
