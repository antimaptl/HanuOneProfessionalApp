import React, { useState } from 'react';
import {
  Alert,
  Image,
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
import { apiClient } from '../../../api/client/apiClient';
import { storageService } from '../../../services/storage/storageService';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { setDoctorProfile } from '../../../store/auth/authSlice';
import { styles } from './ProfessionalProfile.styles';

interface ProfessionalProfileScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
}

export const ProfessionalProfileScreen: React.FC<ProfessionalProfileScreenProps> = ({
  navigation,
}) => {
  const dispatch = useAppDispatch();
  const currentDoctor = useAppSelector((state) => state.auth.doctor);

  const [fullName, setFullName] = useState(currentDoctor?.fullName || 'Dr. Mohammed Kaif');
  const [specialization, setSpecialization] = useState(currentDoctor?.specialization || 'General Physician');
  const [qualification, setQualification] = useState(currentDoctor?.qualification || 'MBBS, MD');
  const [registrationNumber, setRegistrationNumber] = useState(
    currentDoctor?.registrationNumber || 'MPMC/2015/123456'
  );
  const [registrationState, setRegistrationState] = useState(
    currentDoctor?.registrationState || 'Madhya Pradesh'
  );
  const [yearsOfExperience, setYearsOfExperience] = useState(
    String(currentDoctor?.yearsOfExperience || 8)
  );
  const [bio, setBio] = useState(
    currentDoctor?.about ||
      'General physician with focus on preventive care, lifestyle management and chronic disease treatment.'
  );
  const [languages, setLanguages] = useState(['English', 'Hindi']);
  const [loading, setLoading] = useState(false);

  const handleRemoveLanguage = (lang: string) => {
    setLanguages(languages.filter((l) => l !== lang));
  };

  const handleAddLanguage = () => {
    const presets = ['Gujarati', 'Marathi', 'Bengali', 'Tamil'];
    const next = presets.find((p) => !languages.includes(p));
    if (next) {
      setLanguages([...languages, next]);
    }
  };

  const handleContinue = async () => {
    setLoading(true);
    try {
      const updatedProfile = {
        id: currentDoctor?.id || 'DOC-10294',
        fullName,
        email: currentDoctor?.email || 'kaif.doctor@hanuone.com',
        mobile: currentDoctor?.mobile || '+91 98765 43210',
        specialization,
        qualification,
        registrationNumber,
        registrationState,
        yearsOfExperience: parseInt(yearsOfExperience, 10) || 8,
        about: bio,
        isVerified: currentDoctor?.isVerified ?? false,
        verificationStatus: currentDoctor?.verificationStatus || 'UNDER_REVIEW',
      };

      // Call API
      await apiClient.put('/doctor/profile', updatedProfile);

      // Persist to storage & store
      await storageService.setDoctorProfile(updatedProfile);
      dispatch(setDoctorProfile(updatedProfile));

      navigation.navigate('SpecializationQualification');
    } catch (e: any) {
      console.error('[ProfessionalProfile] Failed to save profile:', e);
      const errorMsg =
        e.response?.data?.message || e.message || 'Failed to update profile. Please check your network or credentials.';
      Alert.alert('Save Failed', errorMsg);
      // Do not navigate on error
    } finally {
      setLoading(false);
    }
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

        <VerificationStepIndicator currentStep={1} totalSteps={4} />

        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>Your Professional Profile</Text>
          <Text style={styles.subtitle}>
            This information will be used across all your practice locations.
          </Text>
        </View>

        {/* Doctor Avatar with Camera Upload Badge */}
        <View style={styles.avatarContainer}>
          <View style={styles.avatarWrapper}>
            <Image
              source={require('../../../assets/images/doctors/doctor_welcome.png')}
              style={styles.avatarImage}
              resizeMode="cover"
            />
            <Pressable
              style={styles.cameraBadge}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Upload photo">
              <MaterialCommunityIcons
                name="camera-outline"
                size={16}
                color={colors.white}
              />
            </Pressable>
          </View>
        </View>

        {/* Full Name */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Full Name *</Text>
          <View style={styles.textInputWrapper}>
            <TextInput
              value={fullName}
              onChangeText={setFullName}
              placeholder="Dr. Full Name"
              placeholderTextColor={colors.textMuted}
              style={styles.textInput}
              selectionColor={colors.primary}
            />
          </View>
        </View>

        {/* Specialization */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Specialization *</Text>
          <View style={styles.dropdownWrapper}>
            <Text style={styles.dropdownText}>{specialization}</Text>
            <MaterialCommunityIcons
              name="chevron-down"
              size={20}
              color={colors.textSecondary}
            />
          </View>
        </View>

        {/* Qualification */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Qualification *</Text>
          <View style={styles.textInputWrapper}>
            <TextInput
              value={qualification}
              onChangeText={setQualification}
              placeholder="MBBS, MD, MS..."
              placeholderTextColor={colors.textMuted}
              style={styles.textInput}
              selectionColor={colors.primary}
            />
          </View>
        </View>

        {/* Medical Registration No & State */}
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <View style={[styles.fieldGroup, { flex: 1 }]}>
            <Text style={styles.fieldLabel}>Registration No. *</Text>
            <View style={styles.textInputWrapper}>
              <TextInput
                value={registrationNumber}
                onChangeText={setRegistrationNumber}
                placeholder="Registration Number"
                placeholderTextColor={colors.textMuted}
                style={styles.textInput}
                selectionColor={colors.primary}
              />
            </View>
          </View>

          <View style={[styles.fieldGroup, { flex: 1 }]}>
            <Text style={styles.fieldLabel}>Registration State *</Text>
            <View style={styles.dropdownWrapper}>
              <Text style={styles.dropdownText} numberOfLines={1}>
                {registrationState}
              </Text>
              <MaterialCommunityIcons
                name="chevron-down"
                size={18}
                color={colors.textSecondary}
              />
            </View>
          </View>
        </View>

        {/* Years of Experience */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Years of Experience</Text>
          <View style={styles.dropdownWrapper}>
            <Text style={styles.dropdownText}>{yearsOfExperience} years</Text>
            <MaterialCommunityIcons
              name="chevron-down"
              size={20}
              color={colors.textSecondary}
            />
          </View>
        </View>

        {/* Professional Bio */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>About Yourself (Optional)</Text>
          <View style={styles.bioWrapper}>
            <TextInput
              value={bio}
              onChangeText={setBio}
              placeholder="Write a brief professional summary..."
              placeholderTextColor={colors.textMuted}
              multiline
              maxLength={500}
              style={styles.bioInput}
              selectionColor={colors.primary}
            />
            <Text style={styles.charCount}>{bio.length}/500</Text>
          </View>
        </View>

        {/* Languages Spoken */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Languages Spoken</Text>
          <View style={styles.chipsRow}>
            {languages.map((lang) => (
              <View key={lang} style={styles.chip}>
                <Text style={styles.chipText}>{lang}</Text>
                <Pressable
                  onPress={() => handleRemoveLanguage(lang)}
                  hitSlop={6}
                  accessibilityRole="button">
                  <MaterialCommunityIcons
                    name="close"
                    size={14}
                    color={colors.primary}
                  />
                </Pressable>
              </View>
            ))}

            <Pressable
              onPress={handleAddLanguage}
              style={styles.addChipButton}
              accessibilityRole="button">
              <MaterialCommunityIcons
                name="plus"
                size={15}
                color={colors.primary}
              />
              <Text style={styles.addChipText}>Add</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Continue Button */}
      <View style={styles.bottomContainer}>
        <Pressable
          onPress={handleContinue}
          style={styles.continueButton}
          disabled={loading}
          accessibilityRole="button">
          <Text style={styles.continueButtonText}>
            {loading ? 'Saving...' : 'Continue'}
          </Text>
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

export default ProfessionalProfileScreen;
