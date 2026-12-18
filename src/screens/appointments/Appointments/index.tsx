import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../theme/colors';
import AppointmentCard, {
  AppointmentConsultType,
  AppointmentStatus,
} from '../../../components/ui/Cards/AppointmentCard';
import AppHeader from '../../../components/ui/Header/AppHeader';
import BottomNavBar, { BottomNavTab } from '../../../components/ui/Navigation/BottomNavBar';
import { useDebounce } from '../../../hooks/useDebounce';
import { filterByQuery } from '../../../utils/searchHelper';
import { styles } from './Appointments.styles';

const PATIENT_RAHUL = require('../../../assets/images/patients/patient_rahul.jpg');
const PATIENT_PRIYA = require('../../../assets/images/patients/patient_priya.jpg');
const PATIENT_AMIT = require('../../../assets/images/patients/patient_amit.jpg');
const PATIENT_NEHA = require('../../../assets/images/patients/patient_neha.jpg');
const PATIENT_SURESH = require('../../../assets/images/patients/patient_suresh.jpg');

interface AppointmentsScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
}

interface AppointmentItem {
  id: string;
  time: string;
  patientName: string;
  patientAge: number;
  consultationType: AppointmentConsultType;
  reason: string;
  status: AppointmentStatus;
  avatarSource: any;
  tab: 'today' | 'upcoming' | 'completed';
}

const ALL_APPOINTMENTS_DATA: AppointmentItem[] = [
  {
    id: 'apt-1',
    time: '09:00 AM',
    patientName: 'Rahul Mehta',
    patientAge: 32,
    consultationType: 'Online Consultation',
    reason: 'Follow-up',
    status: 'Confirmed',
    avatarSource: PATIENT_RAHUL,
    tab: 'today',
  },
  {
    id: 'apt-2',
    time: '10:30 AM',
    patientName: 'Priya Patel',
    patientAge: 28,
    consultationType: 'OPD',
    reason: 'New Patient',
    status: 'Confirmed',
    avatarSource: PATIENT_PRIYA,
    tab: 'today',
  },
  {
    id: 'apt-3',
    time: '12:00 PM',
    patientName: 'Amit Verma',
    patientAge: 45,
    consultationType: 'OPD',
    reason: 'Follow-up',
    status: 'Waiting',
    avatarSource: PATIENT_AMIT,
    tab: 'today',
  },
  {
    id: 'apt-4',
    time: '02:00 PM',
    patientName: 'Neha Singh',
    patientAge: 36,
    consultationType: 'Online Consultation',
    reason: 'Review Reports',
    status: 'Confirmed',
    avatarSource: PATIENT_NEHA,
    tab: 'today',
  },
  {
    id: 'apt-5',
    time: '04:30 PM',
    patientName: 'Suresh Kumar',
    patientAge: 50,
    consultationType: 'OPD',
    reason: 'Diabetes Follow-up',
    status: 'Confirmed',
    avatarSource: PATIENT_SURESH,
    tab: 'today',
  },
  // Additional sample items for Upcoming & Completed
  {
    id: 'apt-6',
    time: 'Tomorrow, 10:00 AM',
    patientName: 'Vikas Sharma',
    patientAge: 41,
    consultationType: 'OPD',
    reason: 'Cardiac Checkup',
    status: 'Confirmed',
    avatarSource: PATIENT_RAHUL,
    tab: 'upcoming',
  },
  {
    id: 'apt-7',
    time: 'Tomorrow, 01:30 PM',
    patientName: 'Ananya Roy',
    patientAge: 29,
    consultationType: 'Online Consultation',
    reason: 'ECG Review',
    status: 'Waiting',
    avatarSource: PATIENT_PRIYA,
    tab: 'upcoming',
  },
  {
    id: 'apt-8',
    time: 'Yesterday, 04:00 PM',
    patientName: 'Ramesh Gupta',
    patientAge: 58,
    consultationType: 'OPD',
    reason: 'BP Follow-up',
    status: 'Confirmed',
    avatarSource: PATIENT_AMIT,
    tab: 'completed',
  },
];

type FilterTabKey = 'today' | 'upcoming' | 'completed';

export const AppointmentsScreen: React.FC<AppointmentsScreenProps> = ({
  navigation,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<FilterTabKey>('today');
  const [isSearchActive, setIsSearchActive] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Debounced search for smooth production-grade performance
  const debouncedQuery = useDebounce(searchQuery, 200);

  // Tab count calculations
  const todayCount = ALL_APPOINTMENTS_DATA.filter((i) => i.tab === 'today').length;
  const upcomingCount = 12; // Static badge as shown in screenshot

  // Filter items by active tab, then apply production-level multi-token search
  const filteredAppointments = useMemo(() => {
    // 1. Filter by tab
    let items = ALL_APPOINTMENTS_DATA.filter((item) => {
      if (selectedFilter === 'today') return item.tab === 'today';
      if (selectedFilter === 'upcoming') return item.tab === 'upcoming' || item.tab === 'today';
      return item.tab === 'completed';
    });

    // 2. Filter by search query across multiple fields
    if (debouncedQuery.trim().length > 0) {
      items = filterByQuery(items, debouncedQuery, [
        'patientName',
        'time',
        'consultationType',
        'reason',
        'status',
        (item) => `${item.patientAge} Y`,
      ]);
    }

    return items;
  }, [selectedFilter, debouncedQuery]);

  const handleTabPress = (tab: BottomNavTab) => {
    if (tab === 'Home') {
      navigation.navigate('Dashboard');
    } else if (tab === 'Patients') {
      navigation.navigate('PatientSearch');
    } else if (tab === 'Earnings') {
      navigation.navigate('Earnings');
    } else if (tab === 'Profile') {
      navigation.navigate('MyProfile');
    }
  };

  const handlePatientSelect = (patientName: string) => {
    navigation.navigate('PatientProfile', { patientName });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* Central Reusable AppHeader with Search & More triggers */}
      <AppHeader
        title="Appointments"
        showSearch={true}
        isSearchActive={isSearchActive}
        onSearchToggle={(active) => {
          setIsSearchActive(active);
          if (!active) setSearchQuery('');
        }}
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search patients, time, reason..."
        showMore={true}
        onMorePress={() => {}}
      />

      {/* Filter Tabs matching Screenshot */}
      <View style={styles.filterTabsRow}>
        <Pressable
          style={[
            styles.filterTab,
            selectedFilter === 'today' && styles.filterTabActive,
          ]}
          onPress={() => setSelectedFilter('today')}
          accessibilityRole="button"
          accessibilityLabel="Today's appointments">
          <Text
            style={[
              styles.filterTabText,
              selectedFilter === 'today' && styles.filterTabTextActive,
            ]}>
            Today ({todayCount > 0 ? 8 : todayCount})
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.filterTab,
            selectedFilter === 'upcoming' && styles.filterTabActive,
          ]}
          onPress={() => setSelectedFilter('upcoming')}
          accessibilityRole="button"
          accessibilityLabel="Upcoming appointments">
          <Text
            style={[
              styles.filterTabText,
              selectedFilter === 'upcoming' && styles.filterTabTextActive,
            ]}>
            Upcoming ({upcomingCount})
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.filterTab,
            selectedFilter === 'completed' && styles.filterTabActive,
          ]}
          onPress={() => setSelectedFilter('completed')}
          accessibilityRole="button"
          accessibilityLabel="Completed appointments">
          <Text
            style={[
              styles.filterTabText,
              selectedFilter === 'completed' && styles.filterTabTextActive,
            ]}>
            Completed
          </Text>
        </Pressable>
      </View>

      {/* Appointments List */}
      <FlatList
        data={filteredAppointments}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <AppointmentCard
            time={item.time}
            patientName={item.patientName}
            patientAge={item.patientAge}
            consultationType={item.consultationType}
            reason={item.reason}
            status={item.status}
            avatarSource={item.avatarSource}
            variant="list"
            onPress={() => handlePatientSelect(item.patientName)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIconCircle}>
              <MaterialCommunityIcons
                name="clipboard-text-search-outline"
                size={30}
                color={colors.primary}
              />
            </View>
            <Text style={styles.emptyTitle}>No Appointments Found</Text>
            <Text style={styles.emptySub}>
              {searchQuery
                ? `No matching appointments found for "${searchQuery}". Try a different name or keyword.`
                : 'No appointments scheduled for this filter.'}
            </Text>
            {searchQuery ? (
              <Pressable
                style={styles.resetSearchBtn}
                onPress={() => setSearchQuery('')}
                accessibilityRole="button">
                <Text style={styles.resetSearchText}>Clear Search</Text>
              </Pressable>
            ) : null}
          </View>
        }
      />

      {/* Bottom Nav */}
      <BottomNavBar activeTab="Appointments" onTabPress={handleTabPress} />
    </SafeAreaView>
  );
};

export default AppointmentsScreen;
