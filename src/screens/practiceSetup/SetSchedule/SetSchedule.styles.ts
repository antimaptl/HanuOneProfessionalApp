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
    marginRight: 40,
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
    marginBottom: 16,
  },

  // Clinic Summary Card
  clinicCard: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    gap: 12,
  },

  clinicThumbnail: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: colors.chipBg,
    alignItems: 'center',
    justifyContent: 'center',
  },

  clinicInfo: {
    flex: 1,
  },

  clinicName: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 14,
    color: colors.textBrandHigh,
    marginBottom: 2,
  },

  clinicAddress: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11.5,
    color: colors.textSecondary,
    lineHeight: 16,
  },

  changeButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },

  changeButtonText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12,
    color: colors.textSecondary,
  },

  // Consultation Type Section
  sectionTitle: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 14,
    color: colors.textBrandHigh,
    marginBottom: 10,
  },

  typeRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },

  consultTypeCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1.2,
    borderColor: colors.border,
    paddingVertical: 12,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },

  consultTypeCardSelected: {
    borderColor: colors.selectedCardBorder,
    backgroundColor: colors.selectedCardBg,
  },

  consultTypeIcon: {
    marginBottom: 6,
  },

  consultTypeTitle: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 12.5,
    color: colors.textSecondary,
    textAlign: 'center',
  },

  consultTypeTitleSelected: {
    color: colors.textBrandHigh,
  },

  consultTypeSubtitle: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 10,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 2,
  },

  // Weekly Schedule Section
  scheduleHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  copyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  copyButtonText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12.5,
    color: colors.primary,
  },

  daysList: {
    gap: 12,
    marginBottom: 20,
  },

  dayItem: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
  },

  dayHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  dayName: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 13.5,
    color: colors.textBrandHigh,
    width: 80,
  },

  slotsContainer: {
    marginTop: 10,
    gap: 8,
  },

  slotRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  timePill: {
    flex: 1,
    backgroundColor: colors.scheduleSlotBg,
    borderWidth: 1,
    borderColor: colors.scheduleSlotBorder,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 7,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  timeText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 12,
    color: colors.textBrandHigh,
  },

  toText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11,
    color: colors.textMuted,
  },

  actionIconBtn: {
    width: 28,
    height: 28,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },

  addIconBtn: {
    backgroundColor: colors.addGreenBg,
  },

  deleteIconBtn: {
    backgroundColor: colors.deleteRedBg,
  },

  notAvailableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
    paddingVertical: 4,
  },

  notAvailableText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 12,
    color: colors.textMuted,
    fontStyle: 'italic',
  },

  // Slot Duration Card
  slotDurationCard: {
    backgroundColor: colors.scheduleSlotBg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },

  slotDurationIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },

  slotDurationTextContainer: {
    flex: 1,
  },

  slotDurationTitle: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 13,
    color: colors.textBrandHigh,
  },

  slotDurationSubtitle: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },

  slotDurationDropdown: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  slotDurationDropdownText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12,
    color: colors.textBrandHigh,
  },

  // Footer
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },

  saveScheduleButton: {
    backgroundColor: colors.primary,
    borderRadius: 24,
    height: 50,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  saveScheduleButtonText: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 16,
    color: colors.white,
  },
});
