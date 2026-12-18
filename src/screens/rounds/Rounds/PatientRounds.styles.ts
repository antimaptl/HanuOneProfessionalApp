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

  // Patient Banner Card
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
    marginBottom: 14,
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

  // Date Selector Strip
  dateStripRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 18,
  },

  dateScroll: {
    flex: 1,
  },

  dateScrollContent: {
    flexDirection: 'row',
    gap: 8,
  },

  datePill: {
    width: 52,
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },

  datePillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  dateDayNumber: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 13,
    color: colors.black,
  },

  dateDayNumberActive: {
    color: colors.white,
  },

  dateMonthText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 10,
    color: colors.textMuted,
  },

  dateMonthTextActive: {
    color: colors.white,
  },

  calendarPickerBtn: {
    width: 46,
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Today's Rounds Header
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

  addRoundBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.mintSoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },

  addRoundBtnText: {
    fontFamily: theme.fonts.family.semiBold,
    fontWeight: '600',
    fontSize: 12,
    color: colors.primary,
  },

  // Timeline Item
  timelineList: {
    marginBottom: 18,
  },

  timelineItem: {
    flexDirection: 'row',
    marginBottom: 14,
    position: 'relative',
  },

  timelineTrackCol: {
    width: 20,
    alignItems: 'center',
    marginRight: 10,
    paddingTop: 4,
  },

  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },

  timelineLine: {
    position: 'absolute',
    top: 14,
    bottom: -14,
    width: 1.5,
    backgroundColor: colors.border,
  },

  timelineCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.borderLight,
    padding: 12,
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

  timelineCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },

  timelineHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  roundTimeText: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 13,
    color: colors.black,
  },

  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },

  statusBadgeText: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 10,
  },

  roundNoteText: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 17,
    marginBottom: 10,
  },

  roundDoctorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    paddingTop: 8,
  },

  doctorProfileLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  doctorAvatarSmall: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },

  doctorNameSmall: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12,
    color: colors.textSecondary,
  },

  roundFeeText: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 13.5,
    color: colors.black,
  },

  // Add New Round Card Form
  addRoundCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    padding: 16,
    marginBottom: 16,
  },

  formCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },

  formHeaderIconBox: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: colors.mintSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },

  formCardTitle: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 14.5,
    color: colors.black,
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

  fieldRow: {
    flexDirection: 'row',
    gap: 10,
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
    minHeight: 52,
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
