import React from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../theme/colors';
import VerificationStepIndicator from '../components/VerificationStepIndicator';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { updateVerificationStatus } from '../../../store/auth/authSlice';
import { styles } from './ReviewProfile.styles';

interface ReviewItem {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  targetStep: string;
}

interface ReviewProfileScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
}

export const ReviewProfileScreen: React.FC<ReviewProfileScreenProps> = ({
  navigation,
}) => {
  const dispatch = useAppDispatch();
  const doctor = useAppSelector((state) => state.auth.doctor);

  const reviews: ReviewItem[] = [
    {
      id: 'personal',
      title: 'Personal Information',
      subtitle: doctor?.fullName || 'Dr. Mohammed Kaif',
      icon: 'account-outline',
      targetStep: 'ProfessionalProfile',
    },
    {
      id: 'professional',
      title: 'Professional Details',
      subtitle: `${doctor?.specialization || 'General Physician'} • ${doctor?.yearsOfExperience || 8} Years`,
      icon: 'stethoscope',
      targetStep: 'SpecializationQualification',
    },
    {
      id: 'registration',
      title: 'Medical Registration',
      subtitle: `${doctor?.registrationNumber || 'MPMC/2015/123456'} (${doctor?.registrationState || 'Madhya Pradesh'})`,
      icon: 'badge-account-outline',
      targetStep: 'MedicalRegistration',
    },
    {
      id: 'qualification',
      title: 'Qualifications',
      subtitle: 'MBBS, MD (General Medicine)',
      icon: 'certificate-outline',
      targetStep: 'SpecializationQualification',
    },
    {
      id: 'documents',
      title: 'Documents',
      subtitle: '4 Documents Uploaded',
      icon: 'folder-outline',
      targetStep: 'UploadDocuments',
    },
    {
      id: 'contact',
      title: 'Contact Details',
      subtitle: `${doctor?.mobile || '+91 98765 43210'}\n${doctor?.email || 'kaif.doctor@hanuone.com'}`,
      icon: 'card-account-phone-outline',
      targetStep: 'ProfessionalProfile',
    },
  ];

  const handleSubmit = () => {
    dispatch(updateVerificationStatus('UNDER_REVIEW'));
    navigation.navigate('VerificationPending');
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

        <VerificationStepIndicator currentStep={5} totalSteps={5} />

        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>Review Your Profile</Text>
          <Text style={styles.subtitle}>
            Please review your details before submitting.
          </Text>
        </View>

        {/* 6 Summary Cards */}
        <View style={styles.reviewList}>
          {reviews.map((item) => (
            <View key={item.id} style={styles.reviewCard}>
              <View style={styles.iconBox}>
                <MaterialCommunityIcons
                  name={item.icon}
                  size={22}
                  color={colors.primary}
                />
              </View>

              <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
              </View>

              <Pressable
                onPress={() => navigation.navigate(item.targetStep)}
                style={styles.editButton}
                accessibilityRole="button">
                <Text style={styles.editText}>Edit</Text>
              </Pressable>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Submit for Verification Button */}
      <View style={styles.bottomContainer}>
        <Pressable
          onPress={handleSubmit}
          style={styles.submitButton}
          accessibilityRole="button">
          <Text style={styles.submitButtonText}>Submit for Verification</Text>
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

export default ReviewProfileScreen;
