import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import theme from '../../../theme/theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.white,
  },

  header: {
    paddingHorizontal: theme.spacing[5],
    paddingTop: theme.spacing[2],
    flexDirection: 'row',
    alignItems: 'center',
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -theme.spacing[2],
  },

  scrollContent: {
    paddingHorizontal: theme.spacing[5],
    paddingTop: theme.spacing[2],
    paddingBottom: theme.spacing[8],
  },

  illustrationContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12,
  },

  badgeCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: colors.chipBg,
    alignItems: 'center',
    justifyContent: 'center',
  },

  titleSection: {
    alignItems: 'center',
    marginBottom: 16,
  },

  title: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 24,
    lineHeight: 30,
    color: colors.textBrandHigh,
    textAlign: 'center',
  },

  subtitle: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 4,
    maxWidth: 280,
  },

  appIdCard: {
    backgroundColor: colors.white,
    borderRadius: 14,
    borderWidth: 1.2,
    borderColor: colors.border,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
    ...theme.shadows.xs,
  },

  appIdIconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: colors.chipBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  appIdContent: {
    flex: 1,
  },

  appIdLabel: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 12,
    color: colors.textSecondary,
  },

  appIdValue: {
    fontFamily: theme.fonts.family.bold,
    fontSize: 14,
    color: colors.textBrandHigh,
    marginTop: 2,
    letterSpacing: 0.5,
  },

  copyButton: {
    padding: 8,
  },

  timelineContainer: {
    marginTop: 16,
    paddingLeft: 4,
  },

  timelineItem: {
    flexDirection: 'row',
    minHeight: 46,
  },

  nodeColumn: {
    alignItems: 'center',
    width: 28,
  },

  nodeCompleted: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
  },

  nodeActive: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.white,
    borderWidth: 2.5,
    borderColor: colors.timelineBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },

  nodeActiveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.timelineBlue,
  },

  nodePending: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.borderStrong,
    backgroundColor: colors.white,
  },

  verticalLine: {
    width: 2,
    flex: 1,
    backgroundColor: colors.border,
    marginVertical: 3,
  },

  verticalLineActive: {
    backgroundColor: colors.success,
  },

  timelineTextCol: {
    flex: 1,
    paddingLeft: 12,
    paddingBottom: 16,
  },

  timelineTitle: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 13.5,
    color: colors.textBrandHigh,
  },

  timelineTitlePending: {
    color: colors.textMuted,
    fontFamily: theme.fonts.family.regular,
  },

  timelineTime: {
    fontFamily: theme.fonts.family.regular,
    fontSize: 11.5,
    color: colors.textSecondary,
    marginTop: 2,
  },

  noticeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.chipBg,
    borderRadius: 12,
    padding: 12,
    marginTop: 16,
    gap: 8,
  },

  noticeText: {
    flex: 1,
    fontFamily: theme.fonts.family.medium,
    fontSize: 12.5,
    color: colors.primary,
  },

  bottomContainer: {
    paddingHorizontal: theme.spacing[5],
    paddingBottom: theme.spacing[6],
    paddingTop: theme.spacing[2],
  },

  dashboardButton: {
    height: 52,
    borderRadius: theme.radius.pill,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.brand,
  },

  dashboardButtonText: {
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 15,
    color: colors.white,
  },
});

export default styles;
