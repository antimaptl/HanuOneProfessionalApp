import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#003B3B',
  },

  container: {
    flex: 1,
    backgroundColor: '#003B3B',
    overflow: 'hidden',
  },

  // -----------------------------------------
  // BACKGROUND
  // -----------------------------------------

  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },

  gradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },

  vignette: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },

  // -----------------------------------------
  // CONTENT
  // -----------------------------------------

  content: {
    flex: 1,
    alignItems: 'center',

    // Screenshot ke according content
    // slightly upper-middle mein hai
    justifyContent: 'center',

    paddingBottom: height * 0.04,
  },

  // -----------------------------------------
  // LOGO
  // -----------------------------------------

  logoArea: {
    width: 86,
    height: 86,

    alignItems: 'center',
    justifyContent: 'center',

    marginBottom: 14,

    // White logo card
    backgroundColor: '#FFFFFF',

    borderRadius: 18,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.22,
    shadowRadius: 14,

    elevation: 10,
  },

  logoImage: {
    width: 58,
    height: 58,
  },

  // -----------------------------------------
  // BRAND NAME
  // -----------------------------------------

  brandTextArea: {
    alignItems: 'center',
  },

  brandTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  brandHanu: {
    color: '#FFFFFF',

    fontSize: 32,
    fontWeight: '600',

    letterSpacing: -0.8,
  },

  brandOne: {
    color: '#FFFFFF',

    fontSize: 32,
    fontWeight: '700',

    letterSpacing: -0.8,
  },

  brandSubtitle: {
    color: 'rgba(255,255,255,0.78)',

    fontSize: 16,
    fontWeight: '400',

    letterSpacing: 1.8,

    marginTop: 2,
  },

  // -----------------------------------------
  // TAGLINE
  // -----------------------------------------

  tagline: {
    color: '#FFFFFF',

    fontSize: 14,

    fontWeight: '400',

    letterSpacing: 0.2,

    marginTop: 48,

    textAlign: 'center',

    textShadowColor: 'rgba(0,0,0,0.25)',
    textShadowOffset: {
      width: 0,
      height: 1,
    },
    textShadowRadius: 3,
  },

  // -----------------------------------------
  // LOADER
  // -----------------------------------------

  loaderArea: {
    position: 'absolute',

    left: 0,
    right: 0,

    bottom: 58,

    alignItems: 'center',
  },

  progressTrack: {
    width: Math.min(width * 0.40, 145),

    height: 3,

    borderRadius: 10,

    backgroundColor: 'rgba(70, 225, 214, 0.35)',

    overflow: 'hidden',
  },

  progressFill: {
    height: 3,

    borderRadius: 10,

    overflow: 'hidden',
  },

  progressGradient: {
    flex: 1,

    borderRadius: 10,
  },
});