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
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { MOCK_CLINICAL_SUMMARIES } from '../../../api/mock/mockData';
import { setClinicalSummary } from '../../../store/patient/patientSlice';
import { patientsApi } from '../../../api/physician/patientsApi';
import { styles } from './PatientClinicalSummary.styles';

interface PatientClinicalSummaryScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
  route?: {
    params?: {
      patientId?: string;
      patientName?: string;
    };
  };
}

export const PatientClinicalSummaryScreen: React.FC<PatientClinicalSummaryScreenProps> = ({
  navigation,
  route,
}) => {
  const patientId = route?.params?.patientId || 'PAT-001245';
  const patientName = route?.params?.patientName || 'Priya Sharma';

  const dispatch = useAppDispatch();
  const storedSummary = useAppSelector(
    (state) => state.patient.clinicalSummaries[patientId]
  );

  React.useEffect(() => {
    let isMounted = true;
    const fetchSummary = async () => {
      try {
        const response = await patientsApi.getPatientSummary(patientId);
        if (response.data && isMounted) {
          const d = response.data;
          dispatch(
            setClinicalSummary({
              patientId,
              summary: {
                patientId,
                allergies: d.allergies || [],
                chronicConditions: (d.chronic_conditions || []).map((c: any) => ({
                  name: c.name,
                  icd10: c.icd10 || '',
                  diagnosedDate: c.diagnosed_date,
                  status: c.status,
                })),
                currentMedications: (d.current_medications || []).map((m: any) => ({
                  name: m.name,
                  dosage: m.dosage,
                  frequency: m.frequency,
                  duration: m.duration,
                  prescribedBy: m.prescribed_by,
                  startDate: m.start_date,
                })),
                vitals: {
                  bloodPressure: d.vitals?.blood_pressure || '118/76 mmHg',
                  heartRate: d.vitals?.heart_rate || '82 bpm',
                  temperature: d.vitals?.temperature || '98.4 °F',
                  spo2: d.vitals?.spo2 || '98 %',
                  weight: d.vitals?.weight || '58 kg',
                  bmi: d.vitals?.bmi || '22.6 kg/m²',
                  recordedAt: d.vitals?.recorded_at || '15 Oct 2026',
                },
                pastSurgeries: d.past_surgeries || [],
                familyHistory: d.family_history || [],
                socialHistory: d.social_history || [],
              },
            })
          );
        }
      } catch (err) {
        // Fallback to local
      }
    };
    fetchSummary();
    return () => {
      isMounted = false;
    };
  }, [dispatch, patientId]);

  const summary = storedSummary || MOCK_CLINICAL_SUMMARIES[patientId] || MOCK_CLINICAL_SUMMARIES['PAT-001245'];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable
            style={styles.backButton}
            onPress={() => navigation.goBack()}
            hitSlop={8}>
            <MaterialCommunityIcons
              name="chevron-left"
              size={28}
              color="#0F172A"
            />
          </Pressable>
          <View>
            <Text style={styles.headerTitle}>Clinical Summary</Text>
            <Text style={styles.headerSubtitle}>
              {patientName} • {patientId}
            </Text>
          </View>
        </View>

        <Pressable
          hitSlop={8}
          onPress={() =>
            navigation.navigate('PatientTimeline', {
              patientId,
              patientName,
            })
          }>
          <MaterialCommunityIcons
            name="timeline-clock-outline"
            size={24}
            color="#00594C"
          />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Allergy Warning Banner */}
        {summary.allergies && summary.allergies.length > 0 && (
          <View style={styles.allergyBanner}>
            <View style={styles.allergyIconBox}>
              <MaterialCommunityIcons
                name="alert-octagon"
                size={22}
                color="#DC2626"
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.allergyTitle}>
                CRITICAL ALLERGY ALERT
              </Text>
              {summary.allergies.map((allergy, idx) => (
                <Text key={idx} style={styles.allergyDetail}>
                  • {allergy.name} ({allergy.severity} Risk) - {allergy.reaction}
                </Text>
              ))}
            </View>
          </View>
        )}

        {/* Section 1: Latest Vitals & Biometrics */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Latest Vitals</Text>
            <View style={styles.sectionBadge}>
              <Text style={styles.sectionBadgeText}>Recorded 15 Oct</Text>
            </View>
          </View>

          <View style={styles.vitalsGrid}>
            <View style={styles.vitalTile}>
              <Text style={styles.vitalLabel}>Blood Pressure</Text>
              <Text style={styles.vitalValue}>{summary.vitals.bloodPressure}</Text>
              <Text style={styles.vitalStatus}>Normal</Text>
            </View>
            <View style={styles.vitalTile}>
              <Text style={styles.vitalLabel}>Heart Rate</Text>
              <Text style={styles.vitalValue}>{summary.vitals.heartRate}</Text>
              <Text style={styles.vitalStatus}>Normal</Text>
            </View>
            <View style={styles.vitalTile}>
              <Text style={styles.vitalLabel}>SpO2</Text>
              <Text style={styles.vitalValue}>{summary.vitals.spo2}</Text>
              <Text style={styles.vitalStatus}>Optimal</Text>
            </View>
            <View style={styles.vitalTile}>
              <Text style={styles.vitalLabel}>Temperature</Text>
              <Text style={styles.vitalValue}>{summary.vitals.temperature}</Text>
              <Text style={styles.vitalStatus}>Normal</Text>
            </View>
            <View style={styles.vitalTile}>
              <Text style={styles.vitalLabel}>Body Weight</Text>
              <Text style={styles.vitalValue}>{summary.vitals.weight}</Text>
              <Text style={styles.vitalStatus}>Stable</Text>
            </View>
            <View style={styles.vitalTile}>
              <Text style={styles.vitalLabel}>Body Mass Index</Text>
              <Text style={styles.vitalValue}>{summary.vitals.bmi}</Text>
              <Text style={styles.vitalStatus}>Normal Range</Text>
            </View>
          </View>

          <Text style={styles.vitalsTimestamp}>
            Recorded at {summary.vitals.recordedAt}
          </Text>
        </View>

        {/* Section 2: Chronic Conditions & Diagnoses */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Chronic Conditions & Diagnoses</Text>
            <View style={styles.sectionBadge}>
              <Text style={styles.sectionBadgeText}>
                {summary.chronicConditions.length} active
              </Text>
            </View>
          </View>

          {summary.chronicConditions.map((condition, index) => (
            <View key={index} style={styles.diagnosisItem}>
              <View style={{ flex: 1 }}>
                <Text style={styles.diagnosisName}>{condition.name}</Text>
                <Text style={styles.icd10Pill}>ICD-10: {condition.icd10}</Text>
                <Text style={{ fontSize: 11, color: '#64748B', marginTop: 2 }}>
                  Diagnosed on {condition.diagnosedDate}
                </Text>
              </View>

              <View
                style={
                  condition.status === 'Controlled'
                    ? styles.statusControlled
                    : styles.statusActive
                }>
                <Text
                  style={
                    condition.status === 'Controlled'
                      ? styles.statusControlledText
                      : styles.statusActiveText
                  }>
                  {condition.status}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Section 3: Current Medications */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Current Active Medications</Text>
            <View style={styles.sectionBadge}>
              <Text style={styles.sectionBadgeText}>
                {summary.currentMedications.length} items
              </Text>
            </View>
          </View>

          {summary.currentMedications.map((med, index) => (
            <View key={index} style={styles.medicationItem}>
              <View style={styles.medTopRow}>
                <Text style={styles.medName}>{med.name}</Text>
                <Text style={styles.medDosage}>{med.dosage}</Text>
              </View>
              <Text style={styles.medSchedule}>
                {med.frequency} • {med.duration}
              </Text>
              <Text style={styles.medDoctor}>
                Prescribed by {med.prescribedBy} • Since {med.startDate}
              </Text>
            </View>
          ))}
        </View>

        {/* Section 4: Past Surgeries & Procedures */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Past Surgeries & Procedures</Text>
          </View>

          {summary.pastSurgeries.map((surgery, index) => (
            <View key={index} style={styles.surgeryItem}>
              <Text style={styles.surgeryTitle}>{surgery.procedure}</Text>
              <Text style={styles.surgeryDetails}>
                {surgery.year} • {surgery.hospital}
              </Text>
            </View>
          ))}
        </View>

        {/* Section 5: Family & Social History */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Family & Social History</Text>
          </View>

          <Text style={{ fontSize: 13, fontWeight: '700', color: '#0F172A', marginBottom: 6 }}>
            Family History:
          </Text>
          {summary.familyHistory.map((item, index) => (
            <View key={index} style={styles.bulletItem}>
              <MaterialCommunityIcons name="circle-medium" size={16} color="#00594C" />
              <Text style={styles.bulletText}>{item}</Text>
            </View>
          ))}

          <Text
            style={{
              fontSize: 13,
              fontWeight: '700',
              color: '#0F172A',
              marginTop: 10,
              marginBottom: 6,
            }}>
            Social History:
          </Text>
          {summary.socialHistory.map((item, index) => (
            <View key={index} style={styles.bulletItem}>
              <MaterialCommunityIcons name="circle-medium" size={16} color="#00594C" />
              <Text style={styles.bulletText}>{item}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PatientClinicalSummaryScreen;
