import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Modal,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { searchMedications, savePrescription } from '../../../store/prescription/prescriptionSlice';
import { MedicationMasterItem } from '../../../api/mock/mockData';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'PrescriptionScreen'>;
type RouteProps = RouteProp<RootStackParamList, 'PrescriptionScreen'>;

interface LocalMedItem {
  id: string;
  medication_id?: string;
  name: string;
  dosage_form: 'Tablet' | 'Capsule' | 'Syrup' | 'Injection' | 'Ointment' | 'Inhaler' | 'Drops';
  frequency: 'OD' | 'BD' | 'TID' | 'QID' | 'SOS';
  timing: 'BEFORE_FOOD' | 'AFTER_FOOD' | 'WITH_FOOD' | 'EMPTY_STOMACH' | 'BEDTIME';
  duration_days: number;
  quantity: number;
  instructions: string;
}

export const PrescriptionScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const episodeId = route.params?.episodeId || 'EP-2026-8801';
  const patientName = route.params?.patientName || 'Priya Sharma';

  const { medicationSearchResults, isSearchingMeds, isSavingRx } = useAppSelector(
    (state) => state.prescription
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [prescribedList, setPrescribedList] = useState<LocalMedItem[]>([
    {
      id: 'init_1',
      medication_id: 'med_001',
      name: 'Telmisartan 40mg',
      dosage_form: 'Tablet',
      frequency: 'OD',
      timing: 'AFTER_FOOD',
      duration_days: 14,
      quantity: 14,
      instructions: 'Take once daily after breakfast. Monitor morning blood pressure.',
    },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [medName, setMedName] = useState('');
  const [dosageForm, setDosageForm] = useState<'Tablet' | 'Capsule' | 'Syrup' | 'Injection' | 'Ointment' | 'Inhaler' | 'Drops'>('Tablet');
  const [frequency, setFrequency] = useState<'OD' | 'BD' | 'TID' | 'QID' | 'SOS'>('OD');
  const [timing, setTiming] = useState<'BEFORE_FOOD' | 'AFTER_FOOD' | 'WITH_FOOD' | 'EMPTY_STOMACH' | 'BEDTIME'>('AFTER_FOOD');
  const [durationDays, setDurationDays] = useState('7');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [generalAdvice, setGeneralAdvice] = useState('Limit sodium intake to <2g/day. 30 min daily brisk walking. Avoid sudden posture changes.');
  const [followUpDate, setFollowUpDate] = useState('2026-11-01');

  useEffect(() => {
    if (searchQuery.trim().length >= 2) {
      dispatch(searchMedications(searchQuery.trim()));
    }
  }, [searchQuery, dispatch]);

  const handleSelectSearchedMed = (item: MedicationMasterItem) => {
    setMedName(item.name);
    setDosageForm(item.dosage_form);
    setSearchQuery('');
    setModalVisible(true);
  };

  const handleAddMedication = () => {
    if (!medName.trim()) {
      Alert.alert('Required Field', 'Please provide a medication name.');
      return;
    }

    const days = parseInt(durationDays, 10) || 7;
    const qtyMultiplier = frequency === 'OD' ? 1 : frequency === 'BD' ? 2 : frequency === 'TID' ? 3 : frequency === 'QID' ? 4 : 1;
    const calculatedQty = days * qtyMultiplier;

    const newItem: LocalMedItem = {
      id: 'rx_' + Date.now(),
      name: medName.trim(),
      dosage_form: dosageForm,
      frequency,
      timing,
      duration_days: days,
      quantity: calculatedQty,
      instructions: specialInstructions.trim(),
    };

    setPrescribedList((prev) => [...prev, newItem]);
    setModalVisible(false);
    resetForm();
  };

  const resetForm = () => {
    setMedName('');
    setDosageForm('Tablet');
    setFrequency('OD');
    setTiming('AFTER_FOOD');
    setDurationDays('7');
    setSpecialInstructions('');
  };

  const handleRemoveMedication = (id: string) => {
    setPrescribedList((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSaveAndProceed = async () => {
    if (prescribedList.length === 0) {
      Alert.alert('No Medications', 'Please prescribe at least one medication or confirm clinical advice.');
      return;
    }

    try {
      await dispatch(
        savePrescription({
          episodeId,
          payload: {
            medications: prescribedList.map((m) => ({
              medication_id: m.medication_id,
              name: m.name,
              dosage_form: m.dosage_form,
              frequency: m.frequency,
              timing: m.timing,
              duration_days: m.duration_days,
              quantity: m.quantity,
              instructions: m.instructions,
            })),
            general_advice: generalAdvice,
            follow_up_date: followUpDate,
          },
        })
      ).unwrap();

      navigation.navigate('ConsultationSummary', { episodeId });
    } catch (err: any) {
      Alert.alert('Error', err || 'Failed to save prescription draft.');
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
          <Text style={styles.headerBadge}>SCREEN D28 • PRESCRIPTION</Text>
          <Text style={styles.headerTitle}>e-Prescription Builder</Text>
        </View>
        <View style={styles.stepBadge}>
          <Text style={styles.stepBadgeText}>Step 3/4</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollArea} showsVerticalScrollIndicator={false}>
        {/* Patient Context Card */}
        <View style={styles.patientBanner}>
          <View style={styles.patientAvatar}>
            <Text style={styles.avatarText}>{patientName.charAt(0)}</Text>
          </View>
          <View style={styles.patientInfo}>
            <Text style={styles.patientName}>{patientName}</Text>
            <Text style={styles.patientMeta}>32 Y • Female • Episode: {episodeId}</Text>
          </View>
          <View style={styles.allergyBadge}>
            <Text style={styles.allergyText}>No Known Allergies</Text>
          </View>
        </View>

        {/* Drug Search Section */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Search Pharmacopoeia</Text>
          <Text style={styles.sectionSubtitle}>Search from accredited CDSCO / FDA drug directory</Text>
          <View style={styles.searchBar}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search drug by brand or generic name..."
              placeholderTextColor="#8FA3A1"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {isSearchingMeds && <ActivityIndicator size="small" color="#005953" />}
          </View>

          {/* Quick presets */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
            {['Telmisartan 40mg', 'Amlodipine 5mg', 'Pantoprazole 40mg', 'Paracetamol 650mg', 'Metformin 500mg'].map(
              (name) => (
                <TouchableOpacity
                  key={name}
                  style={styles.presetChip}
                  onPress={() => {
                    setMedName(name);
                    setModalVisible(true);
                  }}>
                  <Text style={styles.presetChipText}>+ {name}</Text>
                </TouchableOpacity>
              )
            )}
          </ScrollView>

          {/* Search Dropdown Results */}
          {medicationSearchResults.length > 0 && searchQuery.trim().length > 0 && (
            <View style={styles.dropdownContainer}>
              {medicationSearchResults.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.dropdownItem}
                  onPress={() => handleSelectSearchedMed(item)}>
                  <View style={styles.dropdownInfo}>
                    <Text style={styles.dropMedName}>{item.name}</Text>
                    <Text style={styles.dropMedGeneric}>
                      {item.generic_name} • {item.category}
                    </Text>
                  </View>
                  <Text style={styles.addIcon}>＋</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <TouchableOpacity style={styles.customAddButton} onPress={() => setModalVisible(true)}>
            <Text style={styles.customAddText}>+ Add Custom Medication</Text>
          </TouchableOpacity>
        </View>

        {/* Prescribed Medications List */}
        <View style={styles.sectionCard}>
          <View style={styles.listHeader}>
            <Text style={styles.sectionTitle}>Prescribed Medications ({prescribedList.length})</Text>
            <Text style={styles.regulatoryTag}>CDSCO Compliant</Text>
          </View>

          {prescribedList.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No medications added yet.</Text>
              <Text style={styles.emptySubText}>Search or tap above to prescribe medication.</Text>
            </View>
          ) : (
            prescribedList.map((item, index) => (
              <View key={item.id} style={styles.medCard}>
                <View style={styles.medCardHeader}>
                  <View style={styles.indexCircle}>
                    <Text style={styles.indexNumber}>{index + 1}</Text>
                  </View>
                  <View style={styles.medTitleBlock}>
                    <Text style={styles.medCardName}>{item.name}</Text>
                    <Text style={styles.medCardForm}>{item.dosage_form}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => handleRemoveMedication(item.id)}>
                    <Text style={styles.deleteIcon}>✕</Text>
                  </TouchableOpacity>
                </View>

                {/* Badges */}
                <View style={styles.tagsContainer}>
                  <View style={styles.badgePill}>
                    <Text style={styles.badgePillText}>{item.frequency}</Text>
                  </View>
                  <View style={[styles.badgePill, styles.timingPill]}>
                    <Text style={styles.badgePillText}>{item.timing.replace('_', ' ')}</Text>
                  </View>
                  <View style={[styles.badgePill, styles.durationPill]}>
                    <Text style={styles.badgePillText}>{item.duration_days} Days (Qty: {item.quantity})</Text>
                  </View>
                </View>

                {item.instructions ? (
                  <View style={styles.instructionsBox}>
                    <Text style={styles.instructionsText}>💬 {item.instructions}</Text>
                  </View>
                ) : null}
              </View>
            ))
          )}
        </View>

        {/* Lifestyle & Clinical Advice */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>General & Lifestyle Advice</Text>
          <TextInput
            style={styles.adviceInput}
            multiline
            numberOfLines={3}
            placeholder="Dietary instructions, exercise recommendations, and warning signs..."
            placeholderTextColor="#8FA3A1"
            value={generalAdvice}
            onChangeText={setGeneralAdvice}
          />

          <Text style={[styles.sectionTitle, { marginTop: 16 }]}>Follow-up Schedule</Text>
          <View style={styles.followUpRow}>
            {['1 Week', '2 Weeks', '1 Month', 'SOS'].map((preset) => (
              <TouchableOpacity
                key={preset}
                style={[
                  styles.followUpChip,
                  (preset === '2 Weeks' && followUpDate === '2026-11-01') && styles.followUpChipActive,
                ]}
                onPress={() => setFollowUpDate(preset === '2 Weeks' ? '2026-11-01' : '2026-10-25')}>
                <Text
                  style={[
                    styles.followUpChipText,
                    (preset === '2 Weeks' && followUpDate === '2026-11-01') && styles.followUpChipTextActive,
                  ]}>
                  {preset}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Sticky Action Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSaveAndProceed}
          disabled={isSavingRx}>
          {isSavingRx ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.submitButtonText}>Save & Proceed to Review →</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Add Medication Modal */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Medication</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.modalCloseText}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Medicine Name */}
              <Text style={styles.fieldLabel}>Medication & Strength *</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="e.g. Telmisartan 40mg"
                placeholderTextColor="#8FA3A1"
                value={medName}
                onChangeText={setMedName}
              />

              {/* Dosage Form */}
              <Text style={styles.fieldLabel}>Dosage Form</Text>
              <View style={styles.chipGrid}>
                {(['Tablet', 'Capsule', 'Syrup', 'Injection', 'Ointment', 'Inhaler', 'Drops'] as const).map(
                  (form) => (
                    <TouchableOpacity
                      key={form}
                      style={[styles.modalChip, dosageForm === form && styles.modalChipActive]}
                      onPress={() => setDosageForm(form)}>
                      <Text style={[styles.modalChipText, dosageForm === form && styles.modalChipTextActive]}>
                        {form}
                      </Text>
                    </TouchableOpacity>
                  )
                )}
              </View>

              {/* Frequency */}
              <Text style={styles.fieldLabel}>Frequency (Dosage Schedule)</Text>
              <View style={styles.chipGrid}>
                {[
                  { key: 'OD', label: 'OD (Once Daily)' },
                  { key: 'BD', label: 'BD (Twice Daily)' },
                  { key: 'TID', label: 'TID (3x Daily)' },
                  { key: 'QID', label: 'QID (4x Daily)' },
                  { key: 'SOS', label: 'SOS (As Needed)' },
                ].map((item) => (
                  <TouchableOpacity
                    key={item.key}
                    style={[styles.modalChip, frequency === item.key && styles.modalChipActive]}
                    onPress={() => setFrequency(item.key as any)}>
                    <Text style={[styles.modalChipText, frequency === item.key && styles.modalChipTextActive]}>
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Timing */}
              <Text style={styles.fieldLabel}>Food Relation / Timing</Text>
              <View style={styles.chipGrid}>
                {[
                  { key: 'BEFORE_FOOD', label: 'Before Food' },
                  { key: 'AFTER_FOOD', label: 'After Food' },
                  { key: 'WITH_FOOD', label: 'With Food' },
                  { key: 'EMPTY_STOMACH', label: 'Empty Stomach' },
                  { key: 'BEDTIME', label: 'At Bedtime' },
                ].map((item) => (
                  <TouchableOpacity
                    key={item.key}
                    style={[styles.modalChip, timing === item.key && styles.modalChipActive]}
                    onPress={() => setTiming(item.key as any)}>
                    <Text style={[styles.modalChipText, timing === item.key && styles.modalChipTextActive]}>
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Duration */}
              <Text style={styles.fieldLabel}>Duration (Days)</Text>
              <TextInput
                style={styles.modalInput}
                keyboardType="numeric"
                placeholder="7"
                placeholderTextColor="#8FA3A1"
                value={durationDays}
                onChangeText={setDurationDays}
              />

              {/* Special Instructions */}
              <Text style={styles.fieldLabel}>Special Pharmacy / Patient Note</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="e.g. Drink plenty of fluids, do not crush tablet"
                placeholderTextColor="#8FA3A1"
                value={specialInstructions}
                onChangeText={setSpecialInstructions}
              />

              <TouchableOpacity style={styles.modalAddButton} onPress={handleAddMedication}>
                <Text style={styles.modalAddButtonText}>Add to Prescription</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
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
    justifyContent: 'space-between',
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
    flex: 1,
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
  stepBadge: {
    backgroundColor: 'rgba(0, 168, 132, 0.25)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  stepBadgeText: {
    color: '#E6F7F5',
    fontSize: 12,
    fontWeight: '700',
  },
  scrollArea: {
    flex: 1,
    padding: 16,
  },
  patientBanner: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  patientAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E0F2F1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#005953',
    fontSize: 18,
    fontWeight: 'bold',
  },
  patientInfo: {
    flex: 1,
    marginLeft: 12,
  },
  patientName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A2E2C',
  },
  patientMeta: {
    fontSize: 12,
    color: '#637D7A',
    marginTop: 2,
  },
  allergyBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  allergyText: {
    color: '#2E7D32',
    fontSize: 11,
    fontWeight: '600',
  },
  sectionCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A2E2C',
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#637D7A',
    marginTop: 2,
    marginBottom: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F7F6',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
    borderWidth: 1,
    borderColor: '#DFE8E6',
  },
  searchIcon: {
    fontSize: 14,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#1A2E2C',
  },
  chipRow: {
    marginTop: 10,
    flexDirection: 'row',
  },
  presetChip: {
    backgroundColor: '#E0F2F1',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
  },
  presetChipText: {
    color: '#005953',
    fontSize: 12,
    fontWeight: '600',
  },
  dropdownContainer: {
    marginTop: 8,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DFE8E6',
    overflow: 'hidden',
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F4F7F6',
  },
  dropdownInfo: {
    flex: 1,
  },
  dropMedName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1A2E2C',
  },
  dropMedGeneric: {
    fontSize: 11,
    color: '#637D7A',
    marginTop: 2,
  },
  addIcon: {
    fontSize: 18,
    color: '#005953',
    fontWeight: 'bold',
  },
  customAddButton: {
    marginTop: 12,
    alignItems: 'center',
    paddingVertical: 10,
    backgroundColor: '#E6F7F5',
    borderRadius: 8,
  },
  customAddText: {
    color: '#005953',
    fontSize: 13,
    fontWeight: '700',
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  regulatoryTag: {
    fontSize: 11,
    color: '#00A884',
    fontWeight: '600',
  },
  emptyState: {
    paddingVertical: 24,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#637D7A',
  },
  emptySubText: {
    fontSize: 12,
    color: '#8FA3A1',
    marginTop: 4,
  },
  medCard: {
    backgroundColor: '#FAFCFC',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E2EBE9',
    marginBottom: 10,
  },
  medCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  indexCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#005953',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  indexNumber: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  medTitleBlock: {
    flex: 1,
  },
  medCardName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A2E2C',
  },
  medCardForm: {
    fontSize: 11,
    color: '#637D7A',
  },
  deleteButton: {
    padding: 6,
  },
  deleteIcon: {
    color: '#E53935',
    fontSize: 14,
    fontWeight: 'bold',
  },
  tagsContainer: {
    flexDirection: 'row',
    marginTop: 8,
    flexWrap: 'wrap',
  },
  badgePill: {
    backgroundColor: '#E0F2F1',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginRight: 6,
    marginBottom: 4,
  },
  timingPill: {
    backgroundColor: '#FFF3E0',
  },
  durationPill: {
    backgroundColor: '#E8EAF6',
  },
  badgePillText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#005953',
  },
  instructionsBox: {
    marginTop: 8,
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 6,
    borderLeftWidth: 3,
    borderLeftColor: '#00A884',
  },
  instructionsText: {
    fontSize: 11,
    color: '#496361',
  },
  adviceInput: {
    backgroundColor: '#F4F7F6',
    borderRadius: 8,
    padding: 10,
    fontSize: 12,
    color: '#1A2E2C',
    textAlignVertical: 'top',
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#DFE8E6',
  },
  followUpRow: {
    flexDirection: 'row',
    marginTop: 8,
    justifyContent: 'space-between',
  },
  followUpChip: {
    flex: 1,
    backgroundColor: '#F4F7F6',
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 8,
    marginHorizontal: 3,
    borderWidth: 1,
    borderColor: '#DFE8E6',
  },
  followUpChipActive: {
    backgroundColor: '#005953',
    borderColor: '#005953',
  },
  followUpChipText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#637D7A',
  },
  followUpChipTextActive: {
    color: '#fff',
  },
  footer: {
    backgroundColor: '#fff',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E2EBE9',
  },
  submitButton: {
    backgroundColor: '#005953',
    height: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1A2E2C',
  },
  modalCloseText: {
    fontSize: 18,
    color: '#8FA3A1',
    fontWeight: 'bold',
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#496361',
    marginTop: 12,
    marginBottom: 6,
  },
  modalInput: {
    backgroundColor: '#F4F7F6',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 42,
    fontSize: 13,
    color: '#1A2E2C',
    borderWidth: 1,
    borderColor: '#DFE8E6',
  },
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  modalChip: {
    backgroundColor: '#F4F7F6',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 6,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: '#DFE8E6',
  },
  modalChipActive: {
    backgroundColor: '#005953',
    borderColor: '#005953',
  },
  modalChipText: {
    fontSize: 11,
    color: '#496361',
    fontWeight: '600',
  },
  modalChipTextActive: {
    color: '#fff',
  },
  modalAddButton: {
    backgroundColor: '#005953',
    height: 46,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 10,
  },
  modalAddButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default PrescriptionScreen;
