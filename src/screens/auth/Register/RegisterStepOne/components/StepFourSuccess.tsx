import React from 'react';
import {
  Animated,
  Image,
  Text,
  View,
} from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../../../theme/colors';
import RegisterButton from './RegisterButton';
import { styles } from './StepFourSuccess.styles';

interface StepFourSuccessProps {
  scaleAnim: Animated.Value;
  role?: string;
  onFinish: () => void;
}

export const StepFourSuccess: React.FC<StepFourSuccessProps> = ({
  scaleAnim,
  role = 'Doctor',
  onFinish,
}) => {
  return (
    <View style={styles.container}>
      {/* 1. Animated Success Badge with Festive Confetti */}
      <View style={styles.badgeWrapper}>
        {/* Colorful Confetti particles around badge matching Image 2 */}
        <Svg width={300} height={130} viewBox="0 0 300 130" style={styles.confettiSvg}>
          {/* Top-left yellow tilted sprinkle */}
          <Rect x="100" y="16" width="9" height="4" rx="2" fill="#FBBF24" transform="rotate(35 100 16)" />
          {/* Top-right blue sprinkle */}
          <Rect x="210" y="18" width="10" height="4" rx="2" fill="#3B82F6" transform="rotate(-30 210 18)" />
          {/* Left blue curved ribbon */}
          <Path d="M72 40c4-4 8 0 12-3" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
          {/* Right red ribbon */}
          <Path d="M236 44c3 4 7 1 10 4" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
          {/* Left orange dot */}
          <Circle cx="86" cy="62" r="3" fill="#F97316" />
          {/* Left yellow spark */}
          <Circle cx="56" cy="72" r="3.5" fill="#FBBF24" />
          {/* Right yellow spark */}
          <Circle cx="216" cy="70" r="3.5" fill="#FBBF24" />
          {/* Far right red dot */}
          <Circle cx="240" cy="92" r="3" fill="#EF4444" />
          {/* Bottom left green dot */}
          <Circle cx="94" cy="110" r="2.8" fill="#10B981" />
          {/* Bottom right blue ribbon */}
          <Path d="M222 108c4 2 8-2 11 1" stroke="#3B82F6" strokeWidth="2.8" strokeLinecap="round" />
        </Svg>

        {/* 3-Ring Success Badge */}
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <View style={styles.badgeOuter}>
            <View style={styles.badgeMiddle}>
              <View style={styles.badgeInner}>
                <Svg width={28} height={28} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M20 6L9 17l-5-5"
                    stroke="#FFFFFF"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              </View>
            </View>
          </View>
        </Animated.View>
      </View>

      {/* 2. Heading Section */}
      <View style={styles.titleSection}>
        <Text style={styles.title}>Account Created{'\n'}Successfully!</Text>
        <Text style={styles.brandWelcome}>Welcome to HanuONE</Text>
      </View>

      {/* 3. Middle Section: Description on Left, Friendly Doctor Illustration on Right */}
      <View style={styles.middleRow}>
        <Text style={styles.descriptionText}>
          Your account has been created.{'\n'}
          Let's complete your{'\n'}
          professional profile to{'\n'}
          get started.
        </Text>

        <View style={styles.doctorContainer}>
          <View style={styles.doctorBlob} />
          <Image
            source={require('../../../../../assets/images/doctors/doctor_welcome.png')}
            style={styles.doctorImage}
            resizeMode="contain"
          />
        </View>
      </View>

      {/* 4. White Checklist Card with 3 Action Items matching Image 2 */}
      <View style={styles.checklistCard}>
        {/* Item 1: Complete Professional Profile */}
        <View style={styles.checklistItem}>
          <View style={styles.checkIconBox}>
            <MaterialCommunityIcons
              name="badge-account-outline"
              size={20}
              color={colors.secondary}
            />
          </View>
          <Text style={styles.checklistText}>
            Complete Professional Profile
          </Text>
        </View>

        {/* Item 2: Add Practice Locations */}
        <View style={styles.checklistItem}>
          <View style={styles.checkIconBox}>
            <MaterialCommunityIcons
              name="hospital-building"
              size={20}
              color={colors.secondary}
            />
          </View>
          <Text style={styles.checklistText}>
            Add Practice Locations
          </Text>
        </View>

        {/* Item 3: Start Managing Patients */}
        <View style={styles.checklistItem}>
          <View style={styles.checkIconBox}>
            <MaterialCommunityIcons
              name="account-group-outline"
              size={20}
              color={colors.secondary}
            />
          </View>
          <Text style={styles.checklistText}>
            Start Managing Patients
          </Text>
        </View>
      </View>

      {/* 5. Bottom Continue to Login Action Button */}
      <View style={styles.buttonWrapper}>
        <RegisterButton title="Proceed to Login" onPress={onFinish} />
      </View>
    </View>
  );
};

export default StepFourSuccess;
