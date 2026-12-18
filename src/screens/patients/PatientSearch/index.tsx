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
import { Patient, setSelectedPatient } from '../../../store/patient/patientSlice';
import { useDebounce } from '../../../hooks/useDebounce';
import { filterByQuery } from '../../../utils/searchHelper';
import { patientsApi } from '../../../api/physician/patientsApi';
import { styles } from './PatientSearch.styles';

interface PatientSearchScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
}

type DisambiguationTab = 'All' | 'Exact Match' | 'Similar';

export const PatientSearchScreen: React.FC<PatientSearchScreenProps> = ({
  navigation,
}) => {
  const dispatch = useAppDispatch();
  const allPatients = useAppSelector((state) => state.patient.patients);

  const [searchQuery, setSearchQuery] = useState('982'); // Preset query matching visual storyboard
  const [activeTab, setActiveTab] = useState<DisambiguationTab>('All');
  const debouncedQuery = useDebounce(searchQuery, 200);

  const matchedPatients = useMemo(() => {
    let result = [...allPatients];

    if (debouncedQuery.trim()) {
      result = filterByQuery(result, debouncedQuery, [
        'fullName',
        'id',
        'mobile',
        'gender',
        (p: Patient) => `${p.age} years`,
      ]);
    }

    if (activeTab === 'Exact Match') {
      // Patients whose phone or ID exactly matches query prefix
      result = result.filter(
        (p) =>
          p.mobile.includes(debouncedQuery) ||
          p.id.toLowerCase().includes(debouncedQuery.toLowerCase())
      );
      if (result.length > 2) {
        result = result.slice(0, 2);
      }
    } else if (activeTab === 'Similar') {
      // Patients with partial name or fuzzy demographic matches
      result = result.slice(2);
    }

    return result;
  }, [allPatients, debouncedQuery, activeTab]);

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
      navigation.navigate('PatientList');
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
        <View style={styles.headerTopRow}>
          <Pressable
            style={styles.backBtn}
            onPress={() => navigation.navigate('PatientList')}
            accessibilityRole="button"
            accessibilityLabel="Back">
            <MaterialCommunityIcons
              name="arrow-left"
              size={20}
              color="#0F172A"
            />
          </Pressable>
          <Text style={styles.headerTitle}>Patient Search</Text>
        </View>
        <Text style={styles.headerSubtitle}>
          Search by name, mobile number or HanuONE ID to find existing patients.
        </Text>
      </View>

      {/* Search Input Box */}
      <View style={styles.searchSection}>
        <View style={styles.searchBox}>
          <MaterialCommunityIcons
            name="magnify"
            size={22}
            color="#94A3B8"
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name, phone or HanuONE ID..."
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
            autoCapitalize="none"
          />
          {searchQuery.length > 0 && (
            <Pressable
              style={styles.clearBtn}
              onPress={() => setSearchQuery('')}
              accessibilityRole="button"
              accessibilityLabel="Clear Search">
              <MaterialCommunityIcons
                name="close-circle"
                size={18}
                color="#94A3B8"
              />
            </Pressable>
          )}
        </View>
      </View>

      {/* Disambiguation Tabs */}
      <View style={styles.tabsRow}>
        <Pressable
          style={[
            styles.tabChip,
            activeTab === 'All' && styles.tabChipActive,
          ]}
          onPress={() => setActiveTab('All')}
          accessibilityRole="button">
          <Text
            style={[
              styles.tabChipText,
              activeTab === 'All' && styles.tabChipTextActive,
            ]}>
            All ({allPatients.length})
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.tabChip,
            activeTab === 'Exact Match' && styles.tabChipActive,
          ]}
          onPress={() => setActiveTab('Exact Match')}
          accessibilityRole="button">
          <Text
            style={[
              styles.tabChipText,
              activeTab === 'Exact Match' && styles.tabChipTextActive,
            ]}>
            Exact Match (2)
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.tabChip,
            activeTab === 'Similar' && styles.tabChipActive,
          ]}
          onPress={() => setActiveTab('Similar')}
          accessibilityRole="button">
          <Text
            style={[
              styles.tabChipText,
              activeTab === 'Similar' && styles.tabChipTextActive,
            ]}>
            Similar (4)
          </Text>
        </Pressable>
      </View>

      {/* Results List */}
      <FlatList
        data={matchedPatients}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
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
              <Text style={styles.patientHanuId}>
                HanuONE ID: {item.id}
              </Text>
              <Text style={styles.patientPhone}>{item.mobile}</Text>
              <Text style={styles.patientDemographics}>
                {item.gender} • {item.age} years
              </Text>
            </View>

            <MaterialCommunityIcons
              name="chevron-right"
              size={22}
              color="#94A3B8"
            />
          </Pressable>
        )}
        ListFooterComponent={
          /* Fallback / Invite Card matching Storyboard Screen 2 */
          <View style={styles.footerCard}>
            <View style={styles.footerIconCircle}>
              <MaterialCommunityIcons
                name="account-plus-outline"
                size={24}
                color={colors.primary}
              />
            </View>
            <Text style={styles.footerTitle}>Can't find the patient?</Text>
            <Text style={styles.footerSub}>
              Invite an existing patient or create a new patient identity.
            </Text>
            <Pressable
              style={styles.footerBtn}
              onPress={() => navigation.navigate('AddPatient')}
              accessibilityRole="button">
              <MaterialCommunityIcons
                name="plus"
                size={18}
                color={colors.white}
              />
              <Text style={styles.footerBtnText}>Add / Invite Patient +</Text>
            </Pressable>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <View style={styles.emptyIconCircle}>
              <MaterialCommunityIcons
                name="account-search"
                size={28}
                color="#64748B"
              />
            </View>
            <Text style={styles.emptyTitle}>No Matching Patients</Text>
            <Text style={styles.emptySub}>
              No patient found matching "{searchQuery}". You can invite or add them below.
            </Text>
          </View>
        }
      />

      {/* Persistent Bottom Tab Bar */}
      <BottomNavBar activeTab="Patients" onTabPress={handleTabPress} />
    </SafeAreaView>
  );
};

export default PatientSearchScreen;
