import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  verifyAndCommitThunk,
  updateSummary,
  removeDiagnosis,
  addDiagnosis,
  removeMedication,
} from '../../../store/ai/aiSlice';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, any>;

export const AIReviewScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const patientId = route.params?.patientId || 'PAT-001245';
  const patientName = route.params?.patientName || 'Priya Sharma';

  const { currentExtraction, isLoading, isCommitted } = useAppSelector((state) => state.ai);

  const [physicianAttestation, setPhysicianAttestation] = useState(false);
  const [commitToNotes, setCommitToNotes] = useState(true);
  const [commitToPrescriptions, setCommitToPrescriptions] = useState(true);
  const [newDiagnosisInput, setNewDiagnosisInput] = useState('');
  const [isAddingDiag, setIsAddingDiag] = useState(false);

  const extraction = currentExtraction;

  if (!extraction) {
    return (
      <View style={styles.emptyContainer}>
        <MaterialCommunityIcons name="file-question-outline" size={48} color="#94A3B8" />
        <Text style={styles.emptyTitle}>No Active Extraction Found</Text>
        <Text style={styles.emptySub}>Please select a document and run AI extraction first.</Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>Return to Documents</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleCommit = async () => {
    if (!physicianAttestation) {
      Alert.alert(
        'Attestation Required',
        'Please review the extracted data and check the physician verification attestation before committing to the patient electronic health record.'
      );
      return;
    }

    try {
      const res = await dispatch(
        verifyAndCommitThunk({
          extractionId: extraction.extractionId,
          documentId: extraction.documentId,
          patientId,
          verifiedSummary: extraction.summary,
          verifiedDiagnoses: extraction.diagnoses,
          verifiedMedications: extraction.medications.map((m) => ({
            name: m.name,
            dosage: m.dosage,
            frequency: m.frequency,
            duration: m.duration,
          })),
          verifiedVitals: extraction.vitals.map((v) => ({
            vital: v.vital,
            value: v.value,
            unit: v.unit,
          })),
          commitToClinicalNotes: commitToNotes,
          commitToPrescriptions,
        })
      ).unwrap();

      Alert.alert(
        'EHR Commit Successful',
        `Clinical records updated for ${patientName}.\nClinical Note Ref: ${res.noteId}\nMedications reconciled.`,
        [
          {
            text: 'View Clinical Notes',
            onPress: () => navigation.navigate('ClinicalNotes' as any, { patientId }),
          },
          {
            text: 'Done',
            onPress: () => navigation.navigate('Documents' as any, { patientId }),
          },
        ]
      );
    } catch (err: any) {
      Alert.alert('Commit Error', err || 'Failed to update electronic health record');
    }
  };

  const handleAddDiagnosis = () => {
    if (newDiagnosisInput.trim()) {
      dispatch(addDiagnosis(newDiagnosisInput.trim()));
      setNewDiagnosisInput('');
      setIsAddingDiag(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <MaterialCommunityIcons name="arrow-left" size={24} color="#1A2E2C" />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>Review & Verify AI Extraction</Text>
          <Text style={styles.headerSubtitle}>AI02 & AI03 • Physician Verification Gate</Text>
        </View>
        <View style={styles.scorePill}>
          <MaterialCommunityIcons name="shield-check" size={14} color="#00A884" />
          <Text style={styles.scoreText}>{(extraction.confidenceScore * 100).toFixed(0)}% Score</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Source Document Card */}
        <View style={styles.sourceDocCard}>
          <View style={styles.sourceDocLeft}>
            <MaterialCommunityIcons name="file-check-outline" size={28} color="#005953" />
            <View style={{ marginLeft: 10, flex: 1 }}>
              <Text style={styles.sourceDocName} numberOfLines={1}>{extraction.documentName}</Text>
              <Text style={styles.sourceDocMeta}>
                Extracted: {new Date(extraction.extractedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • Ref: {extraction.extractionId}
              </Text>
            </View>
          </View>
          <View style={styles.statusPill}>
            <Text style={styles.statusPillText}>Pending Sign-off</Text>
          </View>
        </View>

        {/* Clinical Narrative Summary */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="text-box-search-outline" size={20} color="#005953" />
            <Text style={styles.sectionTitle}>Hospital Course / Clinical Summary</Text>
          </View>
          <TextInput
            style={styles.summaryInput}
            value={extraction.summary}
            onChangeText={(text) => dispatch(updateSummary(text))}
            multiline
            numberOfLines={4}
          />
        </View>

        {/* Diagnoses and ICD-10 Section */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <MaterialCommunityIcons name="stethoscope" size={20} color="#005953" />
              <Text style={styles.sectionTitle}>Diagnoses & Conditions ({extraction.diagnoses.length})</Text>
            </View>
            <TouchableOpacity onPress={() => setIsAddingDiag(!isAddingDiag)}>
              <Text style={styles.addBtnText}>+ Add Condition</Text>
            </TouchableOpacity>
          </View>

          {isAddingDiag && (
            <View style={styles.addDiagRow}>
              <TextInput
                style={styles.diagInput}
                placeholder="Enter diagnosis with ICD-10 (e.g. Angina I20.9)"
                value={newDiagnosisInput}
                onChangeText={setNewDiagnosisInput}
              />
              <TouchableOpacity style={styles.addSmallBtn} onPress={handleAddDiagnosis}>
                <Text style={styles.addSmallBtnText}>Add</Text>
              </TouchableOpacity>
            </View>
          )}

          {extraction.diagnoses.map((diag, index) => (
            <View key={index} style={styles.diagItem}>
              <MaterialCommunityIcons name="check-circle" size={16} color="#00A884" />
              <Text style={styles.diagText}>{diag}</Text>
              <TouchableOpacity
                onPress={() => dispatch(removeDiagnosis(index))}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <MaterialCommunityIcons name="close" size={16} color="#94A3B8" />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Extracted Medications Section */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="pill" size={20} color="#005953" />
            <Text style={styles.sectionTitle}>Reconciled Medications ({extraction.medications.length})</Text>
          </View>

          {extraction.medications.map((med, index) => (
            <View key={index} style={styles.medCard}>
              <View style={styles.medCardTop}>
                <Text style={styles.medName}>{med.name}</Text>
                <View style={styles.medConfPill}>
                  <Text style={styles.medConfText}>{(med.confidence * 100).toFixed(0)}% Conf.</Text>
                </View>
              </View>
              <View style={styles.medDetailsRow}>
                <Text style={styles.medDosage}>{med.dosage}</Text>
                <Text style={styles.medDot}>•</Text>
                <Text style={styles.medFreq}>{med.frequency}</Text>
                <Text style={styles.medDot}>•</Text>
                <Text style={styles.medDuration}>{med.duration}</Text>
              </View>
              <TouchableOpacity
                style={styles.medRemoveBtn}
                onPress={() => dispatch(removeMedication(index))}
              >
                <MaterialCommunityIcons name="trash-can-outline" size={16} color="#EF4444" />
                <Text style={styles.medRemoveText}>Remove</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Vitals Telemetry Grid */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="heart-pulse" size={20} color="#005953" />
            <Text style={styles.sectionTitle}>Extracted Vitals & Biometrics</Text>
          </View>

          <View style={styles.vitalsGrid}>
            {extraction.vitals.map((v, index) => (
              <View key={index} style={styles.vitalTile}>
                <Text style={styles.vitalLabel}>{v.vital}</Text>
                <Text style={styles.vitalVal}>
                  {v.value} <Text style={styles.vitalUnit}>{v.unit}</Text>
                </Text>
                <View style={styles.vitalConfidence}>
                  <Text style={styles.vitalConfText}>{(v.confidence * 100).toFixed(0)}% OCR match</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Commit Targets Options */}
        <View style={styles.commitOptionsCard}>
          <Text style={styles.commitOptionsTitle}>EHR Commit Targets</Text>

          <TouchableOpacity
            style={styles.optionRow}
            onPress={() => setCommitToNotes(!commitToNotes)}
          >
            <MaterialCommunityIcons
              name={commitToNotes ? 'checkbox-marked' : 'checkbox-blank-outline'}
              size={20}
              color={commitToNotes ? '#005953' : '#94A3B8'}
            />
            <Text style={styles.optionText}>Generate Structured Clinical Note (SOAP format)</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.optionRow}
            onPress={() => setCommitToPrescriptions(!commitToPrescriptions)}
          >
            <MaterialCommunityIcons
              name={commitToPrescriptions ? 'checkbox-marked' : 'checkbox-blank-outline'}
              size={20}
              color={commitToPrescriptions ? '#005953' : '#94A3B8'}
            />
            <Text style={styles.optionText}>Reconcile & Append to Active Patient Medications</Text>
          </TouchableOpacity>
        </View>

        {/* Mandatory Legal Physician Verification */}
        <TouchableOpacity
          style={[styles.attestationCard, physicianAttestation && styles.attestationCardActive]}
          onPress={() => setPhysicianAttestation(!physicianAttestation)}
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons
            name={physicianAttestation ? 'checkbox-marked' : 'checkbox-blank-outline'}
            size={24}
            color={physicianAttestation ? '#005953' : '#64748B'}
          />
          <View style={styles.attestationWrap}>
            <Text style={styles.attestationTitle}>Physician Clinical Sign-off & Verification</Text>
            <Text style={styles.attestationBody}>
              I, Dr. Mohammed Kaif, have reviewed and validated all extracted medical entities against the source documentation. I accept full clinical responsibility for committing this data to the patient EHR.
            </Text>
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* Sticky Bottom Actions */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.discardBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.discardBtnText}>Discard</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.commitBtn,
            (!physicianAttestation || isLoading) && styles.commitBtnDisabled,
          ]}
          onPress={handleCommit}
          disabled={!physicianAttestation || isLoading}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <>
              <MaterialCommunityIcons name="check-decagram" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
              <Text style={styles.commitBtnText}>Approve & Commit</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#FFFFFF',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 16,
  },
  emptySub: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: '#005953',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 48,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  backBtn: {
    padding: 6,
  },
  headerTitleWrap: {
    flex: 1,
    marginLeft: 10,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  headerSubtitle: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  scorePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F7F5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  scoreText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#005953',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 110,
  },
  sourceDocCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 14,
  },
  sourceDocLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  sourceDocName: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  sourceDocMeta: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  statusPill: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusPillText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#92400E',
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  addBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#005953',
  },
  summaryInput: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    padding: 10,
    fontSize: 12,
    color: '#334155',
    lineHeight: 18,
    backgroundColor: '#F8FAFC',
    textAlignVertical: 'top',
  },
  addDiagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  diagInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 12,
  },
  addSmallBtn: {
    backgroundColor: '#005953',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  addSmallBtnText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  diagItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 8,
    borderRadius: 6,
    marginBottom: 6,
    gap: 8,
  },
  diagText: {
    flex: 1,
    fontSize: 12,
    color: '#1E293B',
  },
  medCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#00A884',
  },
  medCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  medName: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  medConfPill: {
    backgroundColor: '#E6F7F5',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  medConfText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#005953',
  },
  medDetailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 6,
  },
  medDosage: {
    fontSize: 11,
    color: '#475569',
    fontWeight: '600',
  },
  medDot: {
    color: '#94A3B8',
    fontSize: 10,
  },
  medFreq: {
    fontSize: 11,
    color: '#475569',
  },
  medDuration: {
    fontSize: 11,
    color: '#64748B',
  },
  medRemoveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    gap: 4,
    marginTop: 4,
  },
  medRemoveText: {
    fontSize: 11,
    color: '#EF4444',
  },
  vitalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  vitalTile: {
    width: '48%',
    backgroundColor: '#F8FAFC',
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  vitalLabel: {
    fontSize: 11,
    color: '#64748B',
  },
  vitalVal: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 2,
  },
  vitalUnit: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: 'normal',
  },
  vitalConfidence: {
    marginTop: 4,
  },
  vitalConfText: {
    fontSize: 9,
    color: '#00A884',
    fontWeight: '600',
  },
  commitOptionsCard: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 14,
  },
  commitOptionsTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 8,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    gap: 8,
  },
  optionText: {
    fontSize: 12,
    color: '#334155',
  },
  attestationCard: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    gap: 10,
  },
  attestationCardActive: {
    borderColor: '#005953',
    backgroundColor: '#F0FDF4',
  },
  attestationWrap: {
    flex: 1,
  },
  attestationTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 3,
  },
  attestationBody: {
    fontSize: 11,
    color: '#475569',
    lineHeight: 16,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    gap: 12,
  },
  discardBtn: {
    flex: 1,
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  discardBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  commitBtn: {
    flex: 2,
    height: 48,
    borderRadius: 8,
    backgroundColor: '#005953',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  commitBtnDisabled: {
    backgroundColor: '#94A3B8',
  },
  commitBtnText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default AIReviewScreen;
