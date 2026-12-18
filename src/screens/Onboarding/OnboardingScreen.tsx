import React, {useCallback, useMemo, useRef, useState} from 'react';
import {
  Animated,
  Dimensions,
  Easing,
  FlatList,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StatusBar,
  Text,
  View,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import {SafeAreaView} from 'react-native-safe-area-context';

import {ONBOARDING_SLIDES, OnboardingSlide} from '../../constants/onboarding';
import {storageService} from '../../services/storage/storageService';
import theme from '../../theme/theme';
import {styles} from './OnboardingScreen.styles';

const {width: SCREEN_WIDTH} = Dimensions.get('window');

interface OnboardingScreenProps {
  navigation: {
    replace: (routeName: string) => void;
    navigate?: (routeName: string) => void;
  };
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({navigation}) => {
  const [index, setIndex] = useState(0);
  const flatListRef = useRef<FlatList<OnboardingSlide>>(null);
  const buttonScale = useRef(new Animated.Value(1)).current;

  // Floating micro-animations for feature cards
  const floatAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: 1,
          duration: 2600,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 2600,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [floatAnim]);

  const floatTranslateY = floatAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -6],
  });

  const isLast = index === ONBOARDING_SLIDES.length - 1;
  const nextRoute = useMemo(() => 'Login', []);

  const completeOnboarding = useCallback(async () => {
    try {
      await storageService.setItem('@hanu_onboarding_completed', 'true');
    } catch (e) {
      console.warn('[Onboarding] Error persisting completion flag:', e);
    }
    navigation.replace(nextRoute);
  }, [navigation, nextRoute]);

  const handleNext = useCallback(() => {
    if (isLast) {
      completeOnboarding();
      return;
    }

    const nextIndex = index + 1;
    flatListRef.current?.scrollToIndex({
      index: nextIndex,
      animated: true,
    });
    setIndex(nextIndex);
  }, [completeOnboarding, index, isLast]);

  const handleSkip = useCallback(() => {
    completeOnboarding();
  }, [completeOnboarding]);

  const onMomentumScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const offsetX = event.nativeEvent.contentOffset.x;
      const nextIndex = Math.round(offsetX / SCREEN_WIDTH);
      if (nextIndex >= 0 && nextIndex < ONBOARDING_SLIDES.length) {
        setIndex(nextIndex);
      }
    },
    [],
  );

  const handlePressIn = () => {
    Animated.spring(buttonScale, {
      toValue: theme.animation.scale.pressed,
      damping: theme.animation.spring.damping,
      stiffness: theme.animation.spring.stiffness,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(buttonScale, {
      toValue: 1,
      damping: theme.animation.spring.damping,
      stiffness: theme.animation.spring.stiffness,
      useNativeDriver: true,
    }).start();
  };

  const renderSlideItem = useCallback(
    ({item}: {item: OnboardingSlide}) => {
      return (
        <View style={styles.slidePage}>
          {/* Header Typography */}
          <View style={styles.headerTextWrap}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>

          {/* Artwork & Floating Badges */}
          <View style={styles.artworkArea}>
            {/* Background Medical Organic Glows */}
            <View style={styles.organicWaveBack} />
            <View style={styles.organicWaveFront} />

            {/* Doctor Portrait */}
            <View
              style={[
                styles.doctorImageWrap,
                item.id === 'care'
                  ? styles.doctorRightPosition
                  : styles.doctorLeftPosition,
              ]}>
              <Image
                source={item.artwork}
                resizeMode="cover"
                style={styles.doctorImage}
                accessibilityIgnoresInvertColors
              />
            </View>

            {/* Slide 1: Practice Cards on the Right */}
            {item.id === 'practice' && (
              <Animated.View
                style={[
                  styles.featureStackRight,
                  {transform: [{translateY: floatTranslateY}]},
                ]}>
                {item.featureCards.map((card, idx) => (
                  <View
                    key={card.label}
                    style={[
                      styles.featureCard,
                      idx === 0 && styles.cardOffset0,
                      idx === 1 && styles.cardOffset1,
                      idx === 2 && styles.cardOffset2,
                      idx === 3 && styles.cardOffset3,
                    ]}>
                    <MaterialCommunityIcons
                      name={card.icon}
                      size={24}
                      color={idx === 0 ? theme.colors.secondary : theme.colors.primary}
                    />
                    <Text style={styles.featureLabel}>{card.label}</Text>
                  </View>
                ))}
              </Animated.View>
            )}

            {/* Slide 2: Care Cards on the Left */}
            {item.id === 'care' && (
              <Animated.View
                style={[
                  styles.featureStackLeft,
                  {transform: [{translateY: floatTranslateY}]},
                ]}>
                {item.featureCards.map((card, idx) => (
                  <View
                    key={card.label}
                    style={[
                      styles.featureCard,
                      idx === 0 && styles.cardLeftOffset0,
                      idx === 1 && styles.cardLeftOffset1,
                      idx === 2 && styles.cardLeftOffset2,
                      idx === 3 && styles.cardLeftOffset3,
                    ]}>
                    <MaterialCommunityIcons
                      name={card.icon}
                      size={24}
                      color={card.label === 'AI Support' ? '#6366F1' : theme.colors.primary}
                    />
                    <Text style={styles.featureLabel}>{card.label}</Text>
                  </View>
                ))}
              </Animated.View>
            )}

            {/* Slide 3: Growth Stack (Earnings Chart + Schedules & Locations) */}
            {item.id === 'growth' && (
              <Animated.View
                style={[
                  styles.featureStackGrowth,
                  {transform: [{translateY: floatTranslateY}]},
                ]}>
                {/* Earnings card */}
                <View style={styles.earningsCard}>
                  <View style={styles.earningsHeader}>
                    <Text style={styles.earningsTitle}>Earnings</Text>
                    <MaterialCommunityIcons
                      name="trending-up"
                      size={18}
                      color={theme.colors.secondary}
                    />
                  </View>
                  <View style={styles.barsContainer}>
                    {[14, 22, 28, 42, 54, 70].map((barHeight, i) => (
                      <View
                        key={`bar-${i}`}
                        style={[
                          styles.barColumn,
                          {
                            height: barHeight,
                            backgroundColor:
                              i >= 4
                                ? theme.colors.secondary
                                : i >= 2
                                ? '#34D399'
                                : '#A7F3D0',
                          },
                        ]}
                      />
                    ))}
                  </View>
                </View>

                {/* Schedules & Locations side-by-side cards */}
                <View style={styles.growthRow}>
                  {item.featureCards.map(card => (
                    <View key={card.label} style={styles.squareFeatureCard}>
                      <MaterialCommunityIcons
                        name={card.icon}
                        size={24}
                        color={theme.colors.primary}
                      />
                      <Text style={styles.squareFeatureLabel}>{card.label}</Text>
                    </View>
                  ))}
                </View>
              </Animated.View>
            )}
          </View>
        </View>
      );
    },
    [floatTranslateY],
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />

      <LinearGradient
        colors={theme.colors.gradients.softBrand}
        start={{x: 0, y: 0}}
        end={{x: 0.8, y: 1}}
        style={styles.gradientContainer}>
        {/* Top bar with Skip button */}
        <View style={styles.topBar}>
          <Pressable
            onPress={handleSkip}
            accessibilityRole="button"
            accessibilityLabel="Skip onboarding"
            hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
            style={({pressed}) => [
              styles.skipButton,
              pressed && {opacity: 0.5},
            ]}>
            <Text style={styles.skipText}>Skip</Text>
          </Pressable>
        </View>

        {/* Swipeable FlatList Pager */}
        <FlatList
          ref={flatListRef}
          data={ONBOARDING_SLIDES}
          keyExtractor={item => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          bounces={false}
          onMomentumScrollEnd={onMomentumScrollEnd}
          renderItem={renderSlideItem}
          getItemLayout={(_, i) => ({
            length: SCREEN_WIDTH,
            offset: SCREEN_WIDTH * i,
            index: i,
          })}
          style={{flex: 1}}
        />

        {/* Footer with Indicators and Actions */}
        <View style={styles.footer}>
          {/* Dot Indicators */}
          <View style={styles.indicators}>
            {ONBOARDING_SLIDES.map((item, dotIndex) => (
              <View
                key={item.id}
                style={[
                  styles.dot,
                  dotIndex === index && styles.activeDot,
                ]}
              />
            ))}
          </View>

          {/* Action Button */}
          {isLast ? (
            <Animated.View
              style={[
                styles.getStartedWrapper,
                {transform: [{scale: buttonScale}]},
              ]}>
              <Pressable
                onPress={handleNext}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                accessibilityRole="button"
                accessibilityLabel="Get Started"
                style={({pressed}) => [
                  styles.getStartedButton,
                  pressed && {opacity: 0.92},
                ]}>
                <Text style={styles.getStartedText}>Get Started</Text>
                <MaterialCommunityIcons
                  name="arrow-right"
                  size={20}
                  color={theme.colors.textOnPrimary}
                  style={styles.arrowIcon}
                />
              </Pressable>
            </Animated.View>
          ) : (
            <Animated.View
              style={[
                styles.circularNextWrapper,
                {transform: [{scale: buttonScale}]},
              ]}>
              <Pressable
                onPress={handleNext}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                accessibilityRole="button"
                accessibilityLabel="Next slide"
                style={styles.circularNextButton}>
                <MaterialCommunityIcons
                  name="arrow-right"
                  size={22}
                  color={theme.colors.textOnPrimary}
                />
              </Pressable>
            </Animated.View>
          )}
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default OnboardingScreen;
