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

  // Search Input Box
  searchSection: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 46,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 8,
    ...theme.shadows.xs,
  },

  searchInput: {
    flex: 1,
    fontFamily: theme.fonts.family.regular,
    fontSize: 14,
    color: '#0F172A',
    padding: 0,
  },

  clearBtn: {
    padding: 4,
  },

  // Disambiguation Tabs Row
  tabsRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    marginBottom: 12,
  },

  tabChip: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: colors.white,
  },

  tabChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  tabChipText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12.5,
    color: '#475569',
  },

  tabChipTextActive: {
    color: colors.white,
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
  },

  // Results List
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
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
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E2E8F0',
  },

  patientAvatarPlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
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
  },

  patientName: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 2,
  },

  patientHanuId: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12,
    color: colors.primary,
    marginBottom: 2,
  },

  patientPhone: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 12,
    color: '#475569',
    marginBottom: 2,
  },

  patientDemographics: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11.5,
    color: '#94A3B8',
  },

  // Fallback CTA Footer
  footerCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    marginTop: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
  },

  footerIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#CCFBF1',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },

  footerTitle: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 14.5,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
    textAlign: 'center',
  },

  footerSub: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 14,
    lineHeight: 17,
  },

  footerBtn: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    height: 44,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 6,
  },

  footerBtnText: {
    color: colors.white,
    fontFamily: theme.fonts.family.bold,
    fontSize: 13.5,
    fontWeight: '700',
  },

  // Empty State
  emptyBox: {
    paddingVertical: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },

  emptyTitle: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },

  emptySub: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 12.5,
    color: '#64748B',
    textAlign: 'center',
    maxWidth: 240,
  },
});

export default styles;
