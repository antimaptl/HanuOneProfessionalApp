import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import theme from '../../../theme/theme';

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
    paddingTop: 8,
    paddingBottom: 8,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },

  backBtn: {
    padding: 6,
    borderRadius: 8,
  },

  moreBtn: {
    padding: 6,
    borderRadius: 8,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 100,
  },

  // Patient Header
  patientHeader: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },

  avatarWrapper: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    position: 'relative',
    overflow: 'visible',
  },

  avatarImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },

  onlineStatusDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },

  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },

  patientName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },

  patientBadge: {
    backgroundColor: '#CCFBF1',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },

  patientBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#0F766E',
  },

  patientIdText: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 4,
  },

  demographicsText: {
    fontSize: 13,
    color: '#475569',
    marginBottom: 4,
    fontWeight: '500',
  },

  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  phoneText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
  },

  // 4 Quick Action Circular Buttons
  quickActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  quickActionItem: {
    alignItems: 'center',
    minWidth: 64,
  },

  quickActionCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },

  quickActionCircleActive: {
    backgroundColor: '#E6F4F1',
  },

  quickActionLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#334155',
  },

  // Navigation Tabs
  tabsRow: {
    flexDirection: 'row',
    marginBottom: 16,
    backgroundColor: '#E2E8F0',
    borderRadius: 12,
    padding: 3,
  },

  tabItem: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  tabItemActive: {
    backgroundColor: '#FFFFFF',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },

  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },

  tabTextActive: {
    color: '#00594C',
    fontWeight: '700',
  },

  // Key Information Card
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
  },

  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },

  editLinkText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#00594C',
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 7,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },

  infoLabel: {
    fontSize: 13,
    color: '#64748B',
  },

  infoValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
    textAlign: 'right',
  },

  allergyValue: {
    color: '#DC2626',
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    fontSize: 12,
  },

  // Consent & Access Card
  consentCard: {
    backgroundColor: '#FFFBEB',
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#FDE68A',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },

  consentIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },

  consentContent: {
    flex: 1,
  },

  consentHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },

  consentTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#92400E',
  },

  consentViewLink: {
    fontSize: 13,
    fontWeight: '700',
    color: '#00594C',
  },

  consentSubtitle: {
    fontSize: 12,
    color: '#78350F',
    lineHeight: 16,
  },

  // Active Care Card
  activeCareCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  activeCareHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  followUpDueBadge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },

  followUpDueBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#B45309',
  },

  // Medical Summary Card
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  summaryChipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },

  summaryChip: {
    backgroundColor: '#F1F5F9',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },

  summaryChipMint: {
    backgroundColor: '#DCFCE7',
    borderColor: '#86EFAC',
  },

  summaryChipRed: {
    backgroundColor: '#FEE2E2',
    borderColor: '#FCA5A5',
  },

  summaryChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
  },

  summaryChipMintText: {
    color: '#15803D',
  },

  summaryChipRedText: {
    color: '#DC2626',
  },

  // Bottom Fixed Dual Action Footer
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },

  startNewVisitBtn: {
    flex: 1,
    backgroundColor: '#00594C',
    borderRadius: 12,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },

  startNewVisitBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  viewFullHistoryBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#00594C',
    borderRadius: 12,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },

  viewFullHistoryBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#00594C',
  },
});
