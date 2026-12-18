import { Platform, StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import theme from '../../../theme/theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 28,
  },

  // Patient Banner
  patientBanner: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    ...Platform.select({
      ios: {
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.04,
        shadowRadius: 4,
      },
      android: {
        elevation: 1,
      },
    }),
  },

  patientAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },

  patientInfoCol: {
    flex: 1,
  },

  patientName: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 15,
    color: colors.black,
    marginBottom: 2,
  },

  patientMeta: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11.5,
    color: colors.textMuted,
  },

  admittedBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    backgroundColor: colors.errorLight,
  },

  admittedBadgeText: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 11.5,
    color: colors.error,
  },

  // Sub-tabs
  tabsScrollView: {
    marginBottom: 18,
  },

  tabsContent: {
    flexDirection: 'row',
    gap: 8,
  },

  tabPill: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },

  tabPillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  tabText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12.5,
    color: colors.textSecondary,
  },

  tabTextActive: {
    fontFamily: theme.fonts.family.semiBold,
    fontWeight: '600',
    color: colors.white,
  },

  // Section Header
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  sectionTitle: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 15,
    color: colors.black,
  },

  // Team Member Cards
  memberCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    padding: 14,
    marginBottom: 12,
    ...Platform.select({
      ios: {
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.03,
        shadowRadius: 3,
      },
      android: {
        elevation: 1,
      },
    }),
  },

  memberCardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },

  memberAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
  },

  memberInfoCol: {
    flex: 1,
  },

  memberName: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 14.5,
    color: colors.black,
    marginBottom: 4,
  },

  roleBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },

  roleBadgeText: {
    fontFamily: theme.fonts.family.semiBold,
    fontWeight: '600',
    fontSize: 11,
  },

  memberStatusCol: {
    alignItems: 'flex-end',
    gap: 4,
  },

  activeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    backgroundColor: '#ECFDF5',
  },

  activeBadgeText: {
    fontFamily: theme.fonts.family.semiBold,
    fontWeight: '600',
    fontSize: 10.5,
    color: '#059669',
  },

  validTillText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 10,
    color: colors.textMuted,
  },

  // Permissions section in card
  permissionsBlock: {
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    paddingTop: 10,
  },

  permissionsHeaderRow: {
    marginBottom: 6,
  },

  permissionsLabel: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 11,
    color: colors.textMuted,
  },

  permissionsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },

  permissionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.mintSoft,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },

  permissionChipText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 11,
    color: colors.primary,
  },

  // Add Team Member Form Card
  addMemberCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    padding: 16,
    marginTop: 8,
    marginBottom: 16,
  },

  formCardTitle: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 15,
    color: colors.black,
    marginBottom: 14,
  },

  fieldGroup: {
    marginBottom: 12,
  },

  fieldLabel: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 6,
  },

  searchProfessionalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  userPlusIconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.mintSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },

  searchInputBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 10,
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    gap: 8,
  },

  searchInput: {
    flex: 1,
    fontFamily: theme.fonts.family.regular,
    fontSize: 12.5,
    color: colors.black,
    padding: 0,
  },

  // 3-Column Inputs Row
  threeColsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },

  colField: {
    flex: 1,
  },

  miniInputBox: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 8,
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
  },

  miniInputText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11,
    color: colors.black,
  },

  miniPlaceholderText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11,
    color: colors.textMuted,
  },

  // Checkboxes Scope Section
  scopeGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },

  scopeCol: {
    flex: 1,
    gap: 10,
  },

  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  checkboxBox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },

  checkboxBoxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  checkboxLabel: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11.5,
    color: colors.textSecondary,
    flexShrink: 1,
  },

  // Bottom CTA
  bottomCtaContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },

  submitBtn: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  submitBtnText: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 15,
    color: colors.white,
  },
});
