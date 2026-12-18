import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Easing,
  Image,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';

import { bootstrapApp } from '../../services/appBootstrap.service';
import { styles } from './SplashScreen.styles';

const { width } = Dimensions.get('window');

const TRACK_WIDTH = Math.min(width * 0.40, 145);
const MIN_SPLASH_DURATION = 2800;

interface SplashScreenProps {
  navigation: {
    replace: (routeName: string) => void;
  };
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {
  const [bootDestination, setBootDestination] =
    useState<string>('Onboarding');

  // -----------------------------------------
  // ANIMATION VALUES
  // -----------------------------------------

  const backgroundOpacity = useRef(new Animated.Value(0)).current;
  const backgroundScale = useRef(new Animated.Value(1.04)).current;

  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.88)).current;

  const brandOpacity = useRef(new Animated.Value(0)).current;
  const brandTranslateY = useRef(new Animated.Value(12)).current;

  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const taglineTranslateY = useRef(new Animated.Value(10)).current;

  const progress = useRef(new Animated.Value(0)).current;

  // Small subtle logo breathing
  const logoBreathing = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    let mounted = true;

    const startTime = Date.now();

    // -----------------------------------------
    // 1. BACKGROUND ZOOM (RUNS IN PARALLEL)
    // -----------------------------------------

    const bgScaleAnimation = Animated.timing(backgroundScale, {
      toValue: 1,
      duration: 2800,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    bgScaleAnimation.start();

    // -----------------------------------------
    // 2. BACKGROUND FADE IN
    // -----------------------------------------

    const bgFadeAnimation = Animated.timing(backgroundOpacity, {
      toValue: 1,
      duration: 350,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });

    // -----------------------------------------
    // 3. LOGO ANIMATION (SPRING & FADE IN)
    // -----------------------------------------

    const logoAnimation = Animated.parallel([
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 450,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),

      Animated.spring(logoScale, {
        toValue: 1,
        friction: 6,
        tension: 65,
        useNativeDriver: true,
      }),
    ]);

    // -----------------------------------------
    // 4. BRAND TEXT
    // -----------------------------------------

    const brandAnimation = Animated.parallel([
      Animated.timing(brandOpacity, {
        toValue: 1,
        duration: 450,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),

      Animated.timing(brandTranslateY, {
        toValue: 0,
        duration: 450,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]);

    // -----------------------------------------
    // 5. TAGLINE
    // -----------------------------------------

    const taglineAnimation = Animated.parallel([
      Animated.timing(taglineOpacity, {
        toValue: 1,
        duration: 450,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),

      Animated.timing(taglineTranslateY, {
        toValue: 0,
        duration: 450,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]);

    // -----------------------------------------
    // 6. PROGRESS BAR
    // -----------------------------------------

    const progressAnimation = Animated.timing(progress, {
      toValue: 1,
      duration: 2100,
      easing: Easing.inOut(Easing.cubic),
      useNativeDriver: false,
    });
    progressAnimation.start();

    // -----------------------------------------
    // COMPLETE INTRO CHOREOGRAPHY
    // -----------------------------------------

    const introSequence = Animated.sequence([
      bgFadeAnimation,

      Animated.delay(60),

      logoAnimation,

      Animated.delay(60),

      brandAnimation,

      Animated.delay(80),

      taglineAnimation,
    ]);
    introSequence.start();

    // -----------------------------------------
    // SUBTLE LOGO BREATHING
    // -----------------------------------------

    const breathingAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(logoBreathing, {
          toValue: 1.025,
          duration: 1600,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),

        Animated.timing(logoBreathing, {
          toValue: 1,
          duration: 1600,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );

    breathingAnimation.start();

    // -----------------------------------------
    // BOOTSTRAP APP
    // -----------------------------------------

    const initApp = async () => {
      try {
        const result = await bootstrapApp();

        if (mounted) {
          setBootDestination(result.destination || 'Onboarding');
        }
      } catch (error) {
        console.error('[SplashScreen] Bootstrap error:', error);

        if (mounted) {
          setBootDestination('Onboarding');
        }
      }
    };

    initApp();

    // -----------------------------------------
    // NAVIGATION
    // -----------------------------------------

    const navigateAfterSplash = async () => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(
        MIN_SPLASH_DURATION - elapsed,
        0,
      );

      setTimeout(() => {
        if (mounted) {
          navigation.replace(bootDestination);
        }
      }, remaining);
    };

    navigateAfterSplash();

    return () => {
      mounted = false;

      bgScaleAnimation.stop();
      bgFadeAnimation.stop();
      introSequence.stop();
      progressAnimation.stop();
      breathingAnimation.stop();
    };
  }, []);

  // -----------------------------------------
  // LOADER WIDTH
  // -----------------------------------------

  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, TRACK_WIDTH],
  });

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['top', 'bottom']}>

      <StatusBar
        barStyle="light-content"
      />

      <Animated.View
        style={[
          styles.container,
          {
            opacity: backgroundOpacity,
          },
        ]}>

        {/* =====================================
            BACKGROUND IMAGE
        ====================================== */}

        <Animated.Image
          source={require('../../assets/images/splash/splash_bg.jpg')}
          resizeMode="cover"
          style={[
            styles.backgroundImage,
            {
              transform: [
                {
                  scale: backgroundScale,
                },
              ],
            },
          ]}
        />

        {/* =====================================
            TEAL OVERLAY (Balanced for image visibility)
        ====================================== */}

        <LinearGradient
          colors={[
            'rgba(0, 60, 58, 0.15)',
            'rgba(0, 45, 45, 0.35)',
            'rgba(0, 30, 30, 0.60)',
          ]}
          locations={[0, 0.5, 1]}
          style={styles.gradientOverlay}
        />

        {/* =====================================
            MAIN CONTENT
        ====================================== */}

        <View style={styles.content}>

          {/* LOGO */}

          <Animated.View
            style={[
              styles.logoArea,
              {
                opacity: logoOpacity,
                transform: [
                  { scale: logoScale },
                ],
              },
            ]}>

            <Animated.Image
              source={require('../../assets/images/logo/hanuone_logo_mark.png')}
              style={[
                styles.logoImage,
                {
                  transform: [{ scale: logoBreathing }],
                },
              ]}
              resizeMode="contain"
            />

          </Animated.View>

          {/* =====================================
              HANUONE TEXT
          ====================================== */}

          <Animated.View
            style={[
              styles.brandTextArea,
              {
                opacity: brandOpacity,
                transform: [
                  {
                    translateY: brandTranslateY,
                  },
                ],
              },
            ]}>

            <View style={styles.brandTitleRow}>

              <Text style={styles.brandHanu}>
                Hanu
              </Text>

              <Text style={styles.brandOne}>
                ONE
              </Text>

            </View>

            <Text style={styles.brandSubtitle}>
              Doctor CRM
            </Text>

          </Animated.View>

          {/* =====================================
              TAGLINE
          ====================================== */}

          <Animated.Text
            style={[
              styles.tagline,
              {
                opacity: taglineOpacity,
                transform: [
                  {
                    translateY: taglineTranslateY,
                  },
                ],
              },
            ]}>
            Care Better. Practice Smarter.
          </Animated.Text>

        </View>

        {/* =====================================
            LOADER
        ====================================== */}

        <View style={styles.loaderArea}>

          <View style={styles.progressTrack}>

            <Animated.View
              style={[
                styles.progressFill,
                {
                  width: progressWidth,
                },
              ]}>

              <LinearGradient
                colors={[
                  '#38D8CC',
                  '#66E5D8',
                ]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.progressGradient}
              />

            </Animated.View>

          </View>

        </View>

      </Animated.View>
    </SafeAreaView>
  );
};

export default SplashScreen;