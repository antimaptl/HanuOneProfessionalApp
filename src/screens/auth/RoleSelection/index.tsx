import React, { useEffect, useState } from 'react';
import {
  Platform,
  Pressable,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Line, Path, Rect } from 'react-native-svg';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { AppButton } from '../../../components/common/AppButton';
import { colors } from '../../../theme/colors';
import { styles } from './RoleSelection.styles';

export type RoleType = 'Nurse' | 'Doctor' | 'Healthcare Professional';

interface RoleOption {
  id: RoleType;
  title: string;
  description: string;
  icon: (isSelected: boolean) => React.ReactNode;
}

interface RoleSelectionScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
    replace: (route: string, params?: object) => void;
  };
}

export const RoleSelectionScreen: React.FC<RoleSelectionScreenProps> = ({
  navigation,
}) => {
  // Doctor is selected by default as shown in the design mockup
  const [selectedRole, setSelectedRole] = useState<RoleType>('Doctor');

  useEffect(() => {
    if (Platform.OS === 'android') {
      (StatusBar as any).setBackgroundColor?.('#FFFFFF', true);
    }
  }, []);

  const roles: RoleOption[] = [
    {
      id: 'Nurse',
      title: 'Nurse',
      description: 'Manage bedside care, vitals, medications and patient tasks.',
      icon: (isSelected) => {
        const iconColor = isSelected ? colors.primary : colors.primaryLight;
        return (
          <Svg width={32} height={32} viewBox="0 0 24 24" fill="none">
            {/* Nurse Cap */}
            <Path
              d="M8.5 7.5L9.2 3.8h5.6l.7 3.7"
              stroke={iconColor}
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Cross emblem on cap */}
            <Line
              x1="12"
              y1="4.6"
              x2="12"
              y2="6.6"
              stroke={iconColor}
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <Line
              x1="11"
              y1="5.6"
              x2="13"
              y2="5.6"
              stroke={iconColor}
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            {/* Nurse Head */}
            <Circle
              cx="12"
              cy="10.5"
              r="3.5"
              stroke={iconColor}
              strokeWidth="1.8"
            />
            {/* Shoulders */}
            <Path
              d="M5.5 21v-2a4.2 4.2 0 014.2-4.2h4.6a4.2 4.2 0 014.2 4.2V21"
              stroke={iconColor}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </Svg>
        );
      },
    },
    {
      id: 'Doctor',
      title: 'Doctor',
      description: 'Manage your practice, patients and clinical care.',
      icon: (isSelected) => {
        const iconColor = isSelected ? colors.primary : colors.primaryLight;
        return (
          <Svg width={32} height={32} viewBox="0 0 24 24" fill="none">
            {/* Doctor Head */}
            <Circle
              cx="12"
              cy="7"
              r="3.5"
              stroke={iconColor}
              strokeWidth="1.8"
            />
            {/* Shoulders & Medical Coat */}
            <Path
              d="M5.5 21v-2.2a4.2 4.2 0 014.2-4.2h4.6a4.2 4.2 0 014.2 4.2V21"
              stroke={iconColor}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Stethoscope loop around neck */}
            <Path
              d="M9.5 14v1.8a2.5 2.5 0 005 0V14"
              stroke={iconColor}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            {/* Stethoscope bell */}
            <Circle
              cx="12"
              cy="18.2"
              r="1.2"
              fill={iconColor}
            />
          </Svg>
        );
      },
    },
    {
      id: 'Healthcare Professional',
      title: 'Healthcare Professional',
      description: 'Medical assistant, technician or care team member.',
      icon: (isSelected) => {
        const iconColor = isSelected ? colors.primary : colors.primaryLight;
        return (
          <Svg width={30} height={30} viewBox="0 0 24 24" fill="none">
            {/* Head */}
            <Circle
              cx="12"
              cy="7"
              r="3.5"
              stroke={iconColor}
              strokeWidth="1.8"
            />
            {/* Shoulders */}
            <Path
              d="M5.5 21v-2.2a4.2 4.2 0 014.2-4.2h8.6a4.2 4.2 0 014.2 4.2V21"
              stroke={iconColor}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* ID badge / cross emblem on chest */}
            <Rect
              x="10"
              y="14"
              width="4"
              height="5"
              rx="1"
              stroke={iconColor}
              strokeWidth="1.2"
            />
            <Line
              x1="12"
              y1="15"
              x2="12"
              y2="17"
              stroke={iconColor}
              strokeWidth="1.2"
            />
            <Line
              x1="11"
              y1="16"
              x2="13"
              y2="16"
              stroke={iconColor}
              strokeWidth="1.2"
            />
          </Svg>
        );
      },
    },
  ];

  const handleContinue = () => {
    navigation.navigate('Register', { role: selectedRole });
  };

  const handleBack = () => {
    if (navigation.goBack) {
      navigation.goBack();
    } else {
      navigation.navigate('Login');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.container}>
        {/* Top Header & Role Cards */}
        <View>
          {/* Back Button */}
          <View style={styles.header}>
            <Pressable
              onPress={handleBack}
              style={styles.backButton}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
              accessibilityRole="button"
              accessibilityLabel="Go back">
              <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M15 19l-7-7 7-7"
                  stroke={colors.text}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
            </Pressable>
          </View>

          {/* Heading */}
          <View style={styles.titleContainer}>
            <Text style={styles.title}>I am a</Text>
            <Text style={styles.subtitle}>Choose your role to continue</Text>
          </View>

          {/* Role Cards List */}
          <View style={styles.cardsContainer}>
            {roles.map((item) => {
              const isSelected = selectedRole === item.id;
              return (
                <Pressable
                  key={item.id}
                  onPress={() => setSelectedRole(item.id)}
                  style={[
                    styles.roleCard,
                    isSelected && styles.roleCardSelected,
                  ]}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: isSelected }}
                  accessibilityLabel={`${item.title} role`}>
                  {/* Avatar Icon */}
                  <View
                    style={[
                      styles.avatarContainer,
                      isSelected && styles.avatarContainerSelected,
                    ]}>
                    {item.icon(isSelected)}
                  </View>

                  {/* Title and Description */}
                  <View style={styles.textContainer}>
                    <Text
                      style={[
                        styles.roleTitle,
                        isSelected && styles.roleTitleSelected,
                      ]}>
                      {item.title}
                    </Text>
                    <Text style={styles.roleDescription}>
                      {item.description}
                    </Text>
                  </View>

                  {/* Selected Checkmark Badge */}
                  {isSelected && (
                    <View style={styles.checkBadge}>
                      <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
                        <Path
                          d="M20 6L9 17l-5-5"
                          stroke={colors.textOnPrimary}
                          strokeWidth="3.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </Svg>
                    </View>
                  )}
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Bottom Continue Action */}
        <View style={styles.bottomContainer}>
          <AppButton
            title="Continue"
            rightIcon={
              <MaterialCommunityIcons
                name="arrow-right"
                size={20}
                color={colors.textOnPrimary}
              />
            }
            onPress={handleContinue}
            variant="primary"
            size="large"
            style={styles.continueButton}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default RoleSelectionScreen;
