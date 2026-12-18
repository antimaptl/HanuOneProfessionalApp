import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  fetchDocumentsByPatient,
  generateDocumentShareLink,
} from '../../../store/documents/documentsSlice';
import { PatientDocumentItem } from '../../../api/mock/mockData';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Documents'>;
type RouteProps = RouteProp<RootStackParamList, 'Documents'>;

export const DocumentsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const patientId = route.params?.patientId || 'PAT-001245';
  const patientName = route.params?.patientName || 'Priya Sharma';

  const { documents, isLoading, isSharing } = useAppSelector((state) => state.documents);

  const [activeCategory, setActiveCategory] = useState<
    'ALL' | 'LAB_REPORT' | 'RADIOLOGY' | 'PRESCRIPTION' | 'DISCHARGE_SUMMARY' | 'OTHER'
  >('ALL');

  useEffect(() => {
    dispatch(fetchDocumentsByPatient(patientId));
  }, [dispatch, patientId]);

  const handleShare = async (doc: PatientDocumentItem) => {
    try {
      const res = await dispatch(
        generateDocumentShareLink({ docId: doc.document_id, durationMinutes: 60 })
      ).unwrap();
      Alert.alert(
        'Time-Bound Secure Link Generated',
        `Access URL (Valid for 60 mins):\n${res.share_url}\n\nWatermarked with patient consent and your medical council registration.`,
        [{ text: 'Copy Link' }, { text: 'Done' }]
      );
    } catch (err: any) {
      Alert.alert('Error', err || 'Failed to generate share link');
    }
  };

  const filteredDocs = documents.filter((d) => {
    if (activeCategory === 'ALL') return true;
    return d.category === activeCategory;
  });

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerBadge}>SCREEN D34 • CLINICAL VAULT</Text>
          <Text style={styles.headerTitle}>Medical Documents</Text>
        </View>
        <TouchableOpacity
          style={styles.uploadBtn}
          onPress={() => navigation.navigate('UploadDocument', { patientId, patientName })}>
          <Text style={styles.uploadBtnText}>+ Upload</Text>
        </TouchableOpacity>
      </View>

      {/* Patient Strip */}
      <View style={styles.patientBanner}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarLetter}>{patientName.charAt(0)}</Text>
        </View>
        <View style={styles.patientInfo}>
          <Text style={styles.patientName}>{patientName}</Text>
          <Text style={styles.patientMeta}>MRN: {patientId} • Categorized EHR Vault</Text>
        </View>
        <View style={styles.countBadge}>
          <Text style={styles.countBadgeText}>{documents.length} Files</Text>
        </View>
      </View>

      {/* AI Document Assistant Banner */}
      <TouchableOpacity
        style={styles.aiBanner}
        activeOpacity={0.85}
        onPress={() =>
          navigation.navigate('AIExtraction' as any, {
            patientId,
            patientName,
          })
        }
      >
        <View style={styles.aiBannerLeft}>
          <View style={styles.aiIconBadge}>
            <Text style={{ fontSize: 16 }}>✨</Text>
          </View>
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={styles.aiBannerTitle}>AI Document Assistant</Text>
            <Text style={styles.aiBannerSub}>Extract ICD-10, vitals & Rx from reports</Text>
          </View>
        </View>
        <View style={styles.aiActionBadge}>
          <Text style={styles.aiActionBadgeText}>Extract AI →</Text>
        </View>
      </TouchableOpacity>

      {/* Category Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryRow}>
        {[
          { key: 'ALL', label: 'All Documents' },
          { key: 'LAB_REPORT', label: 'Lab Reports' },
          { key: 'RADIOLOGY', label: 'Imaging / ECG' },
          { key: 'PRESCRIPTION', label: 'Prescriptions' },
          { key: 'DISCHARGE_SUMMARY', label: 'Discharge Summaries' },
          { key: 'OTHER', label: 'Other Records' },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.catChip, activeCategory === tab.key && styles.catChipActive]}
            onPress={() => setActiveCategory(tab.key as any)}>
            <Text style={[styles.catChipText, activeCategory === tab.key && styles.catChipTextActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Documents List */}
      <ScrollView style={styles.scrollArea} showsVerticalScrollIndicator={false}>
        {isLoading ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#005953" />
            <Text style={styles.loadingText}>Accessing Secure Document Vault...</Text>
          </View>
        ) : filteredDocs.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>📂</Text>
            <Text style={styles.emptyTitle}>No documents in this category</Text>
            <Text style={styles.emptySubtitle}>Upload blood reports, scan images, or discharge papers.</Text>
          </View>
        ) : (
          filteredDocs.map((doc) => (
            <TouchableOpacity
              key={doc.document_id}
              style={styles.docCard}
              activeOpacity={0.85}
              onPress={() =>
                navigation.navigate('DocumentViewer', {
                  documentId: doc.document_id,
                  title: doc.title,
                })
              }>
              <View style={styles.docCardTop}>
                <View
                  style={[
                    styles.formatBadge,
                    doc.file_format === 'PDF' ? styles.formatPdf : styles.formatImg,
                  ]}>
                  <Text style={styles.formatText}>{doc.file_format}</Text>
                </View>

                <View style={styles.docMainInfo}>
                  <Text style={styles.docTitle}>{doc.title}</Text>
                  <Text style={styles.facilityText}>
                    🏢 {doc.issuing_facility} • {doc.document_date}
                  </Text>
                </View>

                <TouchableOpacity
                  style={styles.shareBtn}
                  disabled={isSharing}
                  onPress={() => handleShare(doc)}>
                  <Text style={styles.shareIcon}>🔗</Text>
                </TouchableOpacity>
              </View>

              {doc.doctor_notes ? (
                <View style={styles.notesBox}>
                  <Text style={styles.notesText}>💬 {doc.doctor_notes}</Text>
                </View>
              ) : null}

              <View style={styles.docFooter}>
                <View style={styles.sizeWrap}>
                  <Text style={styles.sizeText}>{doc.file_size_kb} KB</Text>
                  {doc.verified && (
                    <Text style={styles.verifiedBadgeText}> • Verified Integrity</Text>
                  )}
                </View>
                <Text style={styles.openLink}>Preview & Zoom →</Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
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
  uploadBtn: {
    backgroundColor: '#00A884',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  uploadBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  patientBanner: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E2EBE9',
  },
  avatarCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#E0F2F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  avatarLetter: {
    color: '#005953',
    fontWeight: 'bold',
    fontSize: 16,
  },
  patientInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1A2E2C',
  },
  patientMeta: {
    fontSize: 11,
    color: '#637D7A',
    marginTop: 1,
  },
  countBadge: {
    backgroundColor: '#E6F7F5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  countBadgeText: {
    color: '#005953',
    fontSize: 11,
    fontWeight: 'bold',
  },
  categoryRow: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E2EBE9',
  },
  catChip: {
    backgroundColor: '#F4F7F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
  },
  catChipActive: {
    backgroundColor: '#005953',
  },
  catChipText: {
    fontSize: 12,
    color: '#637D7A',
    fontWeight: '600',
  },
  catChipTextActive: {
    color: '#fff',
  },
  scrollArea: {
    flex: 1,
    padding: 16,
  },
  loadingBox: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 8,
    color: '#637D7A',
    fontSize: 13,
  },
  emptyCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    marginTop: 20,
  },
  emptyIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1A2E2C',
  },
  emptySubtitle: {
    fontSize: 12,
    color: '#8FA3A1',
    textAlign: 'center',
    marginTop: 4,
  },
  docCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  docCardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  formatBadge: {
    width: 38,
    height: 38,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  formatPdf: {
    backgroundColor: '#FFEBEE',
  },
  formatImg: {
    backgroundColor: '#E8EAF6',
  },
  formatText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#C62828',
  },
  docMainInfo: {
    flex: 1,
  },
  docTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1A2E2C',
  },
  facilityText: {
    fontSize: 11,
    color: '#637D7A',
    marginTop: 3,
  },
  shareBtn: {
    padding: 6,
    borderRadius: 6,
    backgroundColor: '#F4F7F6',
  },
  shareIcon: {
    fontSize: 16,
  },
  notesBox: {
    marginTop: 10,
    backgroundColor: '#F4F7F6',
    borderRadius: 8,
    padding: 8,
  },
  notesText: {
    fontSize: 11,
    color: '#496361',
    lineHeight: 16,
  },
  docFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F4F7F6',
  },
  sizeWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sizeText: {
    fontSize: 11,
    color: '#8FA3A1',
  },
  verifiedBadgeText: {
    fontSize: 11,
    color: '#00A884',
    fontWeight: '600',
  },
  openLink: {
    fontSize: 11,
    color: '#005953',
    fontWeight: 'bold',
  },
  aiBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#005953',
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 12,
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  aiBannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  aiIconBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  aiBannerTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  aiBannerSub: {
    fontSize: 10,
    color: '#E6F7F5',
    marginTop: 1,
  },
  aiActionBadge: {
    backgroundColor: '#00A884',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  aiActionBadgeText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default DocumentsScreen;
