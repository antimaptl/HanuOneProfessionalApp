import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { fetchNoteById, amendClinicalNote } from '../../../store/clinicalNotes/clinicalNotesSlice';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'ClinicalNoteDetails'>;
type RouteProps = RouteProp<RootStackParamList, 'ClinicalNoteDetails'>;

export const ClinicalNoteDetailsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const noteId = route.params?.noteId || 'NOTE-2026-401';
  const { selectedNote, isAmending } = useAppSelector((state) => state.clinicalNotes);

  const [amendModalVisible, setAmendModalVisible] = useState(false);
  const [amendReason, setAmendReason] = useState('');
  const [amendText, setAmendText] = useState('');

  useEffect(() => {
    dispatch(fetchNoteById(noteId));
  }, [dispatch, noteId]);

  const handleAddAmendment = async () => {
    if (!amendReason.trim() || !amendText.trim()) {
      Alert.alert('Required Fields', 'Please provide both a clinical justification reason and the addendum text.');
      return;
    }

    try {
      await dispatch(
        amendClinicalNote({
          noteId,
          payload: {
            reason: amendReason.trim(),
            addendum_text: amendText.trim(),
          },
        })
      ).unwrap();

      setAmendModalVisible(false);
      setAmendReason('');
      setAmendText('');
      Alert.alert('Amendment Committed', 'Addendum has been timestamped and permanently appended to this medical note.');
    } catch (err: any) {
      Alert.alert('Error', err || 'Failed to submit amendment');
    }
  };

  const note = selectedNote || {
    note_id: noteId,
    patient_name: 'Priya Sharma',
    patient_id: 'PAT-001245',
    title: 'Essential Hypertension Review & Palpitation Investigation',
    author_doctor_name: 'Dr. Mohammed Kaif',
    created_at: '2026-10-18T11:20:00Z',
    note_type: 'SOAP',
    subjective: 'Patient reports 3 episodes of sudden palpitations over the last week, lasting 5-10 minutes each.',
    objective: 'BP: 128/82 mmHg sitting. Pulse: 78 bpm regular. SpO2: 99% on room air. BMI: 24.6 kg/m².',
    assessment: 'Essential hypertension well controlled. Suspected stress-induced sinus tachycardia; rule out early arrhythmia.',
    plan: '1. Start Telmisartan 40mg OD morning.\n2. Advised 24-hr Holter monitoring & serum TSH/electrolytes.',
    amendments: [
      {
        amendment_id: 'AMD-01',
        doctor_name: 'Dr. Mohammed Kaif',
        timestamp: '2026-10-19T14:10:00Z',
        reason: 'Patient called regarding mild gastroesophageal reflux',
        addendum_text: 'Added Pantoprazole 40mg OD before breakfast for 10 days.',
      },
    ],
  };

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerBadge}>SCREEN D33 • FINALIZED NOTE</Text>
          <Text style={styles.headerTitle}>Note & Amendments</Text>
        </View>
        <TouchableOpacity style={styles.amendBtn} onPress={() => setAmendModalVisible(true)}>
          <Text style={styles.amendBtnText}>+ Amend</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollArea} showsVerticalScrollIndicator={false}>
        {/* Lock Banner */}
        <View style={styles.lockBanner}>
          <Text style={styles.lockIcon}>🔒</Text>
          <View style={styles.lockInfo}>
            <Text style={styles.lockTitle}>Finalized Medical Record</Text>
            <Text style={styles.lockSubtitle}>
              Signed by {note.author_doctor_name} on {new Date(note.created_at).toLocaleString('en-IN')}. Original record is immutable.
            </Text>
          </View>
        </View>

        {/* Note Metadata Header */}
        <View style={styles.card}>
          <View style={styles.noteMetaRow}>
            <View style={styles.typeBadge}>
              <Text style={styles.typeBadgeText}>{note.note_type}</Text>
            </View>
            <Text style={styles.metaId}>{note.note_id}</Text>
          </View>
          <Text style={styles.noteTitle}>{note.title}</Text>
          <Text style={styles.patientMeta}>
            Patient: {note.patient_name} • MRN: {note.patient_id}
          </Text>
        </View>

        {/* SOAP Sections */}
        <View style={styles.card}>
          <Text style={styles.soapSectionTitle}>S — Subjective</Text>
          <Text style={styles.soapBody}>{note.subjective}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.soapSectionTitle}>O — Objective</Text>
          <Text style={styles.soapBody}>{note.objective}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.soapSectionTitle}>A — Assessment</Text>
          <Text style={styles.soapBody}>{note.assessment}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.soapSectionTitle}>P — Plan</Text>
          <Text style={styles.soapBody}>{note.plan}</Text>
        </View>

        {/* Amendments Timeline */}
        <View style={styles.card}>
          <View style={styles.amendHeaderRow}>
            <Text style={styles.amendSectionTitle}>Addendum & Amendment Log</Text>
            <View style={styles.amendCountBadge}>
              <Text style={styles.amendCountText}>{note.amendments?.length || 0} Entries</Text>
            </View>
          </View>

          {(!note.amendments || note.amendments.length === 0) ? (
            <Text style={styles.noAmendText}>No amendments appended to this record.</Text>
          ) : (
            note.amendments.map((amd: any, index: number) => (
              <View key={amd.amendment_id || index} style={styles.amendItem}>
                <View style={styles.amendItemHeader}>
                  <Text style={styles.amdDoctor}>✍️ {amd.doctor_name}</Text>
                  <Text style={styles.amdDate}>
                    {new Date(amd.timestamp).toLocaleString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </Text>
                </View>
                <Text style={styles.amdReason}>Justification: {amd.reason}</Text>
                <View style={styles.amdContentBox}>
                  <Text style={styles.amdContentText}>{amd.addendum_text}</Text>
                </View>
              </View>
            ))
          )}
        </View>
      </ScrollView>

      {/* Add Amendment Modal */}
      <Modal visible={amendModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalTopRow}>
              <Text style={styles.modalTitle}>Add Clinical Addendum</Text>
              <TouchableOpacity onPress={() => setAmendModalVisible(false)}>
                <Text style={styles.closeModalText}>✕</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.modalNotice}>
              Per medical compliance guidelines, all addendums are permanently logged with your credentials and timestamp.
            </Text>

            <Text style={styles.inputLabel}>Reason / Justification *</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="e.g. Patient phone call, lab report follow-up..."
              placeholderTextColor="#8FA3A1"
              value={amendReason}
              onChangeText={setAmendReason}
            />

            <Text style={styles.inputLabel}>Addendum Content *</Text>
            <TextInput
              style={styles.modalTextArea}
              multiline
              numberOfLines={4}
              placeholder="Clinical observation, dosage change, or clarification..."
              placeholderTextColor="#8FA3A1"
              value={amendText}
              onChangeText={setAmendText}
            />

            <TouchableOpacity
              style={styles.commitBtn}
              disabled={isAmending}
              onPress={handleAddAmendment}>
              {isAmending ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.commitBtnText}>Sign & Commit Addendum</Text>
              )}
            </TouchableOpacity>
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
  amendBtn: {
    backgroundColor: '#00A884',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  amendBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  scrollArea: {
    flex: 1,
    padding: 16,
  },
  lockBanner: {
    backgroundColor: '#E8F5E9',
    borderRadius: 10,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#2E7D32',
  },
  lockIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  lockInfo: {
    flex: 1,
  },
  lockTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  lockSubtitle: {
    fontSize: 11,
    color: '#496361',
    marginTop: 2,
    lineHeight: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  noteMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  typeBadge: {
    backgroundColor: '#E0F2F1',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  typeBadgeText: {
    color: '#005953',
    fontSize: 11,
    fontWeight: 'bold',
  },
  metaId: {
    fontSize: 11,
    color: '#8FA3A1',
    fontWeight: '600',
  },
  noteTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A2E2C',
    marginBottom: 4,
  },
  patientMeta: {
    fontSize: 12,
    color: '#637D7A',
  },
  soapSectionTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#005953',
    marginBottom: 6,
  },
  soapBody: {
    fontSize: 13,
    color: '#1A2E2C',
    lineHeight: 18,
  },
  amendHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  amendSectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1A2E2C',
  },
  amendCountBadge: {
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  amendCountText: {
    color: '#E65100',
    fontSize: 11,
    fontWeight: 'bold',
  },
  noAmendText: {
    fontSize: 12,
    color: '#8FA3A1',
    fontStyle: 'italic',
  },
  amendItem: {
    backgroundColor: '#FAFCFC',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E2EBE9',
    marginBottom: 10,
  },
  amendItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  amdDoctor: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1A2E2C',
  },
  amdDate: {
    fontSize: 10,
    color: '#8FA3A1',
  },
  amdReason: {
    fontSize: 11,
    color: '#E65100',
    fontWeight: '600',
    marginBottom: 6,
  },
  amdContentBox: {
    backgroundColor: '#fff',
    borderRadius: 6,
    padding: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#005953',
  },
  amdContentText: {
    fontSize: 12,
    color: '#496361',
    lineHeight: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  modalTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1A2E2C',
  },
  closeModalText: {
    fontSize: 18,
    color: '#8FA3A1',
    fontWeight: 'bold',
  },
  modalNotice: {
    fontSize: 11,
    color: '#637D7A',
    lineHeight: 16,
    marginBottom: 14,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#496361',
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
    marginBottom: 12,
  },
  modalTextArea: {
    backgroundColor: '#F4F7F6',
    borderRadius: 8,
    padding: 10,
    fontSize: 12,
    color: '#1A2E2C',
    textAlignVertical: 'top',
    minHeight: 80,
    borderWidth: 1,
    borderColor: '#DFE8E6',
    marginBottom: 16,
  },
  commitBtn: {
    backgroundColor: '#005953',
    height: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  commitBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default ClinicalNoteDetailsScreen;
