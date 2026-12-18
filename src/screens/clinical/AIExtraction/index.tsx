import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { extractDocumentThunk } from '../../../store/ai/aiSlice';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, any>;

export const AIExtractionScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const patientId = route.params?.patientId || 'PAT-001245';
  const patientName = route.params?.patientName || 'Priya Sharma';
  const documentId = route.params?.documentId || 'DOC-LAB-102';
  const documentName = route.params?.documentName || 'Discharge_Summary_Fortis_Cardiology.pdf';

  const { isLoading, error } = useAppSelector((state) => state.ai);

  const [selectedDocId, setSelectedDocId] = useState(documentId);
  const [extractDiagnoses, setExtractDiagnoses] = useState(true);
  const [extractMedications, setExtractMedications] = useState(true);
  const [extractVitals, setExtractVitals] = useState(true);
  const [extractInvestigations, setExtractInvestigations] = useState(true);

  const availableDocs = [
    {
      id: 'DOC-LAB-102',
      name: 'Discharge_Summary_Fortis_Cardiology.pdf',
      type: 'Discharge Summary',
      size: '2.4 MB',
      date: '22 Oct 2026',
    },
    {
      id: 'DOC-LAB-101',
      name: 'Lipid_Profile_Thyrocare.pdf',
      type: 'Lab Report',
      size: '840 KB',
      date: '15 Oct 2026',
    },
    {
      id: 'DOC-IMG-001',
      name: '12_Lead_ECG_Telemetry.jpg',
      type: 'Radiology / ECG',
      size: '1.8 MB',
      date: '10 Oct 2026',
    },
  ];

  const handleStartExtraction = async () => {
    try {
      await dispatch(extractDocumentThunk(selectedDocId)).unwrap();
      navigation.navigate('AIReview' as any, {
        patientId,
        patientName,
        documentId: selectedDocId,
      });
    } catch (err: any) {
      Alert.alert('AI Extraction Notice', err || 'Could not parse document.');
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <MaterialCommunityIcons name="arrow-left" size={24} color="#1A2E2C" />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>AI Document Assistant</Text>
          <Text style={styles.headerSubtitle}>OCR & Clinical Entity Extraction (AI01)</Text>
        </View>
        <View style={styles.complianceChip}>
          <MaterialCommunityIcons name="shield-check" size={14} color="#00A884" />
          <Text style={styles.complianceText}>HIPAA / ABDM</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Regulatory Disclaimer Banner */}
        <View style={styles.disclaimerBanner}>
          <MaterialCommunityIcons name="alert-circle-outline" size={22} color="#D97706" style={styles.disclaimerIcon} />
          <View style={styles.disclaimerTextWrap}>
            <Text style={styles.disclaimerTitle}>Clinical Verification Mandatory</Text>
            <Text style={styles.disclaimerBody}>
              AI Document Assistance is non-diagnostic. Clinical review and verification by the attending physician is legally required before committing data to the EHR.
            </Text>
          </View>
        </View>

        {/* Patient Context Banner */}
        <View style={styles.patientBanner}>
          <View style={styles.patientAvatar}>
            <Text style={styles.avatarText}>{patientName.charAt(0)}</Text>
          </View>
          <View style={styles.patientInfo}>
            <Text style={styles.patientName}>{patientName}</Text>
            <Text style={styles.patientMeta}>ID: {patientId} • Inpatient Ward 3B</Text>
          </View>
          <View style={styles.targetBadge}>
            <Text style={styles.targetBadgeText}>Target Patient</Text>
          </View>
        </View>

        {/* Document Selection Section */}
        <Text style={styles.sectionTitle}>Select Source Document</Text>
        <Text style={styles.sectionSubtitle}>
          Choose the document from patient records for OCR & entity extraction
        </Text>

        {availableDocs.map((doc) => {
          const isSelected = selectedDocId === doc.id;
          return (
            <TouchableOpacity
              key={doc.id}
              style={[styles.docItem, isSelected && styles.docItemSelected]}
              onPress={() => setSelectedDocId(doc.id)}
              activeOpacity={0.7}
            >
              <View style={[styles.docIconBox, isSelected && styles.docIconBoxSelected]}>
                <MaterialCommunityIcons
                  name={doc.name.endsWith('.pdf') ? 'file-pdf-box' : 'file-image'}
                  size={26}
                  color={isSelected ? '#005953' : '#637D7A'}
                />
              </View>
              <View style={styles.docDetails}>
                <Text style={styles.docName} numberOfLines={1}>{doc.name}</Text>
                <Text style={styles.docSub}>{doc.type} • {doc.size} • {doc.date}</Text>
              </View>
              <MaterialCommunityIcons
                name={isSelected ? 'radiobox-marked' : 'radiobox-blank'}
                size={22}
                color={isSelected ? '#005953' : '#CBD5E1'}
              />
            </TouchableOpacity>
          );
        })}

        {/* Extraction Pipelines Selector */}
        <View style={styles.pipelineCard}>
          <Text style={styles.pipelineTitle}>Extraction Pipelines</Text>
          <Text style={styles.pipelineSub}>Select clinical models to run on this document</Text>

          <TouchableOpacity
            style={styles.checkRow}
            onPress={() => setExtractDiagnoses(!extractDiagnoses)}
          >
            <MaterialCommunityIcons
              name={extractDiagnoses ? 'checkbox-marked' : 'checkbox-blank-outline'}
              size={22}
              color={extractDiagnoses ? '#005953' : '#94A3B8'}
            />
            <View style={styles.checkLabelWrap}>
              <Text style={styles.checkLabel}>Diagnoses & ICD-10 Mapping</Text>
              <Text style={styles.checkHint}>Extracts primary, secondary, and past conditions</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.checkRow}
            onPress={() => setExtractMedications(!extractMedications)}
          >
            <MaterialCommunityIcons
              name={extractMedications ? 'checkbox-marked' : 'checkbox-blank-outline'}
              size={22}
              color={extractMedications ? '#005953' : '#94A3B8'}
            />
            <View style={styles.checkLabelWrap}>
              <Text style={styles.checkLabel}>Prescriptions & Medications</Text>
              <Text style={styles.checkHint}>Identifies drug name, dosage, frequency, and duration</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.checkRow}
            onPress={() => setExtractVitals(!extractVitals)}
          >
            <MaterialCommunityIcons
              name={extractVitals ? 'checkbox-marked' : 'checkbox-blank-outline'}
              size={22}
              color={extractVitals ? '#005953' : '#94A3B8'}
            />
            <View style={styles.checkLabelWrap}>
              <Text style={styles.checkLabel}>Vitals & Biometric Telemetry</Text>
              <Text style={styles.checkHint}>BP, Heart Rate, SpO2, Temperature, Blood Sugar</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.checkRow}
            onPress={() => setExtractInvestigations(!extractInvestigations)}
          >
            <MaterialCommunityIcons
              name={extractInvestigations ? 'checkbox-marked' : 'checkbox-blank-outline'}
              size={22}
              color={extractInvestigations ? '#005953' : '#94A3B8'}
            />
            <View style={styles.checkLabelWrap}>
              <Text style={styles.checkLabel}>Diagnostic Reports & Findings</Text>
              <Text style={styles.checkHint}>Echocardiograms, ECG observations, Lab values</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* AI Confidence & Engine Specs */}
        <View style={styles.engineCard}>
          <View style={styles.engineHeader}>
            <MaterialCommunityIcons name="cpu-64-bit" size={20} color="#005953" />
            <Text style={styles.engineTitle}>HanuONE Medical AI Core v2.4</Text>
          </View>
          <Text style={styles.engineDesc}>
            Trained on multi-modal clinical discharge notes with SNOMED CT and ICD-10 ontologies. Zero data retained for public training.
          </Text>
          <View style={styles.engineTags}>
            <View style={styles.engineTag}>
              <Text style={styles.engineTagText}>94.2% Avg Confidence</Text>
            </View>
            <View style={styles.engineTag}>
              <Text style={styles.engineTagText}>Zero-Retention Privacy</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Extraction CTA */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.extractButton, isLoading && styles.buttonDisabled]}
          onPress={handleStartExtraction}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <>
              <MaterialCommunityIcons name="auto-fix" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
              <Text style={styles.extractButtonText}>Run AI Extraction</Text>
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
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  headerSubtitle: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  complianceChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F7F5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  complianceText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#005953',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  disclaimerBanner: {
    flexDirection: 'row',
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FDE68A',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
  },
  disclaimerIcon: {
    marginRight: 10,
    marginTop: 2,
  },
  disclaimerTextWrap: {
    flex: 1,
  },
  disclaimerTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#92400E',
    marginBottom: 4,
  },
  disclaimerBody: {
    fontSize: 12,
    color: '#B45309',
    lineHeight: 17,
  },
  patientBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 20,
  },
  patientAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#005953',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  patientInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  patientMeta: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  targetBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  targetBadgeText: {
    fontSize: 11,
    color: '#2563EB',
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 12,
  },
  docItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    marginBottom: 10,
  },
  docItemSelected: {
    borderColor: '#005953',
    backgroundColor: '#F0FDF4',
  },
  docIconBox: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  docIconBoxSelected: {
    backgroundColor: '#E6F7F5',
  },
  docDetails: {
    flex: 1,
  },
  docName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
  },
  docSub: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 3,
  },
  pipelineCard: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginTop: 10,
    marginBottom: 16,
  },
  pipelineTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  pipelineSub: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
    marginBottom: 12,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },
  checkLabelWrap: {
    marginLeft: 10,
    flex: 1,
  },
  checkLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E293B',
  },
  checkHint: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  engineCard: {
    backgroundColor: '#F1F5F9',
    padding: 14,
    borderRadius: 12,
  },
  engineHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  engineTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#005953',
  },
  engineDesc: {
    fontSize: 11,
    color: '#475569',
    lineHeight: 16,
  },
  engineTags: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  engineTag: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  engineTagText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#334155',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  extractButton: {
    backgroundColor: '#005953',
    height: 50,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  extractButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});

export default AIExtractionScreen;
