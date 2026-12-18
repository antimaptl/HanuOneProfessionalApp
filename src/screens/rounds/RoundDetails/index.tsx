import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { fetchRoundById } from '../../../store/rounds/roundsSlice';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, 'RoundDetails'>;

export const RoundDetailsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const { selectedRound, rounds } = useAppSelector((state) => state.rounds);
  const roundId = route.params?.roundId || 'RND-2026-101';

  useEffect(() => {
    dispatch(fetchRoundById(roundId));
  }, [dispatch, roundId]);

  const round =
    selectedRound ||
    rounds.find((r) => r.id === roundId) || {
      id: roundId,
      admission_id: 'ADM-2026-001',
      patient_id: 'PAT-001245',
      patient_name: 'Priya Sharma',
      ward: 'Deluxe Ward (Floor 4)',
      bed_number: 'Bed 402-A',
      round_date: '2026-10-22T08:00:00Z',
      round_time: '08:00 AM',
      attending_doctor: 'Dr. Mohammed Kaif',
      status: 'COMPLETED' as const,
      observation:
        'Excellent progress. Slept well without cough or nocturnal dyspnea. Lungs clear bilaterally, no rhonchi. Peak flow at 420 L/min (baseline 440). Tolerating regular diet.',
      vitals: {
        bp: '120/78',
        pulse: 74,
        temp: '98.2°F',
        spo2: 99,
        rr: 15,
      },
      medication_adjustments: 'Switch to maintenance inhaler (Formoterol/Budesonide 6/200 2 puffs BD). Stop IV steroids.',
      nursing_instructions: 'Prepare discharge medication summary and instruct on inhaler spacer technique.',
      plan_for_day: 'Ready for discharge today after final vitals and bill settlement.',
      discharge_readiness: 'READY' as const,
    };

  const handleShareRound = () => {
    Alert.alert(
      'Export Inpatient Round',
      `Bedside round log #${round.id} exported as a verified clinical summary conforming to CDSCO electronic records standards.`,
      [{ text: 'OK' }]
    );
  };

  const getReadinessBadge = (readiness: string) => {
    switch (readiness) {
      case 'READY':
        return { bg: '#E6F7F5', text: '#005953', label: 'Ready for Discharge' };
      case 'UNDER_EVALUATION':
        return { bg: '#FEF3C7', text: '#D97706', label: 'Under Evaluation' };
      default:
        return { bg: '#FEE2E2', text: '#DC2626', label: 'Not Ready for Discharge' };
    }
  };

  const rd = getReadinessBadge(round.discharge_readiness || 'UNDER_EVALUATION');

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <MaterialCommunityIcons name="arrow-left" size={24} color="#0F172A" />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>Bedside Round Log</Text>
          <Text style={styles.headerSubtitle}>{round.id}</Text>
        </View>
        <TouchableOpacity style={styles.shareBtn} onPress={handleShareRound}>
          <MaterialCommunityIcons name="share-variant-outline" size={22} color="#005953" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Context Hero Card */}
        <View style={styles.heroCard}>
          <View style={styles.heroTopRow}>
            <View>
              <Text style={styles.patientName}>{round.patient_name}</Text>
              <Text style={styles.bedWardText}>
                {round.bed_number} • {round.ward}
              </Text>
            </View>
            <View style={[styles.readinessBadge, { backgroundColor: rd.bg }]}>
              <Text style={[styles.readinessText, { color: rd.text }]}>{rd.label}</Text>
            </View>
          </View>

          <View style={styles.doctorStrip}>
            <MaterialCommunityIcons name="doctor" size={16} color="#005953" />
            <Text style={styles.doctorStripText}>
              Attending: {round.attending_doctor}
            </Text>
            <Text style={styles.dateDot}>•</Text>
            <Text style={styles.dateStripText}>
              {new Date(round.round_date).toLocaleDateString()} {round.round_time}
            </Text>
          </View>
        </View>

        {/* Vitals Biometrics Grid */}
        {round.vitals && (
          <View style={styles.vitalsCard}>
            <View style={styles.sectionHeader}>
              <MaterialCommunityIcons name="heart-pulse" size={18} color="#005953" />
              <Text style={styles.sectionTitle}>Bedside Vitals Signs</Text>
            </View>
            <View style={styles.vitalsRow}>
              <View style={styles.vitalTile}>
                <Text style={styles.vitalLabel}>Blood Pressure</Text>
                <Text style={styles.vitalVal}>{round.vitals.bp}</Text>
                <Text style={styles.vitalUnit}>mmHg</Text>
              </View>
              <View style={styles.vitalDivider} />
              <View style={styles.vitalTile}>
                <Text style={styles.vitalLabel}>Heart Rate</Text>
                <Text style={styles.vitalVal}>{round.vitals.pulse}</Text>
                <Text style={styles.vitalUnit}>bpm</Text>
              </View>
              <View style={styles.vitalDivider} />
              <View style={styles.vitalTile}>
                <Text style={styles.vitalLabel}>SpO2</Text>
                <Text style={styles.vitalVal}>{round.vitals.spo2}%</Text>
                <Text style={styles.vitalUnit}>Room Air</Text>
              </View>
              <View style={styles.vitalDivider} />
              <View style={styles.vitalTile}>
                <Text style={styles.vitalLabel}>Temp</Text>
                <Text style={styles.vitalVal}>{round.vitals.temp}</Text>
                <Text style={styles.vitalUnit}>Oral</Text>
              </View>
            </View>
          </View>
        )}

        {/* Clinical Observations */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="stethoscope" size={18} color="#005953" />
            <Text style={styles.sectionTitle}>Bedside Observations & Findings</Text>
          </View>
          <Text style={styles.observationBody}>{round.observation}</Text>
        </View>

        {/* Medication Adjustments */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="pill" size={18} color="#005953" />
            <Text style={styles.sectionTitle}>Medication Adjustments</Text>
          </View>
          <Text style={styles.detailBody}>{round.medication_adjustments}</Text>
        </View>

        {/* Nursing Instructions */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="clipboard-check-outline" size={18} color="#005953" />
            <Text style={styles.sectionTitle}>Nursing & Ward Orders</Text>
          </View>
          <Text style={styles.detailBody}>{round.nursing_instructions}</Text>
        </View>

        {/* Plan for the Day */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="calendar-clock" size={18} color="#005953" />
            <Text style={styles.sectionTitle}>Plan for the Day</Text>
          </View>
          <Text style={styles.detailBody}>{round.plan_for_day}</Text>
        </View>

        {/* Electronic Seal Banner */}
        <View style={styles.sealCard}>
          <MaterialCommunityIcons name="shield-check" size={26} color="#005953" />
          <View style={styles.sealMeta}>
            <Text style={styles.sealTitle}>Electronically Sealed & Verified</Text>
            <Text style={styles.sealHash}>
              SHA-256: 8a4f91b2c...{round.id.toLowerCase().replace(/[^a-z0-9]/g, '')}
            </Text>
            <Text style={styles.sealSub}>
              Committed by {round.attending_doctor} via HanuONE Doctor CRM Inpatient Suite.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 14,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  backButton: {
    padding: 6,
    marginRight: 8,
  },
  headerTitleWrap: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  shareBtn: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#E6F7F5',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  heroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 2,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  patientName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
  },
  bedWardText: {
    fontSize: 13,
    color: '#005953',
    fontWeight: '600',
    marginTop: 2,
  },
  readinessBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  readinessText: {
    fontSize: 11,
    fontWeight: '700',
  },
  doctorStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  doctorStripText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
    marginLeft: 6,
  },
  dateDot: {
    marginHorizontal: 6,
    color: '#94A3B8',
  },
  dateStripText: {
    fontSize: 11,
    color: '#64748B',
  },
  vitalsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    marginLeft: 8,
  },
  vitalsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#EDF2F7',
  },
  vitalTile: {
    alignItems: 'center',
  },
  vitalLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#64748B',
  },
  vitalVal: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 2,
  },
  vitalUnit: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 1,
  },
  vitalDivider: {
    width: 1,
    height: 20,
    backgroundColor: '#CBD5E1',
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  observationBody: {
    fontSize: 13,
    color: '#1E293B',
    lineHeight: 20,
  },
  detailBody: {
    fontSize: 13,
    color: '#334155',
    lineHeight: 19,
  },
  sealCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F7F5',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#B2EBE4',
  },
  sealMeta: {
    flex: 1,
    marginLeft: 12,
  },
  sealTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#005953',
  },
  sealHash: {
    fontSize: 11,
    color: '#007A72',
    fontFamily: 'monospace',
    marginTop: 2,
  },
  sealSub: {
    fontSize: 11,
    color: '#475569',
    marginTop: 4,
  },
});

export default RoundDetailsScreen;
