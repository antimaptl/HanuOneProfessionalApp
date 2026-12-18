import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Share,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { fetchDischargeSummaries, fetchDischargeSummaryById } from '../../../store/discharge/dischargeSlice';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, 'DischargeSummary'>;

export const DischargeSummaryScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const { dischargeSummaries, selectedDischargeSummary, isLoading } = useAppSelector(
    (state) => state.discharge
  );

  const admissionId = route.params?.admissionId;
  const dischargeId = route.params?.dischargeId;

  useEffect(() => {
    if (dischargeId) {
      dispatch(fetchDischargeSummaryById(dischargeId));
    } else {
      dispatch(fetchDischargeSummaries(admissionId ? { admission_id: admissionId } : undefined));
    }
  }, [dispatch, admissionId, dischargeId]);

  const summary =
    selectedDischargeSummary ||
    (admissionId
      ? dischargeSummaries.find((d) => d.admission_id === admissionId)
      : dischargeSummaries[0]);

  const handleShare = async () => {
    if (!summary) return;
    try {
      await Share.share({
        title: `Discharge Summary - ${summary.patient_name}`,
        message: `HanuONE Inpatient Discharge Summary\n\nPatient: ${summary.patient_name} (${summary.age}y/${summary.gender})\nAdmitted: ${summary.admission_date.split('T')[0]} | Discharged: ${summary.discharge_date.split('T')[0]}\nCondition: ${summary.condition_at_discharge}\nFinal Diagnosis: ${summary.final_diagnosis}\nCourse: ${summary.hospital_course_summary}\nFollow-Up: ${summary.follow_up_date} with ${summary.follow_up_physician}\nSigning Doctor: ${summary.signing_doctor}`,
      });
    } catch (err) {
      // Ignored
    }
  };

  if (isLoading || !summary) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#005953" />
        <Text style={styles.loadingText}>Loading discharge summary...</Text>
      </View>
    );
  }

  const getConditionColor = (cond: string) => {
    switch (cond) {
      case 'RECOVERED':
        return { bg: '#F0FDF4', text: '#15803D' };
      case 'IMPROVED':
        return { bg: '#E6F7F5', text: '#005953' };
      case 'STABLE':
        return { bg: '#EFF6FF', text: '#2563EB' };
      default:
        return { bg: '#F1F5F9', text: '#475569' };
    }
  };

  const conditionColor = getConditionColor(summary.condition_at_discharge);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#0F172A" />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Discharge Summary</Text>
          <Text style={styles.headerSubtitle}>Ref: {summary.id}</Text>
        </View>
        <TouchableOpacity onPress={handleShare} style={styles.shareBtn}>
          <MaterialCommunityIcons name="file-pdf-box" size={22} color="#005953" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Digital Signature Seal */}
        <View style={styles.sealBanner}>
          <MaterialCommunityIcons name="shield-check" size={22} color="#15803D" />
          <View style={styles.sealTextContainer}>
            <Text style={styles.sealTitle}>Officially Certified & Sealed</Text>
            <Text style={styles.sealHash}>{summary.digital_signature_seal}</Text>
          </View>
        </View>

        {/* Patient Demographics Card */}
        <View style={styles.card}>
          <View style={styles.patientRow}>
            <View>
              <Text style={styles.patientName}>{summary.patient_name}</Text>
              <Text style={styles.patientSub}>
                {summary.age} Years • {summary.gender} • ID: {summary.patient_id}
              </Text>
            </View>
            <View style={[styles.conditionBadge, { backgroundColor: conditionColor.bg }]}>
              <Text style={[styles.conditionText, { color: conditionColor.text }]}>
                {summary.condition_at_discharge}
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.stayGrid}>
            <View style={styles.stayCol}>
              <Text style={styles.stayLabel}>Admission Date</Text>
              <Text style={styles.stayVal}>{summary.admission_date.split('T')[0]}</Text>
            </View>
            <View style={styles.stayCol}>
              <Text style={styles.stayLabel}>Discharge Date</Text>
              <Text style={styles.stayVal}>{summary.discharge_date.split('T')[0]}</Text>
            </View>
            <View style={styles.stayCol}>
              <Text style={styles.stayLabel}>Admission Ref</Text>
              <Text style={styles.stayVal}>{summary.admission_id}</Text>
            </View>
          </View>
        </View>

        {/* Discharge Vitals Card */}
        <View style={styles.card}>
          <Text style={styles.sectionHeading}>Vitals at Discharge</Text>
          <View style={styles.vitalsGrid}>
            <View style={styles.vitalTile}>
              <Text style={styles.vitalVal}>{summary.vitals_at_discharge.bp}</Text>
              <Text style={styles.vitalLbl}>BP (mmHg)</Text>
            </View>
            <View style={styles.vitalTile}>
              <Text style={styles.vitalVal}>{summary.vitals_at_discharge.pulse} bpm</Text>
              <Text style={styles.vitalLbl}>Pulse Rate</Text>
            </View>
            <View style={styles.vitalTile}>
              <Text style={styles.vitalVal}>{summary.vitals_at_discharge.spo2}%</Text>
              <Text style={styles.vitalLbl}>SpO2</Text>
            </View>
            <View style={styles.vitalTile}>
              <Text style={styles.vitalVal}>{summary.vitals_at_discharge.temp}</Text>
              <Text style={styles.vitalLbl}>Temperature</Text>
            </View>
          </View>
        </View>

        {/* Diagnoses Card */}
        <View style={styles.card}>
          <Text style={styles.sectionHeading}>Clinical Diagnoses</Text>
          <View style={styles.fieldSection}>
            <Text style={styles.fieldLabel}>Admitting Diagnosis</Text>
            <Text style={styles.fieldBody}>{summary.admitting_diagnosis}</Text>
          </View>
          <View style={styles.fieldSection}>
            <Text style={styles.fieldLabel}>Final Diagnosis at Discharge</Text>
            <Text style={[styles.fieldBody, { fontWeight: '700', color: '#0F172A' }]}>
              {summary.final_diagnosis}
            </Text>
          </View>
        </View>

        {/* Hospital Course Narrative Card */}
        <View style={styles.card}>
          <Text style={styles.sectionHeading}>Summary of Hospital Course</Text>
          <Text style={styles.narrativeText}>{summary.hospital_course_summary}</Text>
        </View>

        {/* Reconciled Discharge Medications */}
        <View style={styles.card}>
          <Text style={styles.sectionHeading}>Discharge Medications</Text>
          {summary.discharge_medications.map((med, idx) => (
            <View key={idx} style={styles.medCard}>
              <View style={styles.medHeader}>
                <Text style={styles.medName}>{med.name}</Text>
                <Text style={styles.medDosage}>{med.dosage}</Text>
              </View>
              <View style={styles.medMetaRow}>
                <View style={styles.medMetaPill}>
                  <Text style={styles.medMetaPillText}>{med.frequency}</Text>
                </View>
                <View style={styles.medMetaPill}>
                  <Text style={styles.medMetaPillText}>{med.duration}</Text>
                </View>
              </View>
              <Text style={styles.medInstructions}>Instructions: {med.instructions}</Text>
            </View>
          ))}
        </View>

        {/* Dietary & Lifestyle Advice Card */}
        <View style={styles.card}>
          <Text style={styles.sectionHeading}>Dietary & Activity Advice</Text>
          <View style={styles.fieldSection}>
            <Text style={styles.fieldLabel}>Dietary Instructions</Text>
            <Text style={styles.fieldBody}>{summary.dietary_advice}</Text>
          </View>
          <View style={styles.fieldSection}>
            <Text style={styles.fieldLabel}>Activity Restrictions</Text>
            <Text style={styles.fieldBody}>{summary.activity_restrictions}</Text>
          </View>
        </View>

        {/* Urgent Warning Signs Card */}
        <View style={styles.warningCard}>
          <View style={styles.warningHeader}>
            <MaterialCommunityIcons name="alert-circle-outline" size={20} color="#DC2626" />
            <Text style={styles.warningTitle}>Urgent Warning Signs</Text>
          </View>
          <Text style={styles.warningSubtitle}>
            Report immediately to the Emergency Room if any of the following occur:
          </Text>
          {summary.urgent_warning_signs.map((sign, idx) => (
            <View key={idx} style={styles.warningItem}>
              <MaterialCommunityIcons name="circle-medium" size={18} color="#DC2626" />
              <Text style={styles.warningItemText}>{sign}</Text>
            </View>
          ))}
        </View>

        {/* Follow-Up Plan Card */}
        <View style={styles.card}>
          <Text style={styles.sectionHeading}>Follow-Up Schedule</Text>
          <View style={styles.followUpRow}>
            <MaterialCommunityIcons name="calendar-check" size={22} color="#005953" />
            <View style={styles.followUpText}>
              <Text style={styles.followUpDate}>Date: {summary.follow_up_date}</Text>
              <Text style={styles.followUpDoc}>Consultant: {summary.follow_up_physician}</Text>
            </View>
          </View>
        </View>

        {/* Signing Doctor Card */}
        <View style={styles.sigCard}>
          <MaterialCommunityIcons name="draw" size={28} color="#005953" />
          <View style={styles.sigTextContainer}>
            <Text style={styles.sigDoctorName}>{summary.signing_doctor}</Text>
            <Text style={styles.sigDoctorCred}>Attending Consultant Physician</Text>
            <Text style={styles.sigDate}>Digital validation timestamped on discharge</Text>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#64748B',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerTitleContainer: {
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
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#E6F7F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  sealBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0FDF4',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DCFCE7',
    marginBottom: 14,
  },
  sealTextContainer: {
    marginLeft: 10,
    flex: 1,
  },
  sealTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#15803D',
  },
  sealHash: {
    fontSize: 11,
    color: '#166534',
    marginTop: 1,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  patientRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  patientName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  patientSub: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  conditionBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  conditionText: {
    fontSize: 11,
    fontWeight: '800',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 12,
  },
  stayGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stayCol: {
    flex: 1,
  },
  stayLabel: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 2,
  },
  stayVal: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
  },
  sectionHeading: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  vitalsGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  vitalTile: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  vitalVal: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  vitalLbl: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 2,
  },
  fieldSection: {
    marginTop: 8,
  },
  fieldLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#64748B',
    marginBottom: 2,
  },
  fieldBody: {
    fontSize: 13,
    color: '#334155',
    lineHeight: 18,
  },
  narrativeText: {
    fontSize: 13,
    color: '#334155',
    lineHeight: 20,
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: 8,
  },
  medCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  medHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  medName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  medDosage: {
    fontSize: 12,
    color: '#005953',
    fontWeight: '600',
  },
  medMetaRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 6,
  },
  medMetaPill: {
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  medMetaPillText: {
    fontSize: 11,
    color: '#475569',
    fontWeight: '500',
  },
  medInstructions: {
    fontSize: 12,
    color: '#64748B',
    fontStyle: 'italic',
  },
  warningCard: {
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#FEE2E2',
  },
  warningHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  warningTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#DC2626',
    marginLeft: 6,
  },
  warningSubtitle: {
    fontSize: 12,
    color: '#991B1B',
    marginBottom: 8,
  },
  warningItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  warningItemText: {
    fontSize: 12,
    color: '#B91C1C',
    fontWeight: '500',
  },
  followUpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0FDF4',
    padding: 12,
    borderRadius: 8,
  },
  followUpText: {
    marginLeft: 12,
  },
  followUpDate: {
    fontSize: 13,
    fontWeight: '700',
    color: '#15803D',
  },
  followUpDoc: {
    fontSize: 12,
    color: '#166534',
    marginTop: 2,
  },
  sigCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sigTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  sigDoctorName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  sigDoctorCred: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  sigDate: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
  },
});

export default DischargeSummaryScreen;
