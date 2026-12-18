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
import { saveVitalsAndExamination } from '../../../store/consultation/consultationSlice';
import { RootStackParamList } from '../../../navigation/NavigationTypes';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteParams = {
  ComplaintExamination: {
    episodeId: string;
  };
};

const SYMPTOM_PRESETS = [
  'Palpitations',
  'Chest tightness',
  'Shortness of breath',
  'Dizziness / Vertigo',
  'Fatigue',
  'Headache',
  'Pedal edema',
  'Fever',
];

export const ComplaintExaminationScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProp<RouteParams, 'ComplaintExamination'>>();
  const dispatch = useAppDispatch();
  const { savingVitals, activeEpisode } = useAppSelector((state) => state.consultation);

  const episodeId = route.params?.episodeId || activeEpisode?.episode_id || 'EP-2026-8801';

  // Complaints state
  const [complaints, setComplaints] = useState<Array<{ symptom: string; duration: string; severity: 'MILD' | 'MODERATE' | 'SEVERE' }>>([
    { symptom: 'Palpitations on exertion', duration: '3 days', severity: 'MODERATE' },
  ]);
  const [customSymptom, setCustomSymptom] = useState('');

  // Vitals state
  const [systolic, setSystolic] = useState('128');
  const [diastolic, setDiastolic] = useState('82');
  const [heartRate, setHeartRate] = useState('78');
  const [temp, setTemp] = useState('98.4');
  const [spo2, setSpo2] = useState('99');
  const [rr, setRr] = useState('18');
  const [weight, setWeight] = useState('64.5');
  const [height, setHeight] = useState('162');

  // Systemic exam
  const [cvsExam, setCvsExam] = useState('S1 S2 regular, no murmur audible');
  const [rsExam, setRsExam] = useState('Bilateral vesicular breath sounds, no added sounds');
  const [abdExam, setAbdExam] = useState('Soft, non-tender, no hepatosplenomegaly');
  const [cnsExam, setCnsExam] = useState('Conscious, alert, oriented to time, place, and person');

  // BMI calculation
  const calculateBMI = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100;
    if (w > 0 && h > 0) {
      return (w / (h * h)).toFixed(1);
    }
    return '--';
  };

  const addPresetComplaint = (symptom: string) => {
    if (complaints.some((c) => c.symptom.toLowerCase().includes(symptom.toLowerCase()))) return;
    setComplaints([...complaints, { symptom, duration: '2 days', severity: 'MILD' }]);
  };

  const addCustomComplaint = () => {
    if (!customSymptom.trim()) return;
    setComplaints([...complaints, { symptom: customSymptom.trim(), duration: '3 days', severity: 'MODERATE' }]);
    setCustomSymptom('');
  };

  const removeComplaint = (idx: number) => {
    setComplaints(complaints.filter((_, i) => i !== idx));
  };

  const handleSaveAndProceed = async () => {
    const res = await dispatch(
      saveVitalsAndExamination({
        episodeId,
        payload: {
          complaints,
          vitals: {
            systolic_bp: parseInt(systolic, 10) || 120,
            diastolic_bp: parseInt(diastolic, 10) || 80,
            heart_rate: parseInt(heartRate, 10) || 72,
            temperature_f: parseFloat(temp) || 98.6,
            spo2: parseInt(spo2, 10) || 99,
            respiratory_rate: parseInt(rr, 10) || 16,
            weight_kg: parseFloat(weight) || 65,
            height_cm: parseFloat(height) || 165,
          },
          systemic_examination: {
            cardiovascular: cvsExam,
            respiratory: rsExam,
            abdomen: abdExam,
            cns: cnsExam,
          },
        },
      })
    );

    if (saveVitalsAndExamination.fulfilled.match(res)) {
      navigation.navigate('DiagnosisTreatment' as any, {
        episodeId,
      });
    } else {
      Alert.alert('Save Failed', 'Could not record clinical vitals.');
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
          <Text style={styles.headerSubtitle}>SCREEN D26 • CLINICAL EXAMINATION</Text>
          <Text style={styles.headerTitle}>Complaints & Vitals</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Section 1: Presenting Complaints */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="chat-alert-outline" size={20} color="#005953" />
            <Text style={styles.sectionTitle}>Presenting Complaints</Text>
          </View>

          {/* Quick presets */}
          <Text style={styles.subLabel}>Quick Presets:</Text>
          <View style={styles.presetsWrap}>
            {SYMPTOM_PRESETS.map((p, i) => (
              <TouchableOpacity key={i} style={styles.presetChip} onPress={() => addPresetComplaint(p)}>
                <MaterialCommunityIcons name="plus" size={13} color="#005953" />
                <Text style={styles.presetChipText}>{p}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Active complaints list */}
          <View style={styles.complaintsList}>
            {complaints.map((item, idx) => (
              <View key={idx} style={styles.complaintItem}>
                <View style={styles.complaintMain}>
                  <Text style={styles.complaintName}>{item.symptom}</Text>
                  <Text style={styles.complaintMeta}>
                    Duration: {item.duration} • Severity: {item.severity}
                  </Text>
                </View>
                <TouchableOpacity onPress={() => removeComplaint(idx)} style={styles.removeBtn}>
                  <MaterialCommunityIcons name="close-circle" size={18} color="#94A3B8" />
                </TouchableOpacity>
              </View>
            ))}
          </View>

          {/* Add custom input */}
          <View style={styles.addInputRow}>
            <TextInput
              style={styles.addInput}
              placeholder="Add other complaint..."
              placeholderTextColor="#94A3B8"
              value={customSymptom}
              onChangeText={setCustomSymptom}
            />
            <TouchableOpacity style={styles.addBtn} onPress={addCustomComplaint}>
              <Text style={styles.addBtnText}>Add</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Section 2: Vital Signs Grid */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="heart-pulse" size={20} color="#005953" />
            <Text style={styles.sectionTitle}>Vital Signs & Anthropometry</Text>
          </View>

          {/* BP & Pulse Row */}
          <View style={styles.vitalsRow}>
            <View style={styles.vitalCol}>
              <Text style={styles.vitalLabel}>Systolic BP (mmHg)</Text>
              <TextInput
                style={styles.vitalInput}
                keyboardType="numeric"
                value={systolic}
                onChangeText={setSystolic}
              />
            </View>
            <View style={styles.vitalCol}>
              <Text style={styles.vitalLabel}>Diastolic BP (mmHg)</Text>
              <TextInput
                style={styles.vitalInput}
                keyboardType="numeric"
                value={diastolic}
                onChangeText={setDiastolic}
              />
            </View>
          </View>

          {/* HR & SpO2 */}
          <View style={styles.vitalsRow}>
            <View style={styles.vitalCol}>
              <Text style={styles.vitalLabel}>Heart Rate (bpm)</Text>
              <TextInput
                style={styles.vitalInput}
                keyboardType="numeric"
                value={heartRate}
                onChangeText={setHeartRate}
              />
            </View>
            <View style={styles.vitalCol}>
              <Text style={styles.vitalLabel}>SpO2 (%)</Text>
              <TextInput
                style={styles.vitalInput}
                keyboardType="numeric"
                value={spo2}
                onChangeText={setSpo2}
              />
            </View>
          </View>

          {/* Temp & Resp Rate */}
          <View style={styles.vitalsRow}>
            <View style={styles.vitalCol}>
              <Text style={styles.vitalLabel}>Temperature (°F)</Text>
              <TextInput
                style={styles.vitalInput}
                keyboardType="numeric"
                value={temp}
                onChangeText={setTemp}
              />
            </View>
            <View style={styles.vitalCol}>
              <Text style={styles.vitalLabel}>Resp Rate (/min)</Text>
              <TextInput
                style={styles.vitalInput}
                keyboardType="numeric"
                value={rr}
                onChangeText={setRr}
              />
            </View>
          </View>

          {/* Height, Weight & BMI Banner */}
          <View style={styles.vitalsRow}>
            <View style={styles.vitalCol}>
              <Text style={styles.vitalLabel}>Weight (kg)</Text>
              <TextInput
                style={styles.vitalInput}
                keyboardType="numeric"
                value={weight}
                onChangeText={setWeight}
              />
            </View>
            <View style={styles.vitalCol}>
              <Text style={styles.vitalLabel}>Height (cm)</Text>
              <TextInput
                style={styles.vitalInput}
                keyboardType="numeric"
                value={height}
                onChangeText={setHeight}
              />
            </View>
          </View>

          {/* BMI Card */}
          <View style={styles.bmiCard}>
            <MaterialCommunityIcons name="scale-bathroom" size={22} color="#005953" />
            <Text style={styles.bmiLabel}>Calculated BMI:</Text>
            <Text style={styles.bmiValue}>{calculateBMI()} kg/m²</Text>
            <View style={styles.bmiTag}>
              <Text style={styles.bmiTagText}>Normal Weight</Text>
            </View>
          </View>
        </View>

        {/* Section 3: Systemic Examination Accordion */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="stethoscope" size={20} color="#005953" />
            <Text style={styles.sectionTitle}>Systemic Examination</Text>
          </View>

          <Text style={styles.examFieldLabel}>Cardiovascular System (CVS)</Text>
          <TextInput
            style={styles.examInput}
            value={cvsExam}
            onChangeText={setCvsExam}
            multiline
          />

          <Text style={styles.examFieldLabel}>Respiratory System (RS)</Text>
          <TextInput
            style={styles.examInput}
            value={rsExam}
            onChangeText={setRsExam}
            multiline
          />

          <Text style={styles.examFieldLabel}>Abdominal (GI)</Text>
          <TextInput
            style={styles.examInput}
            value={abdExam}
            onChangeText={setAbdExam}
            multiline
          />

          <Text style={styles.examFieldLabel}>Central Nervous System (CNS)</Text>
          <TextInput
            style={styles.examInput}
            value={cnsExam}
            onChangeText={setCnsExam}
            multiline
          />
        </View>
      </ScrollView>

      {/* Sticky Bottom Actions */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.proceedBtn}
          onPress={handleSaveAndProceed}
          disabled={savingVitals}
        >
          {savingVitals ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            <>
              <Text style={styles.proceedBtnText}>Save & Proceed to Diagnosis (D27)</Text>
              <MaterialCommunityIcons name="arrow-right" size={20} color="#FFFFFF" />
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
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  subLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 6,
  },
  presetsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 12,
  },
  presetChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0FDFA',
    borderWidth: 1,
    borderColor: '#99F6E4',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
    gap: 4,
  },
  presetChipText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#005953',
  },
  complaintsList: {
    marginBottom: 12,
  },
  complaintItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 10,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  complaintMain: {
    flex: 1,
  },
  complaintName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  complaintMeta: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  removeBtn: {
    padding: 4,
  },
  addInputRow: {
    flexDirection: 'row',
    gap: 8,
  },
  addInput: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 12,
    color: '#0F172A',
  },
  addBtn: {
    backgroundColor: '#005953',
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderRadius: 8,
  },
  addBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
  },
  vitalsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 10,
  },
  vitalCol: {
    flex: 1,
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
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  bmiCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F7F5',
    borderRadius: 10,
    padding: 12,
    marginTop: 6,
    borderWidth: 1,
    borderColor: '#99F6E4',
    gap: 8,
  },
  bmiLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#005953',
  },
  bmiValue: {
    fontSize: 14,
    fontWeight: '800',
    color: '#005953',
  },
  bmiTag: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginLeft: 'auto',
  },
  bmiTagText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#16A34A',
  },
  examFieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
    marginTop: 8,
    marginBottom: 4,
  },
  examInput: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 12,
    color: '#0F172A',
    minHeight: 50,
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
  proceedBtn: {
    backgroundColor: '#005953',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 10,
    gap: 8,
  },
  proceedBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

export default ComplaintExaminationScreen;
