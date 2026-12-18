import { Platform, StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import theme from '../../../theme/theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EEF2F6',
    paddingVertical: 14,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 6,
      },
      android: {
        elevation: 2,
      },
    }),
  },

  cardPressed: {
    backgroundColor: '#F8FAFC',
    borderColor: '#CBD5E1',
  },

  avatarWrapper: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    backgroundColor: colors.chipBg,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  avatarImage: {
    width: 52,
    height: 52,
    borderRadius: 26,
  },

  avatarFallback: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#E6F4F1',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarInitials: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 16,
    color: colors.primary,
  },

  infoContainer: {
    flex: 1,
    justifyContent: 'center',
  },

  name: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 15.5,
    color: colors.black,
    letterSpacing: -0.2,
    marginBottom: 2,
  },

  idText: {
    fontFamily: theme.fonts.family.medium,
    fontWeight: '500',
    fontSize: 12,
    color: '#64748B',
    marginBottom: 4,
  },

  detailsText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 12,
    color: '#475569',
    lineHeight: 16,
  },

  rightColumn: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    minHeight: 52,
    paddingVertical: 2,
  },

  badgesWrapper: {
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: 4,
  },

  badge: {
    paddingHorizontal: 9,
    paddingVertical: 3.5,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  badgePatient: {
    backgroundColor: '#E6F8F5',
  },

  badgeSurgery: {
    backgroundColor: '#E0F2FE',
  },

  badgeSecondary: {
    backgroundColor: '#F1F5F9',
  },

  badgeText: {
    fontFamily: theme.fonts.family.semiBold,
    fontWeight: '600',
    fontSize: 11,
  },

  badgePatientText: {
    color: '#007A6E',
  },

  badgeSurgeryText: {
    color: '#0284C7',
  },

  badgeSecondaryText: {
    color: '#475569',
  },

  actionBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#F0FDFA',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
});
