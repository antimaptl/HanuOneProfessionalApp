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

  // Patient Info Header Card
  patientCard: {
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

  cardTitle: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 16,
    color: colors.black,
    marginBottom: 2,
  },

  patientName: {
    fontFamily: theme.fonts.family.medium,
    fontWeight: '500',
    fontSize: 13,
    color: colors.textSecondary,
  },

  patientMeta: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11.5,
    color: colors.textMuted,
    marginTop: 1,
  },

  viewProfileBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: colors.mintSoft,
  },

  viewProfileText: {
    fontFamily: theme.fonts.family.semiBold,
    fontWeight: '600',
    fontSize: 12,
    color: colors.primary,
  },

  // Sub-Tabs Row
  tabsScrollView: {
    marginBottom: 16,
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

  // Section Card
  formCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    padding: 16,
    marginBottom: 14,
    ...Platform.select({
      ios: {
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.03,
        shadowRadius: 4,
      },
      android: {
        elevation: 1,
      },
    }),
  },

  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },

  cardIconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: colors.mintSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },

  cardHeaderTitle: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 14.5,
    color: colors.black,
  },

  // Radio Type Options Row
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 20,
  },

  radioOptionActive: {
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
  },

  radioCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
  },

  radioText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12,
    color: colors.textSecondary,
  },

  radioTextActive: {
    fontFamily: theme.fonts.family.semiBold,
    color: colors.white,
  },

  // Select / Dropdown Input
  dropdownBox: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
  },

  dropdownTitle: {
    fontFamily: theme.fonts.family.semiBold,
    fontWeight: '600',
    fontSize: 13,
    color: colors.black,
  },

  dropdownSubtitle: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },

  // Form Field
  fieldGroup: {
    marginBottom: 12,
  },

  fieldLabel: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 6,
  },

  fieldRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },

  halfField: {
    flex: 1,
  },

  inputBox: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    height: 44,
  },

  inputText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 13,
    color: colors.black,
    flex: 1,
  },

  textInput: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 13,
    color: colors.black,
    flex: 1,
    padding: 0,
  },

  textAreaContainer: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 12,
    backgroundColor: colors.white,
  },

  textArea: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 12.5,
    color: colors.black,
    minHeight: 60,
    textAlignVertical: 'top',
    padding: 0,
  },

  counterText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 10,
    color: colors.textMuted,
    textAlign: 'right',
    marginTop: 4,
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
