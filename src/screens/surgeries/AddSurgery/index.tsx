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
import { recordSurgery } from '../../../store/surgeries/surgeriesSlice';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, 'AddSurgery'>;

const SURGERY_PRESETS = [
  {
    name: 'Coronary Angiography ± PTCA Stenting',
    ot: 'Cath Lab 01',
    anesthesia: 'LOCAL',
    destination: 'HDU',
    implant: 'Xience Sierra Everolimus DES 3.0 x 24mm',
  },
  {
    name: 'Laparoscopic Cholecystectomy',
    ot: 'Main OT 1',
    anesthesia: 'GENERAL',
    destination: 'RECOVERY_ROOM',
    implant: 'Titanium Hem-o-lok Clips (Medium-Large)',
  },
  {
    name: 'Open Inguinal Hernia Mesh Repair',
    ot: 'Main OT 2',
    anesthesia: 'SPINAL',
    destination: 'WARD',
    implant: 'Polypropylene Mesh 7.5 x 15cm',
  },
  {
    name: 'Emergency Appendectomy',
    ot: 'Emergency OT',
    anesthesia: 'GENERAL',
    destination: 'WARD',
    implant: '',
  },
];

export const AddSurgeryScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();
  const { isSaving } = useAppSelector((state) => state.surgeries);

  const initialPatientId = route.params?.patientId || 'PAT-001246';
  const initialPatientName = route.params?.patientName || 'Rahul Verma';
  const initialAdmissionId = route.params?.admissionId || 'ADM-2026-002';

  const [patientId] = useState(initialPatientId);
  const [patientName] = useState(initialPatientName);
  const [admissionId] = useState(initialAdmissionId);

  const [surgeryName, setSurgeryName] = useState('');
  const [otRoom, setOtRoom] = useState('Cath Lab 01');
  const [surgeryDate, setSurgeryDate] = useState(new Date().toISOString().split('T')[0]);
  const [startTime, setStartTime] = useState('09:30 AM');
  const [endTime, setEndTime] = useState('11:00 AM');
  const [assistantSurgeon, setAssistantSurgeon] = useState('Dr. Neha Patel');
  const [anesthesiologist, setAnesthesiologist] = useState('Dr. Amit Trivedi');
  const [anesthesiaType, setAnesthesiaType] = useState<'GENERAL' | 'SPINAL' | 'EPIDURAL' | 'REGIONAL_BLOCK' | 'LOCAL'>('LOCAL');
  const [preOpDiagnosis, setPreOpDiagnosis] = useState('');
  const [postOpDiagnosis, setPostOpDiagnosis] = useState('');
  const [findings, setFindings] = useState('');
  const [implantInput, setImplantInput] = useState('');
  const [implants, setImplants] = useState<string[]>([]);
  const [bloodLoss, setBloodLoss] = useState('20');
  const [postOpDestination, setPostOpDestination] = useState<'ICU' | 'HDU' | 'RECOVERY_ROOM' | 'WARD'>('HDU');

  const applyPreset = (preset: (typeof SURGERY_PRESETS)[0]) => {
    setSurgeryName(preset.name);
    setOtRoom(preset.ot);
    setAnesthesiaType(preset.anesthesia as any);
    setPostOpDestination(preset.destination as any);
    if (preset.implant && !implants.includes(preset.implant)) {
      setImplants([preset.implant]);
    }
  };

  const addImplant = () => {
    if (implantInput.trim() && !implants.includes(implantInput.trim())) {
      setImplants([...implants, implantInput.trim()]);
      setImplantInput('');
    }
  };

  const removeImplant = (index: number) => {
    setImplants(implants.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    if (!surgeryName.trim()) {
      Alert.alert('Required Field', 'Please provide a surgery or procedure name.');
      return;
    }
    if (!preOpDiagnosis.trim()) {
      Alert.alert('Required Field', 'Please provide the pre-operative diagnosis.');
      return;
    }
    if (!postOpDiagnosis.trim()) {
      Alert.alert('Required Field', 'Please provide the post-operative diagnosis.');
      return;
    }
    if (!findings.trim()) {
      Alert.alert('Required Field', 'Please enter operative findings and surgical notes.');
      return;
    }

    try {
      await dispatch(
        recordSurgery({
          admission_id: admissionId,
          patient_id: patientId,
          patient_name: patientName,
          surgery_name: surgeryName.trim(),
          ot_room: otRoom.trim(),
          facility_name: 'City Care Hospital',
          surgery_date: surgeryDate,
          start_time: startTime,
          end_time: endTime,
          assistant_surgeon: assistantSurgeon.trim(),
          anesthesiologist: anesthesiologist.trim(),
          anesthesia_type: anesthesiaType,
          pre_op_diagnosis: preOpDiagnosis.trim(),
          post_op_diagnosis: postOpDiagnosis.trim(),
          operative_findings: findings.trim(),
          implants_used: implants,
          blood_loss_ml: parseInt(bloodLoss, 10) || 0,
          post_op_destination: postOpDestination,
        })
      ).unwrap();

      Alert.alert('Surgery Logged', 'Operative report recorded and signed successfully.', [
        { text: 'View Records', onPress: () => navigation.goBack() },
      ]);
    } catch (err: any) {
      Alert.alert('Error', err || 'Failed to record surgery report.');
    }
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
          <Text style={styles.headerTitle}>Record Surgical Operation</Text>
          <Text style={styles.headerSubtitle}>Operative Note & Implants Log</Text>
        </View>
      </View>

      <ScrollView style={styles.formContent} contentContainerStyle={styles.formContainer}>
        {/* Patient Context Banner */}
        <View style={styles.patientBanner}>
          <MaterialCommunityIcons name="account-circle" size={40} color="#005953" />
          <View style={styles.patientBannerText}>
            <Text style={styles.patientName}>{patientName}</Text>
            <Text style={styles.patientId}>
              Patient ID: {patientId} • Admission: {admissionId}
            </Text>
          </View>
        </View>

        {/* Surgical Operation Presets */}
        <Text style={styles.sectionTitle}>Surgical Templates</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.presetsScroll}>
          {SURGERY_PRESETS.map((p, idx) => (
            <TouchableOpacity
              key={idx}
              style={[styles.presetCard, surgeryName === p.name && styles.presetCardActive]}
              onPress={() => applyPreset(p)}
              activeOpacity={0.8}
            >
              <Text style={[styles.presetName, surgeryName === p.name && styles.presetNameActive]} numberOfLines={1}>
                {p.name}
              </Text>
              <Text style={styles.presetOT}>{p.ot}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Surgery Name */}
        <Text style={styles.label}>Surgery / Procedure Title *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Coronary Angiography ± PTCA Stenting"
          placeholderTextColor="#94A3B8"
          value={surgeryName}
          onChangeText={setSurgeryName}
        />

        {/* OT Room & Date */}
        <View style={styles.dualRow}>
          <View style={styles.dualCol}>
            <Text style={styles.label}>OT Theater Room</Text>
            <TextInput
              style={styles.input}
              value={otRoom}
              onChangeText={setOtRoom}
              placeholder="e.g. Cath Lab 01"
              placeholderTextColor="#94A3B8"
            />
          </View>
          <View style={styles.dualCol}>
            <Text style={styles.label}>Surgery Date</Text>
            <TextInput
              style={styles.input}
              value={surgeryDate}
              onChangeText={setSurgeryDate}
              placeholder="YYYY-MM-DD"
              placeholderTextColor="#94A3B8"
            />
          </View>
        </View>

        {/* Start and End Times */}
        <View style={styles.dualRow}>
          <View style={styles.dualCol}>
            <Text style={styles.label}>Start Time</Text>
            <TextInput
              style={styles.input}
              value={startTime}
              onChangeText={setStartTime}
              placeholder="HH:MM AM"
              placeholderTextColor="#94A3B8"
            />
          </View>
          <View style={styles.dualCol}>
            <Text style={styles.label}>End Time</Text>
            <TextInput
              style={styles.input}
              value={endTime}
              onChangeText={setEndTime}
              placeholder="HH:MM AM"
              placeholderTextColor="#94A3B8"
            />
          </View>
        </View>

        {/* Surgical Team */}
        <Text style={styles.label}>Assistant Surgeon</Text>
        <TextInput
          style={styles.input}
          value={assistantSurgeon}
          onChangeText={setAssistantSurgeon}
          placeholder="Doctor name"
          placeholderTextColor="#94A3B8"
        />

        <Text style={styles.label}>Anesthesiologist</Text>
        <TextInput
          style={styles.input}
          value={anesthesiologist}
          onChangeText={setAnesthesiologist}
          placeholder="Anesthesiologist name"
          placeholderTextColor="#94A3B8"
        />

        {/* Anesthesia Type */}
        <Text style={styles.label}>Anesthesia Type</Text>
        <View style={styles.chipsRow}>
          {(['LOCAL', 'SPINAL', 'EPIDURAL', 'GENERAL', 'REGIONAL_BLOCK'] as const).map((anes) => (
            <TouchableOpacity
              key={anes}
              style={[styles.choiceChip, anesthesiaType === anes && styles.choiceChipActive]}
              onPress={() => setAnesthesiaType(anes)}
            >
              <Text style={[styles.choiceChipText, anesthesiaType === anes && styles.choiceChipTextActive]}>
                {anes.replace('_', ' ')}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Pre-Op Diagnosis */}
        <Text style={styles.label}>Pre-Operative Diagnosis *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Unstable Angina / Hypertensive Heart Disease"
          placeholderTextColor="#94A3B8"
          value={preOpDiagnosis}
          onChangeText={setPreOpDiagnosis}
        />

        {/* Post-Op Diagnosis */}
        <Text style={styles.label}>Post-Operative Diagnosis *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Single Vessel CAD (90% LAD stenosis), Successful DES Stenting"
          placeholderTextColor="#94A3B8"
          value={postOpDiagnosis}
          onChangeText={setPostOpDiagnosis}
        />

        {/* Operative Findings Narrative */}
        <Text style={styles.label}>Operative Findings & Procedure Narrative *</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Surgical approach, anatomy identified, pathology visualized, interventions performed, hemostasis, closure..."
          placeholderTextColor="#94A3B8"
          multiline
          numberOfLines={4}
          value={findings}
          onChangeText={setFindings}
        />

        {/* Implants Logged */}
        <Text style={styles.label}>Implants & Prosthetics Logged</Text>
        <View style={styles.implantInputRow}>
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="e.g. Xience Sierra Everolimus DES 3.0 x 24mm (Lot: 994201)"
            placeholderTextColor="#94A3B8"
            value={implantInput}
            onChangeText={setImplantInput}
          />
          <TouchableOpacity style={styles.addImplantBtn} onPress={addImplant}>
            <MaterialCommunityIcons name="plus" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {implants.length > 0 && (
          <View style={styles.implantsContainer}>
            {implants.map((imp, idx) => (
              <View key={idx} style={styles.implantTag}>
                <MaterialCommunityIcons name="nut" size={14} color="#005953" style={{ marginRight: 4 }} />
                <Text style={styles.implantTagText}>{imp}</Text>
                <TouchableOpacity onPress={() => removeImplant(idx)}>
                  <MaterialCommunityIcons name="close-circle" size={16} color="#64748B" style={{ marginLeft: 6 }} />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        {/* Estimated Blood Loss */}
        <View style={styles.dualRow}>
          <View style={styles.dualCol}>
            <Text style={styles.label}>Estimated Blood Loss (mL)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 50"
              placeholderTextColor="#94A3B8"
              keyboardType="numeric"
              value={bloodLoss}
              onChangeText={setBloodLoss}
            />
          </View>
          <View style={styles.dualCol}>
            <Text style={styles.label}>Post-Op Destination</Text>
            <View style={styles.destinationPicker}>
              {(['HDU', 'ICU', 'RECOVERY_ROOM', 'WARD'] as const).map((dest) => (
                <TouchableOpacity
                  key={dest}
                  style={[styles.destChip, postOpDestination === dest && styles.destChipActive]}
                  onPress={() => setPostOpDestination(dest)}
                >
                  <Text style={[styles.destChipText, postOpDestination === dest && styles.destChipTextActive]}>
                    {dest === 'RECOVERY_ROOM' ? 'RECOVERY' : dest}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Action Button */}
        <TouchableOpacity
          style={styles.submitBtn}
          onPress={handleSave}
          disabled={isSaving}
          activeOpacity={0.8}
        >
          {isSaving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <MaterialCommunityIcons name="check-decagram" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
              <Text style={styles.submitBtnText}>Save Operative Report</Text>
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
  formContent: {
    flex: 1,
  },
  formContainer: {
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
    marginLeft: 10,
    flex: 1,
  },
  patientName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#005953',
  },
  patientId: {
    fontSize: 12,
    color: '#007A72',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#475569',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  presetsScroll: {
    marginBottom: 16,
  },
  presetCard: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginRight: 10,
    maxWidth: 220,
  },
  presetCardActive: {
    borderColor: '#005953',
    backgroundColor: '#F0FDF4',
  },
  presetName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E293B',
  },
  presetNameActive: {
    color: '#005953',
    fontWeight: '700',
  },
  presetOT: {
    fontSize: 12,
    color: '#005953',
    fontWeight: '700',
    marginTop: 4,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
    marginTop: 10,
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
    minHeight: 90,
    textAlignVertical: 'top',
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 4,
  },
  choiceChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  choiceChipActive: {
    backgroundColor: '#005953',
    borderColor: '#005953',
  },
  choiceChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  choiceChipTextActive: {
    color: '#FFFFFF',
  },
  dualRow: {
    flexDirection: 'row',
    gap: 12,
  },
  dualCol: {
    flex: 1,
  },
  implantInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addImplantBtn: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#005953',
    justifyContent: 'center',
    alignItems: 'center',
  },
  implantsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  implantTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F7F5',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#CCF0EB',
  },
  implantTagText: {
    fontSize: 12,
    color: '#005953',
    fontWeight: '600',
  },
  destinationPicker: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  destChip: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  destChipActive: {
    backgroundColor: '#005953',
    borderColor: '#005953',
  },
  destChipText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#475569',
  },
  destChipTextActive: {
    color: '#FFFFFF',
  },
  submitBtn: {
    backgroundColor: '#005953',
    borderRadius: 12,
    height: 50,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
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

export default AddSurgeryScreen;
