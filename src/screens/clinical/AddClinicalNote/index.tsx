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
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { createClinicalNote } from '../../../store/clinicalNotes/clinicalNotesSlice';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'AddClinicalNote'>;
type RouteProps = RouteProp<RootStackParamList, 'AddClinicalNote'>;

export const AddClinicalNoteScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const patientId = route.params?.patientId || 'PAT-001245';
  const patientName = route.params?.patientName || 'Priya Sharma';
  const encounterId = route.params?.encounterId || 'OPD-2026-1029';

  const { isSaving } = useAppSelector((state) => state.clinicalNotes);

  const [noteType, setNoteType] = useState<'SOAP' | 'PROGRESS' | 'DISCHARGE' | 'REFERRAL'>('SOAP');
  const [title, setTitle] = useState('Comprehensive Clinical SOAP Note');
  const [subjective, setSubjective] = useState(
    'Patient presents for scheduled follow-up. Reports intermittent palpitations with mild dyspnea on exertion. Denies chest pain or dizziness.'
  );
  const [objective, setObjective] = useState(
    'BP: 128/82 mmHg. HR: 78 bpm regular. SpO2: 99% RA. CVS: S1 S2 heard, no murmurs. Lungs: Clear bilaterally, no wheezing. Abdomen: Soft, non-tender.'
  );
  const [assessment, setAssessment] = useState(
    '1. Essential hypertension, stage 1, well-controlled.\n2. Benign sinus tachycardia / palpitations, work-stress related.'
  );
  const [plan, setPlan] = useState(
    '1. Continue Telmisartan 40mg OD morning.\n2. Advised 24-hour ambulatory ECG (Holter).\n3. Lifestyle counsel: sodium <2g/day, limit caffeine.\n4. Review in 14 days with Holter report.'
  );

  const handleApplyTemplate = (type: string) => {
    if (type === 'HTN') {
      setTitle('Hypertension Management & Palpitations');
      setSubjective('Follow-up of hypertension. Reports occasional evening headaches and work-stress palpitations.');
      setObjective('BP: 130/84 mmHg. HR: 76 bpm. S1 S2 normal. BMI: 24.6.');
      setAssessment('Essential primary hypertension with intermittent stress palpitations.');
      setPlan('Telmisartan 40mg OD. Low sodium DASH diet. Review BP log in 2 weeks.');
    } else if (type === 'URI') {
      setTitle('Acute Upper Respiratory Tract Infection');
      setSubjective('Complaints of dry cough, sore throat, and nasal congestion for 3 days. Low-grade fever 99.2°F.');
      setObjective('Throat: Mild pharyngeal congestion. Chest: Clear vesicular breath sounds. Temp: 99.1°F.');
      setAssessment('Acute viral upper respiratory tract infection.');
      setPlan('Steam inhalation, warm saline gargle, Paracetamol 650mg SOS, Cetirizine 10mg OD night.');
    } else if (type === 'DM') {
      setTitle('Type 2 Diabetes Mellitus Follow-up');
      setSubjective('Routine glycemic check. Denies polyuria, polydipsia, or hypoglycemic symptoms.');
      setObjective('Fasting glucose: 112 mg/dL. Postprandial: 148 mg/dL. HbA1c: 6.8%. BP: 124/80.');
      setAssessment('Type 2 Diabetes Mellitus, fair glycemic control without target organ damage.');
      setPlan('Metformin 500mg SR BD after food. Continue regular aerobic activity. Repeat HbA1c in 3 months.');
    }
  };

  const handleSave = async () => {
    if (!title.trim() || !subjective.trim() || !assessment.trim()) {
      Alert.alert('Required Fields', 'Please complete at least the Title, Subjective, and Assessment fields.');
      return;
    }

    try {
      await dispatch(
        createClinicalNote({
          patient_id: patientId,
          encounter_id: encounterId,
          note_type: noteType,
          title: title.trim(),
          subjective: subjective.trim(),
          objective: objective.trim(),
          assessment: assessment.trim(),
          plan: plan.trim(),
        })
      ).unwrap();

      Alert.alert('Note Saved', 'Standardized clinical note saved and linked to patient EHR.', [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (err: any) {
      Alert.alert('Error', err || 'Failed to save clinical note');
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerBadge}>SCREEN D32 • SOAP EDITOR</Text>
          <Text style={styles.headerTitle}>Write Clinical Note</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollArea} showsVerticalScrollIndicator={false}>
        {/* Patient Context Card */}
        <View style={styles.patientCard}>
          <Text style={styles.patientName}>{patientName}</Text>
          <Text style={styles.patientMeta}>
            MRN: {patientId} • Encounter: #{encounterId}
          </Text>
        </View>

        {/* Note Type Selector */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Note Classification</Text>
          <View style={styles.chipRow}>
            {(['SOAP', 'PROGRESS', 'DISCHARGE', 'REFERRAL'] as const).map((type) => (
              <TouchableOpacity
                key={type}
                style={[styles.typeChip, noteType === type && styles.typeChipActive]}
                onPress={() => setNoteType(type)}>
                <Text style={[styles.typeChipText, noteType === type && styles.typeChipTextActive]}>
                  {type}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Fast Template Presets */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Quick Clinical Templates</Text>
          <View style={styles.chipRow}>
            <TouchableOpacity style={styles.templateChip} onPress={() => handleApplyTemplate('HTN')}>
              <Text style={styles.templateChipText}>⚡ Hypertension Follow-up</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.templateChip} onPress={() => handleApplyTemplate('URI')}>
              <Text style={styles.templateChipText}>⚡ Acute URI</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.templateChip} onPress={() => handleApplyTemplate('DM')}>
              <Text style={styles.templateChipText}>⚡ Diabetes Review</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Note Title */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Note Title *</Text>
          <TextInput
            style={styles.textInputSingle}
            value={title}
            onChangeText={setTitle}
            placeholder="Clinical Note Heading..."
            placeholderTextColor="#8FA3A1"
          />
        </View>

        {/* SOAP Section: S - Subjective */}
        <View style={styles.soapSectionCard}>
          <View style={styles.soapHeader}>
            <View style={[styles.letterBadge, { backgroundColor: '#E3F2FD' }]}>
              <Text style={[styles.letterText, { color: '#1565C0' }]}>S</Text>
            </View>
            <View>
              <Text style={styles.soapHeaderTitle}>Subjective</Text>
              <Text style={styles.soapHeaderSub}>Chief complaint, HPI, review of systems</Text>
            </View>
          </View>
          <TextInput
            style={styles.textArea}
            multiline
            numberOfLines={4}
            value={subjective}
            onChangeText={setSubjective}
            placeholder="Patient's reported symptoms, onset, triggers..."
            placeholderTextColor="#8FA3A1"
          />
        </View>

        {/* SOAP Section: O - Objective */}
        <View style={styles.soapSectionCard}>
          <View style={styles.soapHeader}>
            <View style={[styles.letterBadge, { backgroundColor: '#E8F5E9' }]}>
              <Text style={[styles.letterText, { color: '#2E7D32' }]}>O</Text>
            </View>
            <View>
              <Text style={styles.soapHeaderTitle}>Objective</Text>
              <Text style={styles.soapHeaderSub}>Vital signs, physical exam, laboratory readings</Text>
            </View>
          </View>
          <TextInput
            style={styles.textArea}
            multiline
            numberOfLines={4}
            value={objective}
            onChangeText={setObjective}
            placeholder="Physical examination findings, systemic vitals..."
            placeholderTextColor="#8FA3A1"
          />
        </View>

        {/* SOAP Section: A - Assessment */}
        <View style={styles.soapSectionCard}>
          <View style={styles.soapHeader}>
            <View style={[styles.letterBadge, { backgroundColor: '#FFF3E0' }]}>
              <Text style={[styles.letterText, { color: '#E65100' }]}>A</Text>
            </View>
            <View>
              <Text style={styles.soapHeaderTitle}>Assessment</Text>
              <Text style={styles.soapHeaderSub}>Clinical impression, ICD diagnosis, disease status</Text>
            </View>
          </View>
          <TextInput
            style={styles.textArea}
            multiline
            numberOfLines={3}
            value={assessment}
            onChangeText={setAssessment}
            placeholder="Working diagnosis, differentials, condition severity..."
            placeholderTextColor="#8FA3A1"
          />
        </View>

        {/* SOAP Section: P - Plan */}
        <View style={styles.soapSectionCard}>
          <View style={styles.soapHeader}>
            <View style={[styles.letterBadge, { backgroundColor: '#F3E5F5' }]}>
              <Text style={[styles.letterText, { color: '#7B1FA2' }]}>P</Text>
            </View>
            <View>
              <Text style={styles.soapHeaderTitle}>Plan</Text>
              <Text style={styles.soapHeaderSub}>Medications, lab orders, dietary counsel, review date</Text>
            </View>
          </View>
          <TextInput
            style={styles.textArea}
            multiline
            numberOfLines={4}
            value={plan}
            onChangeText={setPlan}
            placeholder="Therapeutic orders, investigation requisitions, follow-up..."
            placeholderTextColor="#8FA3A1"
          />
        </View>
      </ScrollView>

      {/* Save Button Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.saveBtn}
          disabled={isSaving}
          onPress={handleSave}>
          {isSaving ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.saveBtnText}>Save & Commit Clinical Note</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7F6',
  },
  header: {
    backgroundColor: '#005953',
    paddingTop: 48,
    paddingBottom: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerTitleWrap: {
    marginLeft: 12,
  },
  headerBadge: {
    color: '#80CBC4',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  scrollArea: {
    flex: 1,
    padding: 16,
  },
  patientCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#005953',
  },
  patientName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1A2E2C',
  },
  patientMeta: {
    fontSize: 11,
    color: '#637D7A',
    marginTop: 2,
  },
  section: {
    marginBottom: 14,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#496361',
    marginBottom: 6,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  typeChip: {
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    marginRight: 6,
    borderWidth: 1,
    borderColor: '#DFE8E6',
  },
  typeChipActive: {
    backgroundColor: '#005953',
    borderColor: '#005953',
  },
  typeChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#637D7A',
  },
  typeChipTextActive: {
    color: '#fff',
  },
  templateChip: {
    backgroundColor: '#E0F2F1',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 6,
    marginBottom: 6,
  },
  templateChipText: {
    color: '#005953',
    fontSize: 11,
    fontWeight: '700',
  },
  textInputSingle: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    fontSize: 13,
    color: '#1A2E2C',
    borderWidth: 1,
    borderColor: '#DFE8E6',
  },
  soapSectionCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  soapHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  letterBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  letterText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  soapHeaderTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1A2E2C',
  },
  soapHeaderSub: {
    fontSize: 10,
    color: '#8FA3A1',
  },
  textArea: {
    backgroundColor: '#F4F7F6',
    borderRadius: 8,
    padding: 10,
    fontSize: 12,
    color: '#1A2E2C',
    textAlignVertical: 'top',
    minHeight: 70,
    borderWidth: 1,
    borderColor: '#DFE8E6',
  },
  footer: {
    backgroundColor: '#fff',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E2EBE9',
  },
  saveBtn: {
    backgroundColor: '#005953',
    height: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveBtnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});

export default AddClinicalNoteScreen;
