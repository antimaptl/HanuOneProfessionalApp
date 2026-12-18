import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import theme from '../../../theme/theme';

export const styles = StyleSheet.create({
  // ==========================================
  // DASHBOARD HORIZONTAL VARIANT
  // ==========================================
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    paddingVertical: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    ...theme.shadows.xs,
  },

  avatarWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.chipBg,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginRight: 9,
  },

  avatarImage: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },

  avatarInitials: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 14,
    color: colors.primary,
  },

  onlineDot: {
    position: 'absolute',
    bottom: -1,
    right: -1,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#10B981',
    borderWidth: 1.8,
    borderColor: colors.white,
  },

  patientInfoCol: {
    flex: 1.05,
    justifyContent: 'center',
    paddingRight: 4,
  },

  patientName: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 13.5,
    color: colors.black,
    marginBottom: 2,
  },

  demographicsText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 11,
    color: colors.textSecondary,
    marginBottom: 1,
  },

  reasonText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11,
    color: colors.textMuted,
  },

  scheduleCol: {
    flex: 1.25,
    justifyContent: 'center',
    gap: 3,
    paddingRight: 4,
  },

  scheduleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },

  timeText: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 11.5,
    color: colors.black,
  },

  consultTypeText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 10,
    color: colors.textSecondary,
  },

  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statusConfirmedBadge: {
    backgroundColor: '#D1FAE5',
  },

  statusWaitingBadge: {
    backgroundColor: '#FEF3C7',
  },

  statusText: {
    fontFamily: theme.fonts.family.semiBold,
    fontWeight: '600',
    fontSize: 11,
  },

  statusConfirmedText: {
    color: '#065F46',
  },

  statusWaitingText: {
    color: '#B45309',
  },

  actionColumn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },

  actionIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },

  actionIconBtnOnline: {
    backgroundColor: '#E0F2FE',
  },

  actionIconBtnOpd: {
    backgroundColor: '#E6FAF5',
  },

  moreBtn: {
    padding: 3,
  },

  // ==========================================
  // APPOINTMENTS SCREEN LIST VARIANT
  // ==========================================
  listCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    ...theme.shadows.xs,
  },

  listAvatarWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.chipBg,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginRight: 12,
    marginTop: 2,
  },

  listAvatarImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },

  listContentCol: {
    flex: 1,
  },

  listTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 3,
  },

  listTimeText: {
    fontFamily: theme.fonts.family.medium,
    fontWeight: '600',
    fontSize: 13,
    color: colors.textSecondary,
  },

  listPatientName: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 15,
    color: colors.black,
    marginBottom: 2,
  },

  listDemographicsText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 3,
  },

  listBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 1,
  },

  listReasonText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 12,
    color: colors.textMuted,
    flex: 1,
    paddingRight: 8,
  },

  listActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  listActionIconBtn: {
    padding: 2,
  },

  listMoreBtn: {
    padding: 2,
  },
});

export default styles;
