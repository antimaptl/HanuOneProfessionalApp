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
import BottomNavBar, { BottomNavTab } from '../../../components/ui/Navigation/BottomNavBar';
import { useAppSelector } from '../../../store/hooks';
import { apiClient } from '../../../api/client/apiClient';
import { dashboardApi } from '../../../api/physician/dashboardApi';
import { styles } from './Dashboard.styles';

const DOCTOR_AVATAR = require('../../../assets/images/doctors/doctor_welcome.png');
const HOME_BG = require('../../../assets/images/home/homeBackgroundimge.png');
const PATIENT_PRIYA = require('../../../assets/images/patients/patient_priya.jpg');
const PATIENT_ROHIT = require('../../../assets/images/patients/patient_rahul.jpg');

interface DashboardScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
  };
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  navigation,
}) => {
  const doctor = useAppSelector((state) => state.auth.doctor);
  const subscription = useAppSelector((state) => state.subscription);
  const unreadCount = useAppSelector((state) => state.notification?.unreadCount ?? 2);

  const [counters, setCounters] = useState({
    opdVisits: 12,
    onlineConsults: 3,
    followUps: 2,
    admissions: 2,
    todayEarnings: 18500,
  });

  useEffect(() => {
    // Fetch live dashboard summary from API
    dashboardApi
      .getDashboardSummary()
      .then((res: any) => {
        const payload = res.data || res.summary || {};
        const countersData = payload.counters || payload;
        if (countersData) {
          setCounters((prev) => ({
            opdVisits: countersData.opd_today ?? countersData.opdVisits ?? prev.opdVisits,
            onlineConsults: countersData.online_consultations_today ?? countersData.onlineConsults ?? prev.onlineConsults,
            followUps: countersData.follow_ups_today ?? countersData.followUps ?? prev.followUps,
            admissions: countersData.admitted_patients ?? countersData.admissions ?? prev.admissions,
            todayEarnings: countersData.todays_fees ?? countersData.todayEarnings ?? prev.todayEarnings,
          }));
        }
      })
      .catch((err: any) => {
        console.warn('[Dashboard] Summary fetch error:', err);
      });
  }, []);

  const handleTabPress = (tab: BottomNavTab) => {
    if (tab === 'Home') {
      // Already on Home
    } else if (tab === 'Appointments') {
      navigation.navigate('Appointments');
    } else if (tab === 'Patients') {
      navigation.navigate('PatientList');
    } else if (tab === 'Earnings') {
      navigation.navigate('Earnings');
    } else if (tab === 'Profile') {
      navigation.navigate('MyProfile');
    }
  };

  const doctorDisplayName = doctor?.fullName || 'Dr. Mohammed Kaif';
  const doctorSpecialty = `${doctor?.specialization || 'General Physician'} • ${doctor?.registrationNumber || 'MP-45236'}`;
  const planName = subscription?.details?.planName || 'Professional Plan';
  const planValidUntil = subscription?.details?.renewalDate || 'Valid till 28 Feb 2027';

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* Blurred background subtle decoration */}
      <Image
        source={HOME_BG}
        style={styles.backgroundImage}
        resizeMode="cover"
        blurRadius={25}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Top App Bar with HanuONE Doctor CRM brand, Bell icon, Profile avatar */}
        <View style={styles.topBar}>
          <View style={styles.brandCol}>
            <Text style={styles.brandText}>HanuONE</Text>
            <Text style={styles.brandSubText}>Doctor CRM</Text>
          </View>

          <View style={styles.topBarActions}>
            <Pressable
              style={styles.bellBtn}
              onPress={() => navigation.navigate('Notifications')}
              accessibilityRole="button"
              accessibilityLabel="Notifications">
              <MaterialCommunityIcons
                name="bell-outline"
                size={22}
                color={colors.primary}
              />
              {unreadCount > 0 && (
                <View style={styles.bellBadge}>
                  <Text style={styles.bellBadgeText}>{unreadCount}</Text>
                </View>
              )}
            </Pressable>

            <Pressable
              style={styles.topProfileAvatarBtn}
              onPress={() => navigation.navigate('MyProfile')}
              accessibilityRole="button"
              accessibilityLabel="View Doctor Profile">
              <Image source={DOCTOR_AVATAR} style={styles.topProfileAvatar} />
              <View style={styles.onlineDot} />
            </Pressable>
          </View>
        </View>

        {/* Doctor Profile Header Card */}
        <Pressable
          style={styles.doctorProfileCard}
          onPress={() => navigation.navigate('MyProfile')}
          accessibilityRole="button">
          <View style={styles.doctorProfileAvatarWrap}>
            <Image source={DOCTOR_AVATAR} style={styles.doctorProfileAvatar} />
            <View style={styles.onlineDot} />
          </View>

          <View style={styles.doctorProfileInfo}>
            <Text style={styles.doctorGreeting}>Good Morning,</Text>
            <Text style={styles.doctorName}>{doctorDisplayName}</Text>
            <View style={styles.doctorSpecialtyRow}>
              <Text style={styles.doctorSpecialtyText}>{doctorSpecialty}</Text>
              <MaterialCommunityIcons
                name="chevron-right"
                size={16}
                color={colors.primary}
              />
            </View>
          </View>
        </Pressable>

        {/* CRM Subscription Card */}
        <Pressable
          style={styles.subscriptionCard}
          onPress={() => navigation.navigate('SubscriptionDetails')}
          accessibilityRole="button"
          accessibilityLabel="CRM Subscription Details">
          <View style={styles.subscriptionLeft}>
            <View style={styles.crownIconBox}>
              <MaterialCommunityIcons
                name="crown"
                size={24}
                color="#FBBF24"
              />
            </View>
            <View>
              <Text style={styles.subscriptionTitle}>CRM Subscription</Text>
              <Text style={styles.subscriptionPlanName}>{planName}</Text>
              <Text style={styles.subscriptionValidity}>
                {planValidUntil.includes('Valid') ? planValidUntil : `Valid till ${planValidUntil}`}
              </Text>
            </View>
          </View>

          <View style={styles.subscriptionRight}>
            <View style={styles.activeBadge}>
              <Text style={styles.activeBadgeText}>Active</Text>
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color="rgba(255, 255, 255, 0.7)"
            />
          </View>
        </Pressable>

        {/* 6 Quick Actions Grid (3x2) */}
        <View style={styles.quickActionsGrid}>
          {/* Action 1: New OPD Visit */}
          <Pressable
            style={styles.quickActionCard}
            onPress={() => navigation.navigate('StartConsultation')}
            accessibilityRole="button">
            <View
              style={[
                styles.quickActionIconBox,
                { backgroundColor: '#CCFBF1' },
              ]}>
              <MaterialCommunityIcons
                name="calendar-plus"
                size={24}
                color="#0D9488"
              />
            </View>
            <Text style={styles.quickActionLabel}>New OPD Visit</Text>
          </Pressable>

          {/* Action 2: Patient Search */}
          <Pressable
            style={styles.quickActionCard}
            onPress={() => navigation.navigate('PatientSearch')}
            accessibilityRole="button">
            <View
              style={[
                styles.quickActionIconBox,
                { backgroundColor: '#E0F2FE' },
              ]}>
              <MaterialCommunityIcons
                name="account-search-outline"
                size={24}
                color="#0284C7"
              />
            </View>
            <Text style={styles.quickActionLabel}>Patient Search</Text>
          </Pressable>

          {/* Action 3: Add Patient */}
          <Pressable
            style={styles.quickActionCard}
            onPress={() => navigation.navigate('AddPatient')}
            accessibilityRole="button">
            <View
              style={[
                styles.quickActionIconBox,
                { backgroundColor: '#DCFCE7' },
              ]}>
              <MaterialCommunityIcons
                name="account-plus-outline"
                size={24}
                color="#16A34A"
              />
            </View>
            <Text style={styles.quickActionLabel}>Add Patient</Text>
          </Pressable>

          {/* Action 4: Today's Schedule */}
          <Pressable
            style={styles.quickActionCard}
            onPress={() => navigation.navigate('Appointments')}
            accessibilityRole="button">
            <View
              style={[
                styles.quickActionIconBox,
                { backgroundColor: '#EEF2FF' },
              ]}>
              <MaterialCommunityIcons
                name="calendar-clock-outline"
                size={24}
                color="#4F46E5"
              />
            </View>
            <Text style={styles.quickActionLabel}>Today's Schedule</Text>
          </Pressable>

          {/* Action 5: Admissions */}
          <Pressable
            style={styles.quickActionCard}
            onPress={() => navigation.navigate('ActivePatient')}
            accessibilityRole="button">
            <View
              style={[
                styles.quickActionIconBox,
                { backgroundColor: '#F3E8FF' },
              ]}>
              <MaterialCommunityIcons
                name="bed-outline"
                size={24}
                color="#9333EA"
              />
            </View>
            <Text style={styles.quickActionLabel}>Admissions</Text>
          </Pressable>

          {/* Action 6: Earnings */}
          <Pressable
            style={styles.quickActionCard}
            onPress={() => navigation.navigate('Earnings')}
            accessibilityRole="button">
            <View
              style={[
                styles.quickActionIconBox,
                { backgroundColor: '#FEF3C7' },
              ]}>
              <MaterialCommunityIcons
                name="chart-bar"
                size={24}
                color="#D97706"
              />
            </View>
            <Text style={styles.quickActionLabel}>Earnings</Text>
          </Pressable>

          {/* Action 7: Marketplace */}
          <Pressable
            style={styles.quickActionCard}
            onPress={() => navigation.navigate('MarketplaceCatalog')}
            accessibilityRole="button">
            <View
              style={[
                styles.quickActionIconBox,
                { backgroundColor: '#E6F7F5' },
              ]}>
              <MaterialCommunityIcons
                name="briefcase-outline"
                size={24}
                color="#005953"
              />
            </View>
            <Text style={styles.quickActionLabel}>Marketplace</Text>
          </Pressable>

          {/* Action 8: Admin Operations & Audit */}
          <Pressable
            style={styles.quickActionCard}
            onPress={() => navigation.navigate('AdminConsole')}
            accessibilityRole="button">
            <View
              style={[
                styles.quickActionIconBox,
                { backgroundColor: '#FEE2E2' },
              ]}>
              <MaterialCommunityIcons
                name="shield-crown-outline"
                size={24}
                color="#DC2626"
              />
            </View>
            <Text style={styles.quickActionLabel}>Admin Console</Text>
          </Pressable>
        </View>

        {/* Today's Overview Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today's Overview</Text>
          <Pressable
            style={styles.viewAllBtn}
            onPress={() => navigation.navigate('Appointments')}
            accessibilityRole="button">
            <Text style={styles.viewAllText}>View All</Text>
            <MaterialCommunityIcons
              name="chevron-right"
              size={16}
              color={colors.primary}
            />
          </Pressable>
        </View>

        {/* Today's Overview 2x2 Grid */}
        <View style={styles.overviewGrid}>
          <Pressable
            style={styles.overviewCard}
            onPress={() => navigation.navigate('Appointments')}>
            <View
              style={[
                styles.overviewIconBox,
                { backgroundColor: '#E0F2FE' },
              ]}>
              <MaterialCommunityIcons
                name="account-group"
                size={22}
                color="#0284C7"
              />
            </View>
            <View>
              <Text style={styles.overviewVal}>{counters.opdVisits}</Text>
              <Text style={styles.overviewLabel}>OPD Patients</Text>
            </View>
          </Pressable>

          <Pressable
            style={styles.overviewCard}
            onPress={() => navigation.navigate('Appointments')}>
            <View
              style={[
                styles.overviewIconBox,
                { backgroundColor: '#EEF2FF' },
              ]}>
              <MaterialCommunityIcons
                name="video-outline"
                size={22}
                color="#4F46E5"
              />
            </View>
            <View>
              <Text style={styles.overviewVal}>{counters.onlineConsults}</Text>
              <Text style={styles.overviewLabel}>Online Consults</Text>
            </View>
          </Pressable>

          <Pressable
            style={styles.overviewCard}
            onPress={() => navigation.navigate('AdmitPatient')}>
            <View
              style={[
                styles.overviewIconBox,
                { backgroundColor: '#F3E8FF' },
              ]}>
              <MaterialCommunityIcons
                name="bed-outline"
                size={22}
                color="#9333EA"
              />
            </View>
            <View>
              <Text style={styles.overviewVal}>{counters.admissions}</Text>
              <Text style={styles.overviewLabel}>Admitted Patients</Text>
            </View>
          </Pressable>

          <Pressable
            style={styles.overviewCard}
            onPress={() => navigation.navigate('Earnings')}>
            <View
              style={[
                styles.overviewIconBox,
                { backgroundColor: '#DCFCE7' },
              ]}>
              <MaterialCommunityIcons
                name="currency-inr"
                size={22}
                color="#16A34A"
              />
            </View>
            <View>
              <Text style={styles.overviewVal}>
                ₹{counters.todayEarnings.toLocaleString('en-IN')}
              </Text>
              <Text style={styles.overviewLabel}>Today's Earnings</Text>
            </View>
          </Pressable>
        </View>

        {/* Upcoming Appointments Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming Appointments</Text>
          <Pressable
            style={styles.viewAllBtn}
            onPress={() => navigation.navigate('Appointments')}
            accessibilityRole="button">
            <Text style={styles.viewAllText}>View All</Text>
            <MaterialCommunityIcons
              name="chevron-right"
              size={16}
              color={colors.primary}
            />
          </Pressable>
        </View>

        {/* Upcoming Appointments List */}
        <View style={styles.appointmentsList}>
          {/* Card 1: Priya Sharma */}
          <Pressable
            style={styles.appointmentCard}
            onPress={() =>
              navigation.navigate('PatientProfile', {
                patientId: 'PAT-001245',
                patientName: 'Priya Sharma',
              })
            }
            accessibilityRole="button">
            <View style={styles.appointmentTimeBox}>
              <Text style={styles.appointmentTimeText}>10:00 AM</Text>
            </View>
            <Image source={PATIENT_PRIYA} style={styles.appointmentAvatar} />
            <View style={styles.appointmentContent}>
              <Text style={styles.appointmentName}>Priya Sharma</Text>
              <Text style={styles.appointmentDetail}>
                Follow-up • OPD • Sharma Clinic
              </Text>
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color="#94A3B8"
            />
          </Pressable>

          {/* Card 2: Rohit Verma */}
          <Pressable
            style={styles.appointmentCard}
            onPress={() =>
              navigation.navigate('PatientProfile', {
                patientId: 'PAT-002341',
                patientName: 'Rohit Verma',
              })
            }
            accessibilityRole="button">
            <View style={styles.appointmentTimeBox}>
              <Text style={styles.appointmentTimeText}>11:30 AM</Text>
            </View>
            <Image source={PATIENT_ROHIT} style={styles.appointmentAvatar} />
            <View style={styles.appointmentContent}>
              <Text style={styles.appointmentName}>Rohit Verma</Text>
              <Text style={styles.appointmentDetail}>
                Consultation • Online • Video Call
              </Text>
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color="#94A3B8"
            />
          </Pressable>
        </View>

        {/* Complete Follow-ups Banner Card */}
        <View style={styles.followupBanner}>
          <View style={styles.followupLeft}>
            <View style={styles.followupIconBox}>
              <MaterialCommunityIcons
                name="clipboard-check-outline"
                size={22}
                color="#2563EB"
              />
            </View>
            <View>
              <Text style={styles.followupTitle}>
                Complete Today's Follow-ups
              </Text>
              <Text style={styles.followupSub}>
                2 patients pending for clinical review
              </Text>
            </View>
          </View>
          <Pressable
            style={styles.followupBtn}
            onPress={() => navigation.navigate('Appointments')}
            accessibilityRole="button">
            <Text style={styles.followupBtnText}>View Follow-ups</Text>
            <MaterialCommunityIcons
              name="arrow-right"
              size={14}
              color={colors.white}
            />
          </Pressable>
        </View>
      </ScrollView>

      {/* Persistent Bottom Tab Bar */}
      <BottomNavBar activeTab="Home" onTabPress={handleTabPress} />
    </SafeAreaView>
  );
};

export default DashboardScreen;
