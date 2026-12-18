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

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 40,
  },

  // Segmented Mode Switcher (Invite Existing vs Create New)
  modeSwitcher: {
    flexDirection: 'row',
    padding: 4,
    backgroundColor: '#E2E8F0',
    borderRadius: 12,
    marginBottom: 20,
  },

  modeTab: {
    flex: 1,
    paddingVertical: 9,
    alignItems: 'center',
    borderRadius: 9,
  },

  modeTabActive: {
    backgroundColor: '#0F172A', // Dark charcoal/navy matching storyboard
  },

  modeTabText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },

  modeTabTextActive: {
    color: colors.white,
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
  },

  // Form Fields
  fieldGroup: {
    marginBottom: 16,
  },

  fieldLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },

  fieldLabel: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },

  requiredAsterisk: {
    color: '#EF4444',
    fontSize: 13,
    fontWeight: '700',
  },

  // Phone Input Row with +91 Country Code
  phoneInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  countryCodeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
    height: 48,
  },

  countryCodeText: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 14,
    color: '#0F172A',
  },

  phoneInputBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
    height: 48,
    gap: 6,
  },

  phoneInput: {
    flex: 1,
    fontFamily: theme.fonts.family.regular,
    fontSize: 14,
    color: '#0F172A',
    padding: 0,
  },

  textInputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
    height: 48,
  },

  textInput: {
    flex: 1,
    fontFamily: theme.fonts.family.regular,
    fontSize: 14,
    color: '#0F172A',
    padding: 0,
  },

  // Gender Chips
  genderRow: {
    flexDirection: 'row',
    gap: 10,
  },

  genderChip: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },

  genderChipActive: {
    backgroundColor: '#F0FDFA',
    borderColor: colors.primary,
    borderWidth: 1.5,
  },

  genderChipText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 13,
    color: '#64748B',
  },

  genderChipTextActive: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    color: colors.primary,
  },

  // Send Invitation Checkbox & Preview
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },

  checkboxSquare: {
    width: 20,
    height: 20,
    borderRadius: 5,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  checkboxText: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },

  smsPreviewCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 12,
    marginBottom: 16,
  },

  smsPreviewText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 12.5,
    color: '#475569',
    lineHeight: 18,
    marginBottom: 6,
  },

  charCount: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11,
    color: '#94A3B8',
    textAlign: 'right',
  },

  // Relationship Selector Box
  dropdownBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 14,
    height: 48,
  },

  dropdownText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 14,
    color: '#0F172A',
  },

  // Blue Consent Callout Box
  consentCallout: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    backgroundColor: '#EFF6FF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#DBEAFE',
    padding: 14,
    marginBottom: 24,
  },

  consentIconCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },

  consentText: {
    flex: 1,
    fontFamily: theme.fonts.family.regular,
    fontSize: 12.5,
    color: '#1E40AF',
    lineHeight: 18,
  },

  // Submit Button
  submitBtn: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    ...theme.shadows.medium,
  },

  submitBtnDisabled: {
    opacity: 0.6,
  },

  submitBtnText: {
    color: colors.white,
    fontFamily: theme.fonts.family.bold,
    fontSize: 15,
    fontWeight: '700',
  },
});

export default styles;
