import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import theme from '../../../theme/theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },

  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },

  stepIndicatorWrapper: {
    flex: 1,
    alignItems: 'center',
    marginRight: 40, // Balance the back button
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },

  title: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 22,
    color: colors.textBrandHigh,
    marginTop: 4,
    marginBottom: 4,
  },

  subtitle: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
    marginBottom: 18,
  },

  // Location Types Row
  typeSelectorRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },

  typeCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1.2,
    borderColor: colors.border,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    minHeight: 84,
  },

  typeCardSelected: {
    borderColor: colors.selectedCardBorder,
    backgroundColor: colors.selectedCardBg,
  },

  typeCheckBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  typeIcon: {
    marginBottom: 6,
  },

  typeLabel: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
  },

  typeLabelSelected: {
    fontFamily: theme.fonts.family.bold,
    color: colors.textBrandHigh,
  },

  // Form Fields
  formGroup: {
    marginBottom: 14,
  },

  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },

  label: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 13,
    color: colors.textBrandHigh,
  },

  requiredStar: {
    color: colors.error,
    marginLeft: 3,
    fontSize: 13,
  },

  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    fontFamily: theme.fonts.family.regular,
    color: colors.textBrandHigh,
  },

  twoColRow: {
    flexDirection: 'row',
    gap: 12,
  },

  halfCol: {
    flex: 1,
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
    fontSize: 14,
    fontFamily: theme.fonts.family.regular,
    color: colors.textBrandHigh,
  },

  phoneInputRow: {
    flexDirection: 'row',
    gap: 8,
  },

  countryCodePill: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  countryCodeText: {
    fontSize: 14,
    fontFamily: theme.fonts.family.medium,
    color: colors.textBrandHigh,
  },

  phoneInput: {
    flex: 1,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    fontFamily: theme.fonts.family.regular,
    color: colors.textBrandHigh,
  },

  // Location On Map
  mapSectionHeader: {
    marginTop: 8,
    marginBottom: 8,
  },

  mapSearchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
  },

  mapSearchInput: {
    flex: 1,
    fontSize: 13,
    fontFamily: theme.fonts.family.regular,
    color: colors.textBrandHigh,
    padding: 0,
    marginLeft: 8,
  },

  mapPreviewContainer: {
    height: 150,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: colors.mapBg,
    position: 'relative',
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  mapTooltipBadge: {
    position: 'absolute',
    top: 24,
    backgroundColor: colors.white,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },

  mapTooltipText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 11.5,
    color: colors.textBrandHigh,
  },

  mapPinMarker: {
    position: 'absolute',
    top: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },

  locateMeButton: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
  },

  coordRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },

  coordBox: {
    flex: 1,
    backgroundColor: colors.scheduleSlotBg,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },

  coordLabel: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11,
    color: colors.textMuted,
    marginBottom: 2,
  },

  coordValue: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 13,
    color: colors.textBrandHigh,
  },

  // Primary Location Toggle
  primaryToggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    gap: 12,
  },

  toggleTextContainer: {
    flex: 1,
  },

  primaryToggleTitle: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 14,
    color: colors.textBrandHigh,
  },

  primaryToggleSubtitle: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 1,
  },

  // Bottom Footer
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },

  saveButton: {
    backgroundColor: colors.primary,
    borderRadius: 24,
    height: 50,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  saveButtonText: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 16,
    color: colors.white,
  },
});
