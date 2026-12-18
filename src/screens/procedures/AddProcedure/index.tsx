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
import { recordProcedure } from '../../../store/procedures/proceduresSlice';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, 'AddProcedure'>;

const PROCEDURE_PRESETS = [
  { name: 'Wound Debridement & Suturing', category: 'MINOR_OT', anesthesia: 'LOCAL', fee: 2500 },
  { name: 'Therapeutic Thoracentesis (Pleural Tap)', category: 'THERAPEUTIC', anesthesia: 'LOCAL', fee: 3500 },
  { name: 'Incision & Drainage of Abscess (I&D)', category: 'MINOR_OT', anesthesia: 'LOCAL', fee: 3000 },
  { name: 'Central Venous Catheterization', category: 'MINOR_OT', anesthesia: 'LOCAL', fee: 4500 },
  { name: 'Diagnostic Lumbar Puncture', category: 'DIAGNOSTIC', anesthesia: 'LOCAL', fee: 4000 },
  { name: 'Superficial Foreign Body Removal', category: 'THERAPEUTIC', anesthesia: 'LOCAL', fee: 2000 },
];

export const AddProcedureScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();
  const { isSaving } = useAppSelector((state) => state.procedures);

  const initialPatientId = route.params?.patientId || 'PAT-001245';
  const initialPatientName = route.params?.patientName || 'Priya Sharma';

  const [patientId] = useState(initialPatientId);
  const [patientName] = useState(initialPatientName);
  const [procedureName, setProcedureName] = useState('');
  const [category, setCategory] = useState<'DIAGNOSTIC' | 'THERAPEUTIC' | 'MINOR_OT' | 'EMERGENCY'>('THERAPEUTIC');
  const [anesthesiaType, setAnesthesiaType] = useState<'LOCAL' | 'TOPICAL' | 'CONSCIOUS_SEDATION' | 'NONE'>('LOCAL');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState(
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  );
  const [facilityName, setFacilityName] = useState('Sharma Heart Care Clinic / Minor OT');
  const [indication, setIndication] = useState('');
  const [findings, setFindings] = useState('');
  const [complications, setComplications] = useState('Nil. Hemostasis achieved. Patient tolerated well.');
  const [postProcedureCare, setPostProcedureCare] = useState('Monitor vital signs Q2H for 4 hours. Keep dressing clean and dry.');
  const [fee, setFee] = useState('2500');

  const applyPreset = (preset: (typeof PROCEDURE_PRESETS)[0]) => {
    setProcedureName(preset.name);
    setCategory(preset.category as any);
    setAnesthesiaType(preset.anesthesia as any);
    setFee(preset.fee.toString());
  };

  const handleSave = async () => {
    if (!procedureName.trim()) {
      Alert.alert('Required Field', 'Please provide a procedure name.');
      return;
    }
    if (!indication.trim()) {
      Alert.alert('Required Field', 'Please provide the clinical indication.');
      return;
    }
    if (!findings.trim()) {
      Alert.alert('Required Field', 'Please provide operative findings.');
      return;
    }

    try {
      await dispatch(
        recordProcedure({
          patient_id: patientId,
          patient_name: patientName,
          procedure_name: procedureName.trim(),
          category,
          date,
          time,
          facility_name: facilityName.trim(),
          anesthesia_type: anesthesiaType,
          indication: indication.trim(),
          findings: findings.trim(),
          complications: complications.trim(),
          post_procedure_care: postProcedureCare.trim(),
          fee: parseFloat(fee) || 0,
        })
      ).unwrap();

      Alert.alert('Procedure Recorded', 'The procedure record has been saved and signed.', [
        { text: 'View Records', onPress: () => navigation.goBack() },
      ]);
    } catch (err: any) {
      Alert.alert('Error', err || 'Failed to record procedure.');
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
          <Text style={styles.headerTitle}>Record Procedure</Text>
          <Text style={styles.headerSubtitle}>Minor OT & Clinical Intervention Note</Text>
        </View>
      </View>

      <ScrollView style={styles.formContent} contentContainerStyle={styles.formContainer}>
        {/* Patient Context Card */}
        <View style={styles.patientBanner}>
          <MaterialCommunityIcons name="account-circle" size={40} color="#005953" />
          <View style={styles.patientBannerText}>
            <Text style={styles.patientName}>{patientName}</Text>
            <Text style={styles.patientId}>ID: {patientId} • Attending: Dr. Mohammed Kaif</Text>
          </View>
        </View>

        {/* Quick Presets */}
        <Text style={styles.sectionTitle}>Common Procedure Templates</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.presetsScroll}>
          {PROCEDURE_PRESETS.map((p, idx) => (
            <TouchableOpacity
              key={idx}
              style={[styles.presetCard, procedureName === p.name && styles.presetCardActive]}
              onPress={() => applyPreset(p)}
              activeOpacity={0.8}
            >
              <Text style={[styles.presetName, procedureName === p.name && styles.presetNameActive]} numberOfLines={1}>
                {p.name}
              </Text>
              <Text style={styles.presetFee}>₹{p.fee}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Procedure Name */}
        <Text style={styles.label}>Procedure Name *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Wound Debridement & Suturing"
          placeholderTextColor="#94A3B8"
          value={procedureName}
          onChangeText={setProcedureName}
        />

        {/* Category Picker */}
        <Text style={styles.label}>Intervention Category</Text>
        <View style={styles.chipsRow}>
          {(['THERAPEUTIC', 'MINOR_OT', 'DIAGNOSTIC', 'EMERGENCY'] as const).map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.choiceChip, category === cat && styles.choiceChipActive]}
              onPress={() => setCategory(cat)}
            >
              <Text style={[styles.choiceChipText, category === cat && styles.choiceChipTextActive]}>
                {cat.replace('_', ' ')}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Anesthesia Type */}
        <Text style={styles.label}>Anesthesia Type</Text>
        <View style={styles.chipsRow}>
          {(['LOCAL', 'TOPICAL', 'CONSCIOUS_SEDATION', 'NONE'] as const).map((anes) => (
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

        {/* Date & Time Row */}
        <View style={styles.dualRow}>
          <View style={styles.dualCol}>
            <Text style={styles.label}>Date</Text>
            <TextInput
              style={styles.input}
              value={date}
              onChangeText={setDate}
              placeholder="YYYY-MM-DD"
              placeholderTextColor="#94A3B8"
            />
          </View>
          <View style={styles.dualCol}>
            <Text style={styles.label}>Time</Text>
            <TextInput
              style={styles.input}
              value={time}
              onChangeText={setTime}
              placeholder="HH:MM AM/PM"
              placeholderTextColor="#94A3B8"
            />
          </View>
        </View>

        {/* Clinical Indication */}
        <Text style={styles.label}>Clinical Indication *</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Reason for intervention, diagnosis, clinical presentation..."
          placeholderTextColor="#94A3B8"
          multiline
          numberOfLines={3}
          value={indication}
          onChangeText={setIndication}
        />

        {/* Operative Findings */}
        <Text style={styles.label}>Operative Findings & Technique *</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Aseptic prep, incision site, technique, aspirate volume, sutures used..."
          placeholderTextColor="#94A3B8"
          multiline
          numberOfLines={4}
          value={findings}
          onChangeText={setFindings}
        />

        {/* Complications */}
        <Text style={styles.label}>Complications / Tolerance</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Nil. Hemostasis achieved."
          placeholderTextColor="#94A3B8"
          value={complications}
          onChangeText={setComplications}
        />

        {/* Post-Procedure Care */}
        <Text style={styles.label}>Post-Procedure Nursing & Discharge Orders</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Wound dressing instructions, pain control, observation period..."
          placeholderTextColor="#94A3B8"
          multiline
          numberOfLines={3}
          value={postProcedureCare}
          onChangeText={setPostProcedureCare}
        />

        {/* Fee */}
        <Text style={styles.label}>Procedure Fee (₹)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 2500"
          placeholderTextColor="#94A3B8"
          keyboardType="numeric"
          value={fee}
          onChangeText={setFee}
        />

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
              <Text style={styles.submitBtnText}>Save & Finalize Procedure</Text>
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
  presetFee: {
    fontSize: 12,
    color: '#16A34A',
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
    minHeight: 80,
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

export default AddProcedureScreen;
