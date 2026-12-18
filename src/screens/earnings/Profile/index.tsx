import React, { useEffect, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../theme/colors';
import AppHeader from '../../../components/ui/Header/AppHeader';
import BottomNavBar, {
  BottomNavTab,
} from '../../../components/ui/Navigation/BottomNavBar';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { setDoctorProfile, logout, DoctorUser } from '../../../store/auth/authSlice';
import { profileApi } from '../../../api/physician/profileApi';
import { authApi } from '../../../api/auth/authApi';
import { storageService } from '../../../services/storage/storageService';
import { ConfirmationModal } from '../../../components/ui/Modal/ConfirmationModal';
import { styles } from './Profile.styles';

const DOCTOR_AVATAR = require('../../../assets/images/doctors/doctor_welcome.png');

interface ProfileScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
    reset?: (state: any) => void;
  };
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const doctor = useAppSelector((state) => state.auth.doctor);
  const [loading, setLoading] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    // Fetch live profile from GET /physician/profile
    setLoading(true);
    profileApi
      .getProfile()
      .then((res: any) => {
        const payload = res?.data || res;
        if (payload) {
          const profile: DoctorUser = {
            id: payload.doctor_id || doctor?.id || 'DOC-10294',
            fullName: payload.full_name || payload.fullName || doctor?.fullName || 'Dr. Mohammed Kaif',
            email: payload.email || doctor?.email || 'kaif.doctor@hanuone.com',
            mobile: payload.mobile || doctor?.mobile || '+91 98765 43210',
            specialization: payload.specialization || doctor?.specialization || 'General Physician',
            qualification: payload.qualifications || payload.qualification || doctor?.qualification || 'MBBS, MD',
            registrationNumber:
              payload.registration?.registration_number ||
              payload.registrationNumber ||
              doctor?.registrationNumber ||
              'MP-45236',
            registrationState:
              payload.registration?.state_council ||
              payload.registrationState ||
              doctor?.registrationState ||
              'Madhya Pradesh',
            yearsOfExperience:
              payload.years_of_experience || doctor?.yearsOfExperience || 8,
            about: payload.bio || payload.about || doctor?.about || 'General physician with focus on preventive care and lifestyle disease management.',
            isVerified: payload.verification_status === 'VERIFIED' || (doctor?.isVerified ?? true),
            verificationStatus: (payload.verification_status as any) || doctor?.verificationStatus || 'VERIFIED',
            activePracticeLocation:
              payload.practice_location || doctor?.activePracticeLocation || 'City Care Hospital Indore, MP',
          };
          dispatch(setDoctorProfile(profile));
        }
      })
      .catch((err) => {
        console.warn('[ProfileScreen] getProfile fetch error:', err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [dispatch]);

  const handleTabPress = (tab: BottomNavTab) => {
    if (tab === 'Home') {
      navigation.navigate('Dashboard');
    } else if (tab === 'Appointments') {
      navigation.navigate('Appointments');
    } else if (tab === 'Patients') {
      navigation.navigate('PatientSearch');
    } else if (tab === 'Earnings') {
      navigation.navigate('Earnings');
    } else if (tab === 'Profile') {
      // Already on Profile
    }
  };

  const handleLogoutConfirm = async () => {
    setIsLoggingOut(true);
    try {
      // 1. Backend Logout API call (POST /api/v1/auth/logout)
      await authApi.logout(false);
    } catch (err) {
      console.warn('[ProfileScreen] Backend logout call warning:', err);
    } finally {
      try {
        // 2. Clear tokens and doctor profile from AsyncStorage
        await storageService.clearAuth();
        // 3. Clear auth state in Redux
        dispatch(logout());
      } catch (e) {
        console.error('[ProfileScreen] Local storage clear error:', e);
      }
      setIsLoggingOut(false);
      setShowLogoutModal(false);

      // 4. Reset navigation stack to Login screen
      if (navigation.reset) {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
      } else {
        navigation.navigate('Login');
      }
    }
  };

  const doctorDisplayName = doctor?.fullName || 'Dr. Mohammed Kaif';
  const doctorSpecialty = doctor?.specialization || 'General Physician';
  const doctorExperience = doctor?.yearsOfExperience || 8;
  const isVerified = doctor?.isVerified ?? true;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* Central Reusable Header with Edit Button */}
      <AppHeader
        title="My Profile"
        showBack={false}
        rightActions={
          <Pressable
            hitSlop={8}
            onPress={() => navigation.navigate('ProfessionalProfile')}
            accessibilityRole="button"
            accessibilityLabel="Edit profile">
            <Text style={styles.editBtnText}>Edit</Text>
          </Pressable>
        }
      />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Hero Doctor Card */}
        <View style={styles.heroCard}>
          <View style={styles.avatarBox}>
            <Image source={DOCTOR_AVATAR} style={styles.avatarImage} />
            <Pressable
              style={styles.cameraBadge}
              onPress={() => navigation.navigate('ProfessionalProfile')}
              accessibilityRole="button"
              accessibilityLabel="Change Photo">
              <MaterialCommunityIcons
                name="camera"
                size={13}
                color={colors.white}
              />
            </Pressable>
          </View>

          <View style={styles.nameRow}>
            <Text style={styles.doctorName}>{doctorDisplayName}</Text>
            {isVerified && (
              <View style={styles.verifiedTag}>
                <MaterialCommunityIcons
                  name="check-bold"
                  size={10}
                  color={colors.tagConfirmedText}
                />
                <Text style={styles.verifiedTagText}>Verified</Text>
              </View>
            )}
          </View>

          <Text style={styles.specializationText}>{doctorSpecialty}</Text>

          <View style={styles.ratingRow}>
            <MaterialCommunityIcons
              name="star"
              size={14}
              color={colors.warningDark}
            />
            <Text style={styles.ratingText}>4.8</Text>
            <Text style={styles.reviewsText}>(124 Reviews)</Text>
          </View>
        </View>

        {/* 3 Quick Highlights */}
        <View style={styles.highlightsRow}>
          <View style={styles.highlightBox}>
            <MaterialCommunityIcons
              name="medal-outline"
              size={18}
              color={colors.primary}
            />
            <Text style={styles.highlightLabel}>{doctorExperience}+ Years{"\n"}Experience</Text>
          </View>

          <View style={styles.highlightBox}>
            <MaterialCommunityIcons
              name="account-group-outline"
              size={18}
              color={colors.primary}
            />
            <Text style={styles.highlightLabel}>250+{"\n"}Patients</Text>
          </View>

          <View style={styles.highlightBox}>
            <MaterialCommunityIcons
              name="hospital-building"
              size={18}
              color={colors.primary}
            />
            <Text style={styles.highlightLabel}>
              {doctor?.activePracticeLocation || 'City Care Hospital\nIndore, MP'}
            </Text>
          </View>
        </View>

        {/* Menu Items List */}
        <View style={styles.menuGroup}>
          <Pressable
            style={styles.menuItem}
            onPress={() => navigation.navigate('ProfessionalProfile')}
            accessibilityRole="button">
            <View style={styles.menuIconBox}>
              <MaterialCommunityIcons
                name="account-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.menuTextCol}>
              <Text style={styles.menuTitle}>Personal Information</Text>
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color={colors.textMuted}
            />
          </Pressable>

          <Pressable
            style={styles.menuItem}
            onPress={() => navigation.navigate('SpecializationQualification')}
            accessibilityRole="button">
            <View style={styles.menuIconBox}>
              <MaterialCommunityIcons
                name="certificate-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.menuTextCol}>
              <Text style={styles.menuTitle}>Professional Details</Text>
              <Text style={styles.menuSubtitle}>
                Specialization, Qualifications, Registration
              </Text>
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color={colors.textMuted}
            />
          </Pressable>

          <Pressable
            style={styles.menuItem}
            onPress={() => navigation.navigate('Locations')}
            accessibilityRole="button">
            <View style={styles.menuIconBox}>
              <MaterialCommunityIcons
                name="map-marker-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.menuTextCol}>
              <Text style={styles.menuTitle}>Practice Locations</Text>
              <Text style={styles.menuSubtitle}>
                Clinics, Hospitals, Visiting Locations
              </Text>
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color={colors.textMuted}
            />
          </Pressable>

          <Pressable
            style={styles.menuItem}
            onPress={() => navigation.navigate('CRMPlanSelection')}
            accessibilityRole="button">
            <View style={styles.menuIconBox}>
              <MaterialCommunityIcons
                name="cash-multiple"
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.menuTextCol}>
              <Text style={styles.menuTitle}>Consultation Modes & Fees</Text>
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color={colors.textMuted}
            />
          </Pressable>

          <Pressable
            style={styles.menuItem}
            onPress={() => navigation.navigate('UploadDocuments')}
            accessibilityRole="button">
            <View style={styles.menuIconBox}>
              <MaterialCommunityIcons
                name="file-document-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.menuTextCol}>
              <Text style={styles.menuTitle}>Documents</Text>
              <Text style={styles.menuSubtitle}>
                Certificates, Licenses, ID Proofs
              </Text>
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color={colors.textMuted}
            />
          </Pressable>

          <Pressable
            style={styles.menuItem}
            onPress={() => navigation.navigate('Settlements')}
            accessibilityRole="button">
            <View style={styles.menuIconBox}>
              <MaterialCommunityIcons
                name="bank-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.menuTextCol}>
              <Text style={styles.menuTitle}>Bank & Payout Details</Text>
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color={colors.textMuted}
            />
          </Pressable>

          <Pressable
            style={styles.menuItem}
            onPress={() => navigation.navigate('SetSchedule')}
            accessibilityRole="button">
            <View style={styles.menuIconBox}>
              <MaterialCommunityIcons
                name="calendar-clock-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.menuTextCol}>
              <Text style={styles.menuTitle}>Availability & Schedule</Text>
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color={colors.textMuted}
            />
          </Pressable>

          <Pressable
            style={styles.menuItem}
            onPress={() => navigation.navigate('SubscriptionDetails')}
            accessibilityRole="button">
            <View style={styles.menuIconBox}>
              <MaterialCommunityIcons
                name="credit-card-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.menuTextCol}>
              <Text style={styles.menuTitle}>Subscription Plan</Text>
              <Text style={styles.menuSubtitle}>
                Professional Plan • ₹1,999/month
              </Text>
            </View>
            <View style={styles.activeBadge}>
              <Text style={styles.activeBadgeText}>Active</Text>
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color={colors.textMuted}
            />
          </Pressable>

          <Pressable style={styles.menuItem} accessibilityRole="button">
            <View style={styles.menuIconBox}>
              <MaterialCommunityIcons
                name="star-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.menuTextCol}>
              <Text style={styles.menuTitle}>Ratings & Reviews</Text>
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color={colors.textMuted}
            />
          </Pressable>

          <Pressable style={styles.menuItem} accessibilityRole="button">
            <View style={styles.menuIconBox}>
              <MaterialCommunityIcons
                name="translate"
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.menuTextCol}>
              <Text style={styles.menuTitle}>Languages</Text>
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color={colors.textMuted}
            />
          </Pressable>

          <Pressable
            style={[styles.menuItem, styles.menuItemLast]}
            onPress={() => navigation.navigate('Settings')}
            accessibilityRole="button">
            <View style={styles.menuIconBox}>
              <MaterialCommunityIcons
                name="shield-lock-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.menuTextCol}>
              <Text style={styles.menuTitle}>Privacy & Permissions</Text>
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color={colors.textMuted}
            />
          </Pressable>
        </View>

        {/* Log Out Button */}
        <Pressable
          style={styles.logoutButton}
          onPress={() => setShowLogoutModal(true)}
          accessibilityRole="button"
          accessibilityLabel="Log Out">
          <MaterialCommunityIcons
            name="logout"
            size={18}
            color={colors.error}
          />
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>
      </ScrollView>

      {/* Confirmation Modal */}
      <ConfirmationModal
        visible={showLogoutModal}
        title="Log Out"
        message="Are you sure you want to log out of your Doctor CRM account?"
        icon="logout"
        confirmText="Log Out"
        cancelText="Cancel"
        confirmVariant="danger"
        loading={isLoggingOut}
        onConfirm={handleLogoutConfirm}
        onCancel={() => setShowLogoutModal(false)}
      />

      {/* Persistent Bottom Tab Bar */}
      <BottomNavBar
        activeTab="Profile"
        onTabPress={handleTabPress}
      />
    </SafeAreaView>
  );
};

export default ProfileScreen;
