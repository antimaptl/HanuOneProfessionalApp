import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import theme from '../../../theme/theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 8,
  },

  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },

  title: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 22,
    color: colors.textBrandHigh,
    marginBottom: 4,
  },

  subtitle: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
    marginBottom: 16,
  },

  // Patient Mini Card
  patientCard: {
    backgroundColor: colors.mintTint,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.chipBorder,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 12,
  },

  avatarWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.chipBg,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  avatarImage: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },

  patientCardName: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 14.5,
    color: colors.textBrandHigh,
  },

  patientCardId: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11.5,
    color: colors.textMuted,
  },

  patientCardDemo: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11.5,
    color: colors.textSecondary,
    marginTop: 1,
  },

  // Checklist
  sectionTitle: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 14,
    color: colors.textBrandHigh,
    marginBottom: 12,
  },

  checkList: {
    gap: 12,
    marginBottom: 20,
  },

  checkItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  checkboxSquare: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  checkboxSquareChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  checkItemLabel: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 13,
    color: colors.textBrandHigh,
  },

  // Time Period
  dateRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 18,
  },

  dateCol: {
    flex: 1,
  },

  dateLabel: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 6,
  },

  datePill: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  dateText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12.5,
    color: colors.textBrandHigh,
  },

  // Purpose Dropdown
  purposeGroup: {
    marginBottom: 18,
  },

  purposeLabel: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 13,
    color: colors.textBrandHigh,
    marginBottom: 6,
  },

  dropdownSelector: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  dropdownText: {
    fontSize: 13.5,
    fontFamily: theme.fonts.family.regular,
    color: colors.textBrandHigh,
  },

  // Notice Banner
  noticeBanner: {
    backgroundColor: colors.infoLight,
    borderRadius: 10,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 20,
  },

  noticeText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11.5,
    color: colors.infoDark,
    flex: 1,
    lineHeight: 16,
  },

  // Footer Button
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },

  sendRequestButton: {
    backgroundColor: colors.primary,
    borderRadius: 24,
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  // Duration presets
  durationRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 18,
  },
  durationPill: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  durationPillActive: {
    borderColor: colors.primary,
    backgroundColor: colors.mintTint,
  },
  durationPillText: {
    fontSize: 13,
    fontFamily: theme.fonts.family.medium,
    color: colors.textSecondary,
  },
  durationPillTextActive: {
    color: colors.primary,
    fontWeight: '700',
  },

  // Form Input
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 13,
    color: colors.textBrandHigh,
    marginBottom: 6,
  },
  textInput: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13.5,
    fontFamily: theme.fonts.family.regular,
    color: colors.textBrandHigh,
  },
  textArea: {
    height: 72,
    textAlignVertical: 'top',
  },

  // Compliance Checkbox
  complianceCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 12,
    marginBottom: 18,
  },
  complianceCheckbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  complianceCheckboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  complianceText: {
    flex: 1,
    fontSize: 12,
    fontFamily: theme.fonts.family.regular,
    color: colors.textSecondary,
    lineHeight: 17,
  },
  complianceHighlight: {
    fontWeight: '700',
    color: colors.textBrandHigh,
  },

  // Purpose Pills
  purposePillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 18,
  },
  purposePill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  purposePillActive: {
    borderColor: colors.primary,
    backgroundColor: colors.mintTint,
  },
  purposePillText: {
    fontSize: 12.5,
    fontFamily: theme.fonts.family.medium,
    color: colors.textSecondary,
  },
  purposePillTextActive: {
    color: colors.primary,
    fontWeight: '700',
  },

  sendRequestButtonDisabled: {
    opacity: 0.6,
  },

  sendRequestButtonText: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 15.5,
    color: colors.white,
  },
});

