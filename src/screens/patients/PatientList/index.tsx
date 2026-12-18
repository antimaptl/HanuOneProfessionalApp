import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  StatusBar,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../theme/colors';
import BottomNavBar, { BottomNavTab } from '../../../components/ui/Navigation/BottomNavBar';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { Patient, setSelectedPatient, setPatients } from '../../../store/patient/patientSlice';
import { useDebounce } from '../../../hooks/useDebounce';
import { filterByQuery } from '../../../utils/searchHelper';
import { patientsApi } from '../../../api/physician/patientsApi';
import { styles } from './PatientList.styles';

interface PatientListScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
}

type FilterTab = 'All' | 'Recent' | 'Follow-up';

const STATUS_COLOR_MAP: Record<string, { bg: string; text: string }> = {
  'Follow-up Due': { bg: '#DCFCE7', text: '#15803D' },
  OPD: { bg: '#CCFBF1', text: '#0F766E' },
  Admissions: { bg: '#FEE2E2', text: '#B91C1C' },
  Procedure: { bg: '#FEF3C7', text: '#B45309' },
  Discharged: { bg: '#F1F5F9', text: '#64748B' },
};

export const PatientListScreen: React.FC<PatientListScreenProps> = ({
  navigation,
}) => {
  const dispatch = useAppDispatch();
  const patients = useAppSelector((state) => state.patient.patients);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');
  const debouncedQuery = useDebounce(searchQuery, 200);

  React.useEffect(() => {
    let isMounted = true;
    const fetchPatients = async () => {
      try {
        const response = await patientsApi.getPatients();
        const items = response.data?.items || response.data?.patients;
        if (items && Array.isArray(items) && items.length > 0 && isMounted) {
          const mapped: Patient[] = items.map((p: any) => ({
            id: p.patient_id || p.id,
            fullName: p.display_name || p.full_name || p.name || 'Patient',
            age: p.age || 30,
            gender: p.gender || 'Female',
            mobile: p.mobile || p.phone || '',
            email: p.email || '',
            dob: p.dob || p.date_of_birth || '',
            bloodGroup: p.blood_group || 'B+',
            status: p.status || (p.relationship_type === 'PRIMARY' ? 'OPD' : 'Follow-up Due'),
            hasConsent: p.has_consent ?? true,
            lastVisit: p.last_visit_at ? new Date(p.last_visit_at).toLocaleDateString() : '15 Oct 2026',
          }));
          dispatch(setPatients(mapped));
        }
      } catch (err) {
        // Fallback to local Redux patients
      }
    };
    fetchPatients();
    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  const filteredPatients = useMemo(() => {
    let result = [...patients];

    if (activeFilter === 'Follow-up') {
      result = result.filter((p) => p.status === 'Follow-up Due');
    } else if (activeFilter === 'Recent') {
      result = result.slice(0, 4); // Most recent patients
    }

    if (debouncedQuery.trim()) {
      result = filterByQuery(result, debouncedQuery, [
        'fullName',
        'id',
        'mobile',
        'status',
        'gender',
        (p: Patient) => `${p.age} years`,
      ]);
    }

    return result;
  }, [patients, activeFilter, debouncedQuery]);

  const handlePatientPress = (patient: Patient) => {
    dispatch(setSelectedPatient(patient));
    navigation.navigate('PatientProfile', {
      patientId: patient.id,
      patientName: patient.fullName,
    });
  };

  const handleTabPress = (tab: BottomNavTab) => {
    if (tab === 'Home') {
      navigation.navigate('Dashboard');
    } else if (tab === 'Appointments') {
      navigation.navigate('Appointments');
    } else if (tab === 'Patients') {
      // Already on PatientList
    } else if (tab === 'Earnings') {
      navigation.navigate('Earnings');
    } else if (tab === 'Profile') {
      navigation.navigate('MyProfile');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <View style={[styles.headerTopRow, { justifyContent: 'space-between' }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Pressable
              style={styles.backBtn}
              onPress={() => navigation.navigate('Dashboard')}
              accessibilityRole="button"
              accessibilityLabel="Back">
              <MaterialCommunityIcons
                name="arrow-left"
                size={20}
                color="#0F172A"
              />
            </Pressable>
            <Text style={styles.headerTitle}>My Patients</Text>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Pressable
              style={styles.backBtn}
              onPress={() => navigation.navigate('FollowUpList')}
              accessibilityRole="button"
              accessibilityLabel="Follow-ups & Reminders">
              <MaterialCommunityIcons
                name="calendar-clock-outline"
                size={20}
                color="#00594C"
              />
            </Pressable>
            <Pressable
              style={styles.backBtn}
              onPress={() => navigation.navigate('PatientInvitations')}
              accessibilityRole="button"
              accessibilityLabel="Patient Invitations">
              <MaterialCommunityIcons
                name="email-send-outline"
                size={20}
                color="#00594C"
              />
            </Pressable>
          </View>
        </View>
        <Text style={styles.headerSubtitle}>
          Patients you have treated or have access to.
        </Text>
      </View>

      {/* Search Bar & Filter Button */}
      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <MaterialCommunityIcons
            name="magnify"
            size={20}
            color="#94A3B8"
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search patients..."
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <Pressable
              style={styles.clearSearchBtn}
              onPress={() => setSearchQuery('')}>
              <MaterialCommunityIcons
                name="close-circle"
                size={18}
                color="#94A3B8"
              />
            </Pressable>
          )}
        </View>

        <Pressable
          style={styles.filterBtn}
          onPress={() => navigation.navigate('PatientSearch')}
          accessibilityRole="button"
          accessibilityLabel="Search & Disambiguate">
          <MaterialCommunityIcons
            name="filter-variant"
            size={22}
            color={colors.primary}
          />
        </Pressable>
      </View>

      {/* Filter Pills */}
      <View style={styles.pillsRow}>
        <Pressable
          style={[styles.pill, activeFilter === 'All' && styles.pillActive]}
          onPress={() => setActiveFilter('All')}
          accessibilityRole="button">
          <Text
            style={[
              styles.pillText,
              activeFilter === 'All' && styles.pillTextActive,
            ]}>
            All ({patients.length})
          </Text>
        </Pressable>

        <Pressable
          style={[styles.pill, activeFilter === 'Recent' && styles.pillActive]}
          onPress={() => setActiveFilter('Recent')}
          accessibilityRole="button">
          <Text
            style={[
              styles.pillText,
              activeFilter === 'Recent' && styles.pillTextActive,
            ]}>
            Recent (4)
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.pill,
            activeFilter === 'Follow-up' && styles.pillActive,
          ]}
          onPress={() => setActiveFilter('Follow-up')}
          accessibilityRole="button">
          <Text
            style={[
              styles.pillText,
              activeFilter === 'Follow-up' && styles.pillTextActive,
            ]}>
            Follow-up (
            {patients.filter((p) => p.status === 'Follow-up Due').length})
          </Text>
        </Pressable>
      </View>

      {/* Patient List */}
      <FlatList
        data={filteredPatients}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const statusColors =
            STATUS_COLOR_MAP[item.status] || STATUS_COLOR_MAP.OPD;

          return (
            <Pressable
              style={styles.patientCard}
              onPress={() => handlePatientPress(item)}
              accessibilityRole="button">
              <View style={styles.patientAvatarWrap}>
                {item.avatarUrl ? (
                  <Image
                    source={{ uri: item.avatarUrl }}
                    style={styles.patientAvatar}
                  />
                ) : (
                  <View style={styles.patientAvatarPlaceholder}>
                    <Text style={styles.patientInitials}>
                      {item.fullName.charAt(0)}
                    </Text>
                  </View>
                )}
              </View>

              <View style={styles.patientInfo}>
                <Text style={styles.patientName}>{item.fullName}</Text>
                <Text style={styles.patientDemographics}>
                  {item.age} years • {item.gender}
                </Text>
                <Text style={styles.patientLastVisit}>
                  Last visit: {item.lastVisit || '15 Oct 2026'}
                </Text>
              </View>

              <View style={styles.patientRight}>
                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: statusColors.bg },
                  ]}>
                  <Text
                    style={[
                      styles.statusBadgeText,
                      { color: statusColors.text },
                    ]}>
                    {item.status}
                  </Text>
                </View>

                <Pressable
                  style={styles.menuBtn}
                  onPress={() => handlePatientPress(item)}
                  accessibilityRole="button">
                  <MaterialCommunityIcons
                    name="dots-vertical"
                    size={20}
                    color="#94A3B8"
                  />
                </Pressable>
              </View>
            </Pressable>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <View style={styles.emptyIconCircle}>
              <MaterialCommunityIcons
                name="account-search-outline"
                size={30}
                color="#64748B"
              />
            </View>
            <Text style={styles.emptyTitle}>No Patients Found</Text>
            <Text style={styles.emptySub}>
              {searchQuery
                ? `No patients matching "${searchQuery}"`
                : 'No patients found under this filter.'}
            </Text>
          </View>
        }
      />

      {/* Floating "+ Add / Invite Patient" CTA Button */}
      <View style={styles.bottomBarCta}>
        <Pressable
          style={styles.addPatientBtn}
          onPress={() => navigation.navigate('AddPatient')}
          accessibilityRole="button">
          <MaterialCommunityIcons
            name="account-plus-outline"
            size={20}
            color={colors.white}
          />
          <Text style={styles.addPatientBtnText}>Add / Invite Patient +</Text>
        </Pressable>
      </View>

      {/* Persistent Bottom Tab Bar */}
      <BottomNavBar activeTab="Patients" onTabPress={handleTabPress} />
    </SafeAreaView>
  );
};

export default PatientListScreen;
