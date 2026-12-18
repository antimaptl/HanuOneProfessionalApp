import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { finalizeDischargePatient } from '../../../store/discharge/dischargeSlice';
import { fetchAdmissions } from '../../../store/admission/admissionSlice';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, 'DischargePatient'>;

interface MedicationRow {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
}

export const DischargePatientScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();
  const { isSaving } = useAppSelector((state) => state.discharge);

  const admissionId = route.params?.admissionId || 'ADM-2026-001';
  const patientId = route.params?.patientId || 'PAT-001245';
  const patientName = route.params?.patientName || 'Priya Sharma';

  const [condition, setCondition] = useState<'RECOVERED' | 'IMPROVED' | 'STABLE'>('RECOVERED');
  const [finalDiagnosis, setFinalDiagnosis] = useState('Acute Exacerbation of Asthma - Resolved');
  const [hospitalCourse, setHospitalCourse] = useState(
    'Patient admitted with severe bronchospasm. Responded well to systemic bronchodilators, nebulization, and tapering oral steroids. Normal vesicular breath sounds bilaterally on room air. Vitals stable.'
  );

  // Vitals
  const [bp, setBp] = useState('120/78');
  const [pulse, setPulse] = useState('74');
  const [temp, setTemp] = useState('98.2°F');
  const [spo2, setSpo2] = useState('99');
  const [rr, setRr] = useState('15');

  // Medications
  const [medications, setMedications] = useState<MedicationRow[]>([
    {
      name: 'Formoterol/Budesonide (Foracort 200 Inhaler)',
      dosage: '6/200 mcg',
      frequency: '2 puffs BD',
      duration: '1 Month',
      instructions: 'Rinse mouth with water after inhalation.',
    },
    {
      name: 'Montelukast + Levocetirizine (Montair-LC)',
      dosage: '10mg/5mg',
      frequency: '1 tablet OD',
      duration: '10 Days',
      instructions: 'Take at bedtime.',
    },
  ]);

  const [newMedName, setNewMedName] = useState('');
  const [newMedDosage, setNewMedDosage] = useState('');
  const [newMedFreq, setNewMedFreq] = useState('1-0-1');
  const [newMedDuration, setNewMedDuration] = useState('5 Days');
  const [newMedInstructions, setNewMedInstructions] = useState('');

  // Advice
  const [dietaryAdvice, setDietaryAdvice] = useState('Nutritious soft diet. Adequate warm fluids (2-3 L/day). Avoid ice cold beverages.');
  const [activityRestrictions, setActivityRestrictions] = useState('Normal sedentary activities permitted. Avoid heavy exertion or dusty environments for 1 week.');
  const [followUpDate, setFollowUpDate] = useState('2026-10-29');

  const addMedication = () => {
    if (!newMedName.trim()) {
      Alert.alert('Medication Name', 'Please enter medicine name.');
      return;
    }
    setMedications([
      ...medications,
      {
        name: newMedName.trim(),
        dosage: newMedDosage.trim() || '1 Tablet',
        frequency: newMedFreq.trim() || '1-0-1',
        duration: newMedDuration.trim() || '5 Days',
        instructions: newMedInstructions.trim() || 'Take after meals',
      },
    ]);
    setNewMedName('');
    setNewMedDosage('');
    setNewMedInstructions('');
  };

  const removeMedication = (index: number) => {
    setMedications(medications.filter((_, i) => i !== index));
  };

  const handleAuthorizeDischarge = () => {
    Alert.alert(
      'Authorize Inpatient Discharge',
      `Are you sure you want to sign off and finalize discharge for ${patientName}? This action locks the admission and signs the discharge summary.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm Discharge',
          style: 'destructive',
          onPress: async () => {
            try {
              const res = await dispatch(
                finalizeDischargePatient({
                  admission_id: admissionId,
                  patient_id: patientId,
                  patient_name: patientName,
                  final_diagnosis: finalDiagnosis.trim(),
                  hospital_course_summary: hospitalCourse.trim(),
                  condition_at_discharge: condition,
                  vitals_at_discharge: {
                    bp: bp.trim(),
                    pulse: parseInt(pulse, 10) || 72,
                    temp: temp.trim(),
                    spo2: parseInt(spo2, 10) || 98,
                    rr: parseInt(rr, 10) || 16,
                  },
                  discharge_medications: medications,
                  dietary_advice: dietaryAdvice.trim(),
                  activity_restrictions: activityRestrictions.trim(),
                  urgent_warning_signs: [
                    'Severe recurrence of breathlessness or wheeze',
                    'High grade fever > 101°F with chills',
                    'Chest tightness or pain',
                  ],
                  follow_up_date: followUpDate.trim(),
                })
              ).unwrap();

              // Refresh admissions state
              dispatch(fetchAdmissions());

              Alert.alert('Discharged Successfully', 'Patient discharge finalized and locked.', [
                {
                  text: 'View Summary',
                  onPress: () =>
                    navigation.replace('DischargeSummary', {
                      admissionId,
                      dischargeId: res.id,
                    }),
                },
              ]);
            } catch (err: any) {
              Alert.alert('Error', err || 'Failed to authorize discharge.');
            }
          },
        },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#0F172A" />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Discharge Authorization</Text>
          <Text style={styles.headerSubtitle}>Admission Sign-off & Reconciliation</Text>
        </View>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Patient Context Banner */}
        <View style={styles.patientBanner}>
          <MaterialCommunityIcons name="bed-empty" size={36} color="#005953" />
          <View style={styles.patientBannerText}>
            <Text style={styles.patientName}>{patientName}</Text>
            <Text style={styles.patientId}>
              Patient ID: {patientId} • Admission ID: {admissionId}
            </Text>
          </View>
        </View>

        {/* Condition at Discharge Picker */}
        <Text style={styles.label}>Condition at Discharge *</Text>
        <View style={styles.conditionRow}>
          {(['RECOVERED', 'IMPROVED', 'STABLE'] as const).map((c) => {
            const isSelected = condition === c;
            return (
              <TouchableOpacity
                key={c}
                style={[styles.condChip, isSelected && styles.condChipActive]}
                onPress={() => setCondition(c)}
              >
                <Text style={[styles.condChipText, isSelected && styles.condChipTextActive]}>
                  {c}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Final Diagnosis */}
        <Text style={styles.label}>Final Clinical Diagnosis *</Text>
        <TextInput
          style={styles.input}
          value={finalDiagnosis}
          onChangeText={setFinalDiagnosis}
          placeholder="e.g. Acute Bronchospasm - Resolved"
          placeholderTextColor="#94A3B8"
        />

        {/* Hospital Course Narrative */}
        <Text style={styles.label}>Summary of Hospital Course *</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={hospitalCourse}
          onChangeText={setHospitalCourse}
          placeholder="Clinical progression, treatments given, response to therapy..."
          placeholderTextColor="#94A3B8"
          multiline
          numberOfLines={4}
        />

        {/* Discharge Vitals Grid */}
        <Text style={styles.label}>Discharge Vital Signs</Text>
        <View style={styles.vitalsRow}>
          <View style={styles.vitalCol}>
            <Text style={styles.subLabel}>BP</Text>
            <TextInput style={styles.smallInput} value={bp} onChangeText={setBp} />
          </View>
          <View style={styles.vitalCol}>
            <Text style={styles.subLabel}>Pulse</Text>
            <TextInput style={styles.smallInput} value={pulse} onChangeText={setPulse} />
          </View>
          <View style={styles.vitalCol}>
            <Text style={styles.subLabel}>SpO2 %</Text>
            <TextInput style={styles.smallInput} value={spo2} onChangeText={setSpo2} />
          </View>
          <View style={styles.vitalCol}>
            <Text style={styles.subLabel}>Temp</Text>
            <TextInput style={styles.smallInput} value={temp} onChangeText={setTemp} />
          </View>
        </View>

        {/* Reconciled Discharge Medications */}
        <Text style={styles.label}>Reconciled Discharge Medications ({medications.length})</Text>
        {medications.map((med, idx) => (
          <View key={idx} style={styles.medCard}>
            <View style={styles.medHeader}>
              <Text style={styles.medName}>{med.name}</Text>
              <TouchableOpacity onPress={() => removeMedication(idx)}>
                <MaterialCommunityIcons name="trash-can-outline" size={18} color="#EF4444" />
              </TouchableOpacity>
            </View>
            <Text style={styles.medMeta}>
              {med.dosage} • {med.frequency} • {med.duration}
            </Text>
            <Text style={styles.medNotes}>{med.instructions}</Text>
          </View>
        ))}

        {/* Add Medication Mini-Form */}
        <View style={styles.addMedBox}>
          <Text style={styles.addMedTitle}>+ Add Discharge Medicine</Text>
          <TextInput
            style={styles.miniInput}
            placeholder="Medicine name (e.g. Paracetamol 650mg)"
            placeholderTextColor="#94A3B8"
            value={newMedName}
            onChangeText={setNewMedName}
          />
          <View style={styles.dualMiniRow}>
            <TextInput
              style={[styles.miniInput, { flex: 1 }]}
              placeholder="Dosage (e.g. 650mg)"
              placeholderTextColor="#94A3B8"
              value={newMedDosage}
              onChangeText={setNewMedDosage}
            />
            <TextInput
              style={[styles.miniInput, { flex: 1 }]}
              placeholder="Freq (e.g. 1-0-1)"
              placeholderTextColor="#94A3B8"
              value={newMedFreq}
              onChangeText={setNewMedFreq}
            />
            <TextInput
              style={[styles.miniInput, { flex: 1 }]}
              placeholder="Duration (e.g. 5 Days)"
              placeholderTextColor="#94A3B8"
              value={newMedDuration}
              onChangeText={setNewMedDuration}
            />
          </View>
          <TextInput
            style={styles.miniInput}
            placeholder="Instructions (e.g. After food)"
            placeholderTextColor="#94A3B8"
            value={newMedInstructions}
            onChangeText={setNewMedInstructions}
          />
          <TouchableOpacity style={styles.addMedBtn} onPress={addMedication}>
            <MaterialCommunityIcons name="plus" size={16} color="#FFFFFF" />
            <Text style={styles.addMedBtnText}>Add To Prescription</Text>
          </TouchableOpacity>
        </View>

        {/* Dietary Advice & Activity Restrictions */}
        <Text style={styles.label}>Dietary Advice</Text>
        <TextInput
          style={styles.input}
          value={dietaryAdvice}
          onChangeText={setDietaryAdvice}
          placeholder="Special diet orders..."
          placeholderTextColor="#94A3B8"
        />

        <Text style={styles.label}>Activity Restrictions</Text>
        <TextInput
          style={styles.input}
          value={activityRestrictions}
          onChangeText={setActivityRestrictions}
          placeholder="Physical activity guidelines..."
          placeholderTextColor="#94A3B8"
        />

        {/* Follow-up Plan */}
        <Text style={styles.label}>Follow-Up Review Date</Text>
        <TextInput
          style={styles.input}
          value={followUpDate}
          onChangeText={setFollowUpDate}
          placeholder="YYYY-MM-DD"
          placeholderTextColor="#94A3B8"
        />

        {/* Submit & Discharge CTA */}
        <TouchableOpacity
          style={styles.submitBtn}
          onPress={handleAuthorizeDischarge}
          disabled={isSaving}
          activeOpacity={0.8}
        >
          {isSaving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <MaterialCommunityIcons name="clipboard-check" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
              <Text style={styles.submitBtnText}>Authorize Discharge & Seal Summary</Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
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
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  patientBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F7F5',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#CCF0EB',
  },
  patientBannerText: {
    marginLeft: 12,
    flex: 1,
  },
  patientName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#005953',
  },
  patientId: {
    fontSize: 12,
    color: '#007A72',
    marginTop: 2,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
    marginTop: 12,
  },
  conditionRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 4,
  },
  condChip: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    alignItems: 'center',
  },
  condChipActive: {
    backgroundColor: '#005953',
    borderColor: '#005953',
  },
  condChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
  },
  condChipTextActive: {
    color: '#FFFFFF',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0F172A',
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  vitalsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  vitalCol: {
    flex: 1,
  },
  subLabel: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 4,
    textAlign: 'center',
  },
  smallInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    paddingVertical: 8,
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
    textAlign: 'center',
  },
  medCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  medHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  medName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
    flex: 1,
  },
  medMeta: {
    fontSize: 12,
    color: '#005953',
    fontWeight: '600',
    marginTop: 4,
  },
  medNotes: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
    fontStyle: 'italic',
  },
  addMedBox: {
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderStyle: 'dashed',
    marginTop: 6,
    marginBottom: 8,
  },
  addMedTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
    marginBottom: 8,
  },
  miniInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 8,
    paddingVertical: 6,
    fontSize: 12,
    color: '#0F172A',
    marginBottom: 6,
  },
  dualMiniRow: {
    flexDirection: 'row',
    gap: 6,
  },
  addMedBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#005953',
    borderRadius: 6,
    paddingVertical: 8,
    marginTop: 4,
  },
  addMedBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  submitBtn: {
    backgroundColor: '#005953',
    borderRadius: 12,
    height: 50,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 26,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});

export default DischargePatientScreen;
