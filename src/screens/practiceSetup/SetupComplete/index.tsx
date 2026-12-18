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
import { useAppSelector } from '../../../store/hooks';
import { subscriptionApi } from '../../../api/physician/subscriptionApi';
import { storageService } from '../../../services/storage/storageService';
import { styles } from './SetupComplete.styles';

interface SetupCompleteScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    replace: (route: string, params?: object) => void;
  };
}

export const SetupCompleteScreen: React.FC<SetupCompleteScreenProps> = ({
  navigation,
}) => {
  const doctor = useAppSelector((state) => state.auth.doctor);
  const locations = useAppSelector((state) => state.practice.locations);
  const activeLocationId = useAppSelector((state) => state.practice.activeLocationId);
  const selectedPlanId = useAppSelector((state) => state.practice.selectedPlanId);

  const activeLoc =
    locations.find((l) => l.id === activeLocationId) || locations[0];

  const planLabel =
    selectedPlanId === 'plan_enterprise'
      ? 'Enterprise Plan'
      : selectedPlanId === 'plan_essential'
      ? 'Essential Plan'
      : 'Professional Plan';

  const handleGoToDashboard = async () => {
    try {
      await subscriptionApi.completeOnboarding();
    } catch {
      // non-blocking
    }
    const token = await storageService.getAuthToken();
    if (!token) {
      navigation.replace('Login');
    } else {
      navigation.replace('Main');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Celebration Graphic */}
        <View style={styles.celebrationCircle}>
          <MaterialCommunityIcons
            name="check"
            size={46}
            color={colors.primary}
          />
        </View>

        <Text style={styles.title}>Setup Complete!</Text>
        <Text style={styles.subtitle}>
          Your practice is fully configured and ready on HanuONE Doctor CRM.
        </Text>

        {/* Doctor Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.doctorRow}>
            <View style={styles.doctorAvatarBox}>
              <MaterialCommunityIcons
                name="doctor"
                size={26}
                color={colors.primary}
              />
            </View>
            <View>
              <Text style={styles.doctorName}>
                {doctor?.fullName || 'Dr. Mohammed Kaif'}
              </Text>
              <Text style={styles.doctorSub}>
                {doctor?.specialization || 'General Physician'} • {activeLoc?.name || 'Sharma Heart Care Clinic'}
              </Text>
            </View>
          </View>
        </View>

        {/* 5 Setup Checklist Items */}
        <View style={styles.checklistCard}>
          <Text style={styles.checklistTitle}>Onboarding Verification</Text>

          <View style={styles.checkItem}>
            <View style={styles.checkIconBox}>
              <MaterialCommunityIcons
                name="check-circle"
                size={20}
                color={colors.primary}
              />
            </View>
            <View>
              <Text style={styles.checkItemTitle}>Professional Profile</Text>
              <Text style={styles.checkItemSubtitle}>
                {doctor?.qualification || 'MBBS, MD'} • {doctor?.yearsOfExperience || 8} Years Experience
              </Text>
            </View>
          </View>

          <View style={styles.checkItem}>
            <View style={styles.checkIconBox}>
              <MaterialCommunityIcons
                name="clock-check-outline"
                size={20}
                color={colors.primaryLight}
              />
            </View>
            <View>
              <Text style={styles.checkItemTitle}>Medical Council Verification</Text>
              <Text style={styles.checkItemSubtitle}>
                {doctor?.registrationNumber || 'MPMC/2015/123456'} (Under Review)
              </Text>
            </View>
          </View>

          <View style={styles.checkItem}>
            <View style={styles.checkIconBox}>
              <MaterialCommunityIcons
                name="check-circle"
                size={20}
                color={colors.primary}
              />
            </View>
            <View>
              <Text style={styles.checkItemTitle}>CRM Subscription</Text>
              <Text style={styles.checkItemSubtitle}>
                {planLabel} Active • Full Practice Access
              </Text>
            </View>
          </View>

          <View style={styles.checkItem}>
            <View style={styles.checkIconBox}>
              <MaterialCommunityIcons
                name="check-circle"
                size={20}
                color={colors.primary}
              />
            </View>
            <View>
              <Text style={styles.checkItemTitle}>Practice Location</Text>
              <Text style={styles.checkItemSubtitle}>
                {activeLoc?.name || 'Sharma Heart Care Clinic'} (Primary)
              </Text>
            </View>
          </View>

          <View style={styles.checkItem}>
            <View style={styles.checkIconBox}>
              <MaterialCommunityIcons
                name="check-circle"
                size={20}
                color={colors.primary}
              />
            </View>
            <View>
              <Text style={styles.checkItemTitle}>Consultation Schedule</Text>
              <Text style={styles.checkItemSubtitle}>
                Weekly consultation slots configured & ready
              </Text>
            </View>
          </View>
        </View>

        {/* Notice Info Banner */}
        <View style={styles.noticeBanner}>
          <MaterialCommunityIcons
            name="shield-check-outline"
            size={22}
            color={colors.primary}
          />
          <Text style={styles.noticeText}>
            Medical credentials are being verified by HanuONE clinical administration. Clinical record creation and scheduling are active.
          </Text>
        </View>

        {/* Action Button */}
        <Pressable
          style={styles.dashboardButton}
          onPress={handleGoToDashboard}
          accessibilityRole="button">
          <Text style={styles.dashboardButtonText}>Go to Doctor Dashboard</Text>
          <MaterialCommunityIcons
            name="arrow-right"
            size={20}
            color={colors.white}
          />
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SetupCompleteScreen;
