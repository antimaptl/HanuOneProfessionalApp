import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { createInpatientRound } from '../../../store/rounds/roundsSlice';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, 'AddRound'>;

const OBSERVATION_PRESETS = [
  'Lungs clear bilaterally, no wheeze',
  'Patient oriented x3, afebrile',
  'Abdomen soft, non-tender, bowel sounds normal',
  'Tolerating oral soft diet well',
  'Pedal edema reduced, peripheral pulses intact',
  'Slept well, no nocturnal cough or chest tightness',
];

export const AddRoundScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const { isSaving } = useAppSelector((state) => state.rounds);

  const admissionId = route.params?.admissionId || 'ADM-2026-001';
  const patientName = route.params?.patientName || 'Priya Sharma';
  const bedNumber = route.params?.bedNumber || 'Bed 402-A';
  const ward = route.params?.ward || 'Deluxe Ward (Floor 4)';

  // Form State
  const [observation, setObservation] = useState('');
  const [systolicBP, setSystolicBP] = useState('120');
  const [diastolicBP, setDiastolicBP] = useState('80');
  const [pulse, setPulse] = useState('76');
  const [spo2, setSpo2] = useState('99');
  const [temp, setTemp] = useState('98.4');
  const [rr, setRr] = useState('16');
  const [medicationAdjustments, setMedicationAdjustments] = useState('');
  const [nursingInstructions, setNursingInstructions] = useState('');
  const [planForDay, setPlanForDay] = useState('');
  const [dischargeReadiness, setDischargeReadiness] = useState<'NOT_READY' | 'UNDER_EVALUATION' | 'READY'>('UNDER_EVALUATION');

  const handlePresetClick = (preset: string) => {
    if (observation.trim().length === 0) {
      setObservation(preset);
    } else {
      setObservation(observation + '. ' + preset);
    }
  };

  const handleSaveRound = async () => {
    if (!observation.trim()) {
      Alert.alert('Observation Required', 'Please enter your clinical observation for this bedside round.');
      return;
    }

    try {
      await dispatch(
        createInpatientRound({
          admission_id: admissionId,
          patient_id: 'PAT-001245',
          patient_name: patientName,
          ward: ward,
          bed_number: bedNumber,
          observation: observation.trim(),
          vitals: {
            bp: `${systolicBP.trim()}/${diastolicBP.trim()}`,
            pulse: parseInt(pulse, 10) || 76,
            temp: `${temp.trim()}°F`,
            spo2: parseInt(spo2, 10) || 98,
            rr: parseInt(rr, 10) || 16,
          },
          medication_adjustments: medicationAdjustments.trim() || 'Continue current inpatient medication regimen.',
          nursing_instructions: nursingInstructions.trim() || 'Monitor vital signs every 6 hours.',
          plan_for_day: planForDay.trim() || 'Continue active medical management.',
          discharge_readiness: dischargeReadiness,
        })
      ).unwrap();

      Alert.alert(
        'Round Recorded',
        `Bedside clinical observation and vital signs for ${patientName} (${bedNumber}) successfully committed to EHR.`,
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } catch (err: any) {
      Alert.alert('Save Failed', err?.message || 'Could not save bedside round.');
    }
  };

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
          <Text style={styles.headerTitle}>Record Bedside Round</Text>
          <Text style={styles.headerSubtitle}>
            {patientName} • {bedNumber}
          </Text>
        </View>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Context Banner */}
        <View style={styles.contextBanner}>
          <MaterialCommunityIcons name="hospital-marker" size={22} color="#005953" />
          <View style={styles.contextMeta}>
            <Text style={styles.contextTitle}>{patientName}</Text>
            <Text style={styles.contextSubtitle}>
              {ward} • Bed {bedNumber}
            </Text>
          </View>
          <View style={styles.timeTag}>
            <MaterialCommunityIcons name="clock-outline" size={13} color="#005953" />
            <Text style={styles.timeTagText}>
              {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
          </View>
        </View>

        {/* Section 1: Bedside Observation & Clinical Notes */}
        <View style={styles.formSection}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="stethoscope" size={18} color="#005953" />
            <Text style={styles.sectionTitle}>Bedside Examination & Findings *</Text>
          </View>

          {/* Presets */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.presetScroll}>
            {OBSERVATION_PRESETS.map((p, idx) => (
              <TouchableOpacity
                key={idx}
                style={styles.presetChip}
                onPress={() => handlePresetClick(p)}
              >
                <MaterialCommunityIcons name="plus" size={14} color="#005953" />
                <Text style={styles.presetText}>{p}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <TextInput
            style={styles.textArea}
            multiline
            numberOfLines={4}
            placeholder="Document patient subjective complaints, systemic examination, chest auscultation, abdomen, calf tenderness..."
            placeholderTextColor="#94A3B8"
            value={observation}
            onChangeText={setObservation}
          />
        </View>

        {/* Section 2: Vitals Entry Grid */}
        <View style={styles.formSection}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="heart-pulse" size={18} color="#005953" />
            <Text style={styles.sectionTitle}>Bedside Vitals Signs</Text>
          </View>

          <View style={styles.vitalsGrid}>
            {/* BP */}
            <View style={styles.vitalInputBox}>
              <Text style={styles.vitalLabel}>BP (mmHg)</Text>
              <View style={styles.bpRow}>
                <TextInput
                  style={styles.bpInput}
                  value={systolicBP}
                  onChangeText={setSystolicBP}
                  keyboardType="numeric"
                  placeholder="120"
                />
                <Text style={styles.bpSlash}>/</Text>
                <TextInput
                  style={styles.bpInput}
                  value={diastolicBP}
                  onChangeText={setDiastolicBP}
                  keyboardType="numeric"
                  placeholder="80"
                />
              </View>
            </View>

            {/* Pulse */}
            <View style={styles.vitalInputBox}>
              <Text style={styles.vitalLabel}>Pulse (bpm)</Text>
              <TextInput
                style={styles.vitalInput}
                value={pulse}
                onChangeText={setPulse}
                keyboardType="numeric"
                placeholder="76"
              />
            </View>
          </View>

          <View style={styles.vitalsGrid}>
            {/* SpO2 */}
            <View style={styles.vitalInputBox}>
              <Text style={styles.vitalLabel}>SpO2 (%)</Text>
              <TextInput
                style={styles.vitalInput}
                value={spo2}
                onChangeText={setSpo2}
                keyboardType="numeric"
                placeholder="99"
              />
            </View>

            {/* Temp */}
            <View style={styles.vitalInputBox}>
              <Text style={styles.vitalLabel}>Temp (°F)</Text>
              <TextInput
                style={styles.vitalInput}
                value={temp}
                onChangeText={setTemp}
                keyboardType="numeric"
                placeholder="98.4"
              />
            </View>

            {/* RR */}
            <View style={styles.vitalInputBox}>
              <Text style={styles.vitalLabel}>Resp Rate</Text>
              <TextInput
                style={styles.vitalInput}
                value={rr}
                onChangeText={setRr}
                keyboardType="numeric"
                placeholder="16"
              />
            </View>
          </View>
        </View>

        {/* Section 3: Medication Adjustments */}
        <View style={styles.formSection}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="pill" size={18} color="#005953" />
            <Text style={styles.sectionTitle}>Medication Adjustments</Text>
          </View>
          <TextInput
            style={styles.inputField}
            placeholder="e.g. Taper IV antibiotics to oral, switch nebulization to BD..."
            placeholderTextColor="#94A3B8"
            value={medicationAdjustments}
            onChangeText={setMedicationAdjustments}
          />
        </View>

        {/* Section 4: Nursing Instructions */}
        <View style={styles.formSection}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="clipboard-check-outline" size={18} color="#005953" />
            <Text style={styles.sectionTitle}>Nursing & Ward Orders</Text>
          </View>
          <TextInput
            style={styles.inputField}
            placeholder="e.g. Check peak expiratory flow Q6H, incentive spirometry 10 breaths..."
            placeholderTextColor="#94A3B8"
            value={nursingInstructions}
            onChangeText={setNursingInstructions}
          />
        </View>

        {/* Section 5: Plan for the Day */}
        <View style={styles.formSection}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="calendar-clock" size={18} color="#005953" />
            <Text style={styles.sectionTitle}>Plan for the Day</Text>
          </View>
          <TextInput
            style={styles.inputField}
            placeholder="e.g. Discontinue O2 support, repeat serum electrolytes at 4 PM..."
            placeholderTextColor="#94A3B8"
            value={planForDay}
            onChangeText={setPlanForDay}
          />
        </View>

        {/* Section 6: Discharge Readiness */}
        <View style={styles.formSection}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="door-open" size={18} color="#005953" />
            <Text style={styles.sectionTitle}>Discharge Readiness Evaluation</Text>
          </View>
          <View style={styles.readinessRow}>
            {(['NOT_READY', 'UNDER_EVALUATION', 'READY'] as const).map((opt) => {
              const active = dischargeReadiness === opt;
              const labels = {
                NOT_READY: 'Not Ready',
                UNDER_EVALUATION: 'Under Eval',
                READY: 'Ready for Discharge',
              };
              return (
                <TouchableOpacity
                  key={opt}
                  style={[styles.readinessBtn, active && styles.readinessBtnActive]}
                  onPress={() => setDischargeReadiness(opt)}
                >
                  <Text style={[styles.readinessText, active && styles.readinessTextActive]}>
                    {labels[opt]}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          style={styles.submitBtn}
          onPress={handleSaveRound}
          disabled={isSaving}
        >
          {isSaving ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <>
              <MaterialCommunityIcons name="check-circle-outline" size={20} color="#FFFFFF" />
              <Text style={styles.submitBtnText}>Commit Bedside Round</Text>
            </>
          )}
        </TouchableOpacity>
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
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  contextBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F7F5',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#B2EBE4',
  },
  contextMeta: {
    flex: 1,
    marginLeft: 10,
  },
  contextTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#005953',
  },
  contextSubtitle: {
    fontSize: 12,
    color: '#007A72',
    marginTop: 2,
  },
  timeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  timeTagText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#005953',
    marginLeft: 4,
  },
  formSection: {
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
  presetScroll: {
    marginBottom: 10,
  },
  presetChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
  },
  presetText: {
    fontSize: 12,
    color: '#334155',
    marginLeft: 4,
  },
  textArea: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: '#0F172A',
    textAlignVertical: 'top',
    minHeight: 90,
  },
  vitalsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  vitalInputBox: {
    flex: 1,
    marginHorizontal: 3,
  },
  vitalLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 4,
  },
  vitalInput: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
    textAlign: 'center',
  },
  bpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    paddingHorizontal: 6,
  },
  bpInput: {
    flex: 1,
    paddingVertical: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
    textAlign: 'center',
  },
  bpSlash: {
    fontSize: 16,
    color: '#94A3B8',
    fontWeight: '700',
  },
  inputField: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0F172A',
  },
  readinessRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  readinessBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    marginHorizontal: 3,
  },
  readinessBtnActive: {
    backgroundColor: '#005953',
  },
  readinessText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  readinessTextActive: {
    color: '#FFFFFF',
  },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#005953',
    borderRadius: 12,
    paddingVertical: 14,
    marginTop: 8,
    shadowColor: '#005953',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },
  submitBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    marginLeft: 8,
  },
});

export default AddRoundScreen;
