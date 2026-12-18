import { StyleSheet, Platform } from 'react-native';
import { colors } from '../../../theme/colors';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtn: {
    padding: 6,
    marginRight: 8,
    borderRadius: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textBrandHigh,
  },
  reqIdBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  reqIdText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },

  // Status Hero Card
  heroCard: {
    borderRadius: 14,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
  },
  heroPending: {
    backgroundColor: '#FFFBEB',
    borderColor: '#FDE68A',
  },
  heroApproved: {
    backgroundColor: '#ECFDF5',
    borderColor: '#A7F3D0',
  },
  heroDenied: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
  },
  heroExpired: {
    backgroundColor: '#F8FAFC',
    borderColor: '#E2E8F0',
  },
  heroHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  heroStatusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    gap: 5,
  },
  heroStatusPillPending: {
    backgroundColor: '#FEF3C7',
  },
  heroStatusPillApproved: {
    backgroundColor: '#D1FAE5',
  },
  heroStatusPillDenied: {
    backgroundColor: '#FEE2E2',
  },
  heroStatusPillExpired: {
    backgroundColor: '#E2E8F0',
  },
  heroStatusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  heroValidityText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  heroTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textBrandHigh,
    marginBottom: 6,
  },
  heroDesc: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },

  // Sections
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 3,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textBrandHigh,
    marginBottom: 12,
  },

  // Participants
  participantRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    gap: 12,
  },
  participantRowLast: {
    borderBottomWidth: 0,
    paddingBottom: 2,
  },
  avatarCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.mintSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  participantCol: {
    flex: 1,
  },
  participantRole: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  participantName: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textBrandHigh,
    marginTop: 1,
  },
  participantSub: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 1,
  },

  // Scope Card
  scopeField: {
    marginBottom: 12,
  },
  scopeLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textMuted,
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  scopeCategories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  scopeChip: {
    backgroundColor: colors.mintTint,
    borderColor: colors.chipBorder,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  scopeChipText: {
    fontSize: 11.5,
    color: colors.primaryDark,
    fontWeight: '500',
  },
  scopeValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  scopeValueText: {
    fontSize: 13,
    color: colors.textBrandHigh,
    fontWeight: '500',
  },

  // Timeline
  timelineList: {
    paddingLeft: 4,
  },
  timelineItem: {
    flexDirection: 'row',
    minHeight: 52,
  },
  markerCol: {
    alignItems: 'center',
    width: 28,
  },
  circleMarker: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.borderStrong,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleCompleted: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  circleActive: {
    borderColor: colors.info,
    backgroundColor: colors.infoLight,
  },
  circleRejected: {
    borderColor: colors.error,
    backgroundColor: colors.error,
  },
  connectingLine: {
    flex: 1,
    width: 2,
    backgroundColor: '#E2E8F0',
    marginVertical: 4,
  },
  lineCompleted: {
    backgroundColor: colors.primary,
  },
  timelineContent: {
    flex: 1,
    paddingLeft: 10,
    paddingBottom: 16,
  },
  stepTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textBrandHigh,
  },
  stepPendingTitle: {
    color: colors.textMuted,
    fontWeight: '500',
  },
  stepTimestamp: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
  stepDescription: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 16,
    marginTop: 4,
  },

  // Decision Notes Callout
  notesCallout: {
    backgroundColor: '#F1F5F9',
    borderRadius: 8,
    padding: 10,
    marginTop: 8,
  },
  notesTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textBrandHigh,
    marginBottom: 2,
  },
  notesText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },

  // Sticky / Bottom Action Footer
  footer: {
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    flexDirection: 'row',
    gap: 10,
  },
  primaryBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: 10,
    height: 48,
    gap: 6,
  },
  primaryBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.white,
  },
  cancelBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 10,
    height: 48,
    gap: 6,
  },
  cancelBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#DC2626',
  },
  secondaryBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    height: 48,
    gap: 6,
  },
  secondaryBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textBrandHigh,
  },
});
