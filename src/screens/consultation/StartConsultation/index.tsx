import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { startEpisode } from '../../../store/consultation/consultationSlice';
import { RootStackParamList } from '../../../navigation/NavigationTypes';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteParams = {
  StartConsultation: {
    patientId?: string;
    patientName?: string;
  };
};

const EPISODE_TYPES = [
  { id: 'OPD_VISIT', title: 'OPD In-Clinic Visit', icon: 'stethoscope', desc: 'Standard face-to-face consultation' },
  { id: 'TELECONSULTATION', title: 'Teleconsultation', icon: 'video', desc: 'Online scheduled video/audio call' },
  { id: 'ADMISSION', title: 'Inpatient Care', icon: 'bed', desc: 'Hospital admission / ward care' },
  { id: 'EMERGENCY', title: 'Emergency Encounter', icon: 'ambulance', desc: 'Urgent acute intervention' },
];

const COMPLAINT_CATEGORIES = [
  'General Medicine',
  'Cardiovascular',
  'Respiratory',
  'Endocrine & Diabetes',
  'Gastrointestinal',
  'Orthopedic',
  'Neurology',
  'Dermatology',
];

const LOCATIONS = [
  { id: 'loc_001', name: 'Sharma Heart Care Clinic', address: 'Banjara Hills, Hyderabad' },
  { id: 'loc_002', name: 'City Healthcare Centre', address: 'Indiranagar, Bangalore' },
];

export const StartConsultationScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProp<RouteParams, 'StartConsultation'>>();
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.consultation);

  const initialPatientId = route.params?.patientId || 'PAT-001245';
  const initialPatientName = route.params?.patientName || 'Priya Sharma';

  const [patientId] = useState<string>(initialPatientId);
  const [patientName] = useState<string>(initialPatientName);
  const [selectedType, setSelectedType] = useState<any>('OPD_VISIT');
  const [selectedLocation, setSelectedLocation] = useState<string>('loc_001');
  const [selectedCategory, setSelectedCategory] = useState<string>('Cardiovascular');
  const [initialNotes, setInitialNotes] = useState<string>('');

  const handleStartEpisode = async () => {
    const res = await dispatch(
      startEpisode({
        patient_id: patientId,
        episode_type: selectedType,
        location_id: selectedLocation,
        chief_complaint_category: selectedCategory,
        notes: initialNotes,
      })
    );

    if (startEpisode.fulfilled.match(res)) {
      const episode = res.payload;
      navigation.navigate('OPDVisitDraft' as any, {
        episodeId: episode.episode_id,
        encounterNumber: episode.encounter_number,
      });
    } else {
      Alert.alert('Initialization Error', (res.payload as string) || 'Could not start clinical episode.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerSubtitle}>SCREEN D24 • CLINICAL CONTEXT</Text>
          <Text style={styles.headerTitle}>Start Care Episode</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Selected Patient Banner */}
        <View style={styles.patientBanner}>
          <View style={styles.patientAvatar}>
            <MaterialCommunityIcons name="account" size={24} color="#005953" />
          </View>
          <View style={styles.patientInfo}>
            <Text style={styles.patientName}>{patientName}</Text>
            <Text style={styles.patientSub}>ID: {patientId} • Female, 32 yrs • Blood: B+</Text>
          </View>
          <View style={styles.verifiedTag}>
            <MaterialCommunityIcons name="shield-check" size={13} color="#00A884" />
            <Text style={styles.verifiedTagText}>Active EHR</Text>
          </View>
        </View>

        {/* 1. Episode Type Selection */}
        <Text style={styles.sectionTitle}>1. Select Encounter Type</Text>
        <View style={styles.typesGrid}>
          {EPISODE_TYPES.map((type) => {
            const isSelected = selectedType === type.id;
            return (
              <TouchableOpacity
                key={type.id}
                style={[styles.typeCard, isSelected && styles.typeCardSelected]}
                onPress={() => setSelectedType(type.id)}
              >
                <View style={[styles.typeIconBox, isSelected && styles.typeIconBoxSelected]}>
                  <MaterialCommunityIcons
                    name={type.icon as any}
                    size={22}
                    color={isSelected ? '#FFFFFF' : '#005953'}
                  />
                </View>
                <Text style={[styles.typeTitle, isSelected && styles.typeTitleSelected]}>
                  {type.title}
                </Text>
                <Text style={styles.typeDesc}>{type.desc}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* 2. Practice Location */}
        <Text style={styles.sectionTitle}>2. Practice Location</Text>
        {LOCATIONS.map((loc) => {
          const isSelected = selectedLocation === loc.id;
          return (
            <TouchableOpacity
              key={loc.id}
              style={[styles.locationCard, isSelected && styles.locationCardSelected]}
              onPress={() => setSelectedLocation(loc.id)}
            >
              <MaterialCommunityIcons
                name={isSelected ? 'radiobox-marked' : 'radiobox-blank'}
                size={22}
                color={isSelected ? '#005953' : '#94A3B8'}
              />
              <View style={styles.locationDetails}>
                <Text style={[styles.locationName, isSelected && styles.locationNameSelected]}>
                  {loc.name}
                </Text>
                <Text style={styles.locationAddress}>{loc.address}</Text>
              </View>
            </TouchableOpacity>
          );
        })}

        {/* 3. Chief Complaint Category */}
        <Text style={styles.sectionTitle}>3. Chief Complaint Category</Text>
        <View style={styles.categoriesWrap}>
          {COMPLAINT_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.catChip, isSelected && styles.catChipSelected]}
                onPress={() => setSelectedCategory(cat)}
              >
                <Text style={[styles.catChipText, isSelected && styles.catChipTextSelected]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* 4. Preliminary Note (Optional) */}
        <Text style={styles.sectionTitle}>4. Initial Triage Note (Optional)</Text>
        <TextInput
          style={styles.notesInput}
          placeholder="Brief presenting complaints or reason for encounter..."
          placeholderTextColor="#94A3B8"
          value={initialNotes}
          onChangeText={setInitialNotes}
          multiline
        />
      </ScrollView>

      {/* Bottom Launch Button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.startBtn}
          onPress={handleStartEpisode}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            <>
              <MaterialCommunityIcons name="play-circle-outline" size={22} color="#FFFFFF" />
              <Text style={styles.startBtnText}>Initialize Encounter (D25)</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    backgroundColor: '#004640',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtn: {
    padding: 8,
    marginRight: 8,
  },
  headerTitleWrap: {
    flex: 1,
  },
  headerSubtitle: {
    fontSize: 10,
    fontWeight: '800',
    color: '#A7F3D0',
    letterSpacing: 0.5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 2,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 90,
  },
  patientBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  patientAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E6F7F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  patientInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  patientSub: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  verifiedTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F7F5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  verifiedTagText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#005953',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 10,
    marginTop: 6,
  },
  typesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 18,
  },
  typeCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  typeCardSelected: {
    backgroundColor: '#F0FDFA',
    borderColor: '#005953',
    borderWidth: 2,
  },
  typeIconBox: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#E6F7F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  typeIconBoxSelected: {
    backgroundColor: '#005953',
  },
  typeTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 2,
  },
  typeTitleSelected: {
    color: '#005953',
  },
  typeDesc: {
    fontSize: 10,
    color: '#64748B',
    lineHeight: 14,
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 10,
    gap: 12,
  },
  locationCardSelected: {
    backgroundColor: '#F0FDFA',
    borderColor: '#005953',
    borderWidth: 1.5,
  },
  locationDetails: {
    flex: 1,
  },
  locationName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
  },
  locationNameSelected: {
    color: '#005953',
  },
  locationAddress: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  categoriesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 18,
  },
  catChip: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  catChipSelected: {
    backgroundColor: '#005953',
    borderColor: '#005953',
  },
  catChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  catChipTextSelected: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  notesInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    padding: 12,
    fontSize: 13,
    color: '#0F172A',
    minHeight: 70,
    textAlignVertical: 'top',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderColor: '#E2E8F0',
    padding: 16,
  },
  startBtn: {
    backgroundColor: '#005953',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 10,
    gap: 8,
  },
  startBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

export default StartConsultationScreen;
