import {Dimensions, StyleSheet} from 'react-native';
import theme from '../../theme/theme';

const {width: SCREEN_WIDTH} = Dimensions.get('window');

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F0FDFA',
  },

  gradientContainer: {
    flex: 1,
  },

  topBar: {
    height: 48,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    zIndex: 10,
  },

  skipButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
  },

  skipText: {
    color: theme.colors.primary,
    fontFamily: theme.fonts.family.semiBold,
    fontSize: theme.fonts.size.bodySmall,
    letterSpacing: 0.2,
  },

  slideBody: {
    flex: 1,
    paddingHorizontal: 20,
  },

  headerTextWrap: {
    paddingTop: 8,
    paddingBottom: 16,
  },

  title: {
    color: '#063E3E',
    fontFamily: theme.fonts.family.bold,
    fontWeight: '800',
    fontSize: 30,
    lineHeight: 38,
    letterSpacing: -0.6,
  },

  description: {
    marginTop: 10,
    color: theme.colors.textSecondary,
    fontFamily: theme.fonts.family.regular,
    fontSize: 14.5,
    lineHeight: 21,
    maxWidth: SCREEN_WIDTH - 60,
  },

  slidePage: {
    width: SCREEN_WIDTH,
    flex: 1,
    paddingHorizontal: 20,
  },

  artworkArea: {
    flex: 1,
    position: 'relative',
    marginTop: 4,
    overflow: 'hidden',
    borderRadius: 24,
  },

  organicWaveBack: {
    position: 'absolute',
    width: SCREEN_WIDTH * 1.1,
    height: 240,
    borderRadius: 120,
    bottom: -40,
    right: -50,
    backgroundColor: 'rgba(0, 168, 132, 0.12)',
    transform: [{rotate: '-14deg'}],
  },

  organicWaveFront: {
    position: 'absolute',
    width: SCREEN_WIDTH * 0.9,
    height: 180,
    borderRadius: 90,
    bottom: 20,
    left: -40,
    backgroundColor: 'rgba(45, 212, 191, 0.14)',
    transform: [{rotate: '16deg'}],
  },

  doctorImageWrap: {
    position: 'absolute',
    bottom: 0,
    width: SCREEN_WIDTH * 0.62,
    height: '92%',
    borderRadius: 20,
    overflow: 'hidden',
  },

  doctorLeftPosition: {
    left: 0,
  },

  doctorRightPosition: {
    right: 0,
  },

  doctorImage: {
    width: '100%',
    height: '100%',
  },

  // Slide 1 Cards positioned on right side
  featureStackRight: {
    position: 'absolute',
    right: 2,
    top: 24,
    gap: 12,
    alignItems: 'flex-end',
  },

  // Slide 2 Cards positioned on left side
  featureStackLeft: {
    position: 'absolute',
    left: 2,
    top: 24,
    gap: 12,
    alignItems: 'flex-start',
  },

  featureCard: {
    minWidth: 124,
    height: 48,
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(0, 89, 83, 0.06)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    shadowColor: '#003E39',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },

  // Slide 1 staggered offsets ("aage peeche" matching reference screenshot)
  cardOffset0: {
    marginRight: 16, // Patients
  },
  cardOffset1: {
    marginRight: 54, // OPD (pushed further left towards doctor)
  },
  cardOffset2: {
    marginRight: 8,  // Admissions
  },
  cardOffset3: {
    marginRight: 14, // Care Team
  },

  // Slide 2 staggered offsets ("aage peeche" matching reference screenshot)
  cardLeftOffset0: {
    marginLeft: 18, // Clinical Notes
  },
  cardLeftOffset1: {
    marginLeft: 26, // Documents
  },
  cardLeftOffset2: {
    marginLeft: 46, // Prescriptions (extended towards doctor)
  },
  cardLeftOffset3: {
    marginLeft: 18, // AI Support
  },

  featureIconBox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#E6F7F5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  featureLabel: {
    color: '#063E3E',
    fontFamily: theme.fonts.family.semiBold,
    fontSize: 13,
    letterSpacing: 0.1,
  },

  // Slide 3 Growth Stack
  featureStackGrowth: {
    position: 'absolute',
    right: 2,
    top: 20,
    gap: 12,
    alignItems: 'flex-end',
  },

  earningsCard: {
    width: 172,
    padding: 14,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(0, 89, 83, 0.06)',
    shadowColor: '#003E39',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },

  earningsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },

  earningsTitle: {
    color: '#063E3E',
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 13,
  },

  barsContainer: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
  },

  barColumn: {
    width: 10,
    borderRadius: 5,
  },

  growthRow: {
    flexDirection: 'row',
    gap: 10,
  },

  squareFeatureCard: {
    width: 80,
    height: 72,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(0, 89, 83, 0.06)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    shadowColor: '#003E39',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },

  squareFeatureLabel: {
    color: '#063E3E',
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 11,
    textAlign: 'center',
  },

  // Footer & Navigation Actions
  footer: {
    height: 84,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  indicators: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#BFE7E2',
  },

  activeDot: {
    width: 20,
    backgroundColor: theme.colors.primary,
  },

  circularNextWrapper: {
    width: 52,
    height: 52,
    borderRadius: 26,
    overflow: 'hidden',
    ...theme.shadows.brand,
  },

  circularNextButton: {
    width: '100%',
    height: '100%',
    borderRadius: 26,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  getStartedWrapper: {
    flex: 1,
    marginLeft: 20,
  },

  getStartedButton: {
    width: '100%',
    height: 50,
    borderRadius: 25,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    ...theme.shadows.brand,
  },

  getStartedText: {
    color: theme.colors.textOnPrimary,
    fontFamily: theme.fonts.family.bold,
    fontSize: 16,
  },

  arrowIcon: {
    marginLeft: 8,
  },
});

export default styles;
