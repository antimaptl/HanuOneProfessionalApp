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
    paddingHorizontal: 20,
    paddingBottom: 30,
    alignItems: 'center',
  },

  // Hero Graphic
  heroWrapper: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.mintSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: colors.chipBorder,
  },

  title: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 22,
    color: colors.textBrandHigh,
    textAlign: 'center',
    marginBottom: 8,
  },

  subtitle: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 28,
  },

  patientHighlight: {
    fontFamily: theme.fonts.family.bold,
    color: colors.textBrandHigh,
  },

  // Vertical Timeline
  timelineContainer: {
    width: '100%',
    paddingHorizontal: 12,
    marginBottom: 30,
  },

  timelineItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    minHeight: 64,
  },

  markerCol: {
    alignItems: 'center',
    width: 28,
    marginRight: 14,
  },

  circleMarker: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  circleCompleted: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  circleActive: {
    borderColor: colors.timelineBlue,
    borderWidth: 2,
    backgroundColor: colors.white,
  },

  innerActiveDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.timelineBlue,
  },

  connectingLine: {
    width: 2,
    flex: 1,
    backgroundColor: colors.border,
    marginVertical: 4,
  },

  lineCompleted: {
    backgroundColor: colors.primary,
  },

  textCol: {
    flex: 1,
    paddingTop: 2,
  },

  stepTitle: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 14,
    color: colors.textBrandHigh,
  },

  stepTitlePending: {
    color: colors.textMuted,
  },

  stepSubtitle: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },

  stepTimestamp: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11.5,
    color: colors.textMuted,
    marginTop: 2,
  },

  // Footer Buttons
  footer: {
    width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 14,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    gap: 12,
  },

  profileBtn: {
    backgroundColor: colors.primary,
    borderRadius: 24,
    height: 50,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  profileBtnText: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 15.5,
    color: colors.white,
  },

  detailsLinkBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
  },

  detailsLinkText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 13.5,
    color: colors.primary,
  },
});
