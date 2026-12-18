import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../theme/colors';
import VerificationStepIndicator from '../components/VerificationStepIndicator';
import { styles } from './MedicalRegistration.styles';

interface MedicalRegistrationScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
}

export const MedicalRegistrationScreen: React.FC<
  MedicalRegistrationScreenProps
> = ({ navigation }) => {
  const [council, setCouncil] = useState('Medical Council of India');
  const [regNumber, setRegNumber] = useState('MCI123456');
  const [state, setState] = useState('Madhya Pradesh');
  const [regDate, setRegDate] = useState('12 Mar 2015');

  const handleContinue = () => {
    navigation.navigate('UploadDocuments');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />

      {/* Top Header & Step Indicator */}
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Back">
          <MaterialCommunityIcons
            name="chevron-left"
            size={28}
            color={colors.textBrandHigh}
          />
        </Pressable>

        <VerificationStepIndicator currentStep={3} totalSteps={4} />

        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>Medical Registration</Text>
          <Text style={styles.subtitle}>
            Enter your medical council registration details.
          </Text>
        </View>

        {/* Field 1: Medical Council */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>
            Medical Council <Text style={styles.required}>*</Text>
          </Text>
          <Pressable style={styles.dropdownCard} accessibilityRole="button">
            <Text style={styles.dropdownText}>{council}</Text>
            <MaterialCommunityIcons
              name="chevron-down"
              size={22}
              color={colors.textSecondary}
            />
          </Pressable>
        </View>

        {/* Field 2: Registration Number */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>
            Registration Number <Text style={styles.required}>*</Text>
          </Text>
          <View style={styles.inputCard}>
            <TextInput
              value={regNumber}
              onChangeText={setRegNumber}
              placeholder="e.g. MCI123456"
              placeholderTextColor={colors.textMuted}
              autoCapitalize="characters"
              style={styles.textInput}
              selectionColor={colors.primary}
            />
          </View>
        </View>

        {/* Field 3: State */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>
            State <Text style={styles.required}>*</Text>
          </Text>
          <Pressable style={styles.dropdownCard} accessibilityRole="button">
            <Text style={styles.dropdownText}>{state}</Text>
            <MaterialCommunityIcons
              name="chevron-down"
              size={22}
              color={colors.textSecondary}
            />
          </Pressable>
        </View>

        {/* Field 4: Registration Date */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>
            Registration Date <Text style={styles.required}>*</Text>
          </Text>
          <Pressable style={styles.inputCard} accessibilityRole="button">
            <Text style={styles.dropdownText}>{regDate}</Text>
            <MaterialCommunityIcons
              name="calendar-month-outline"
              size={22}
              color={colors.textSecondary}
            />
          </Pressable>
        </View>

        {/* Notice Info Banner */}
        <View style={styles.infoBanner}>
          <View style={styles.infoIconBox}>
            <MaterialCommunityIcons
              name="map-marker"
              size={18}
              color={colors.white}
            />
          </View>
          <Text style={styles.infoText}>
            Your registration details will be verified by our team.
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Continue Button */}
      <View style={styles.bottomContainer}>
        <Pressable
          onPress={handleContinue}
          style={styles.continueButton}
          accessibilityRole="button">
          <Text style={styles.continueButtonText}>Continue</Text>
          <MaterialCommunityIcons
            name="arrow-right"
            size={19}
            color={colors.white}
            style={styles.buttonIcon}
          />
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default MedicalRegistrationScreen;
