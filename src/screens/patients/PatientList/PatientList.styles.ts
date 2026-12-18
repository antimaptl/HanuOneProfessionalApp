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
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 10,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },

  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 4,
  },

  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },

  headerSubtitle: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 12.5,
    color: '#64748B',
    paddingLeft: 48,
  },

  // Search & Filter Row
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },

  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 8,
  },

  searchInput: {
    flex: 1,
    fontFamily: theme.fonts.family.regular,
    fontSize: 14,
    color: '#0F172A',
    padding: 0,
  },

  clearSearchBtn: {
    padding: 4,
  },

  filterBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...theme.shadows.xs,
  },

  // Filter Pills Row
  pillsRow: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },

  pill: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  pillActive: {
    backgroundColor: '#0F172A',
    borderColor: '#0F172A',
  },

  pillText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12.5,
    color: '#475569',
  },

  pillTextActive: {
    color: colors.white,
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
  },

  // Patient List Content
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 90, // Leave room for floating CTA + tab bar
    gap: 10,
  },

  patientCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    ...theme.shadows.xs,
  },

  patientAvatarWrap: {
    position: 'relative',
    marginRight: 12,
  },

  patientAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E2E8F0',
  },

  patientAvatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#CCFBF1',
    alignItems: 'center',
    justifyContent: 'center',
  },

  patientInitials: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 16,
    color: colors.primary,
    fontWeight: '700',
  },

  patientInfo: {
    flex: 1,
    paddingRight: 8,
  },

  patientName: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 2,
  },

  patientDemographics: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12,
    color: '#64748B',
    marginBottom: 2,
  },

  patientLastVisit: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11.5,
    color: '#94A3B8',
  },

  patientRight: {
    alignItems: 'flex-end',
    gap: 8,
  },

  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },

  statusBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    fontFamily: theme.fonts.family.bold,
  },

  menuBtn: {
    padding: 4,
  },

  // Floating Action / Bottom Add Patient Bar
  bottomBarCta: {
    position: 'absolute',
    bottom: 60, // Above bottom nav
    left: 16,
    right: 16,
  },

  addPatientBtn: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...theme.shadows.medium,
  },

  addPatientBtnText: {
    color: colors.white,
    fontFamily: theme.fonts.family.bold,
    fontSize: 14,
    fontWeight: '700',
  },

  // Empty State
  emptyBox: {
    paddingVertical: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F1F5F9',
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
});

export default styles;
