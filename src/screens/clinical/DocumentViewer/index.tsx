import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  fetchDocumentById,
  generateDocumentShareLink,
  deleteClinicalDocument,
} from '../../../store/documents/documentsSlice';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'DocumentViewer'>;
type RouteProps = RouteProp<RootStackParamList, 'DocumentViewer'>;

export const DocumentViewerScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const documentId = route.params?.documentId || 'DOC-2026-701';
  const { selectedDocument, isSharing } = useAppSelector((state) => state.documents);
  const doctor = useAppSelector((state) => state.auth.doctor);

  const [zoomLevel, setZoomLevel] = useState<'100%' | '150%' | '200%'>('100%');

  useEffect(() => {
    dispatch(fetchDocumentById(documentId));
  }, [dispatch, documentId]);

  const doc = selectedDocument || {
    document_id: documentId,
    patient_name: 'Priya Sharma',
    patient_id: 'PAT-001245',
    title: 'Comprehensive Metabolic Panel & Lipid Profile',
    category: 'LAB_REPORT',
    issuing_facility: 'Dr. Lal PathLabs, Indiranagar',
    document_date: '2026-10-16',
    file_format: 'PDF',
    file_size_kb: 420,
    preview_url: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800',
    verified: true,
    uploaded_at: '2026-10-16T15:30:00Z',
    doctor_notes: 'Total cholesterol 192 mg/dL, LDL 112 mg/dL. Fasting glucose normal at 88 mg/dL.',
  };

  const handleShare = async () => {
    try {
      const res = await dispatch(
        generateDocumentShareLink({ docId: doc.document_id, durationMinutes: 60 })
      ).unwrap();
      Alert.alert(
        'Time-Bound Secure Link Generated',
        `Access URL (Valid for 60 mins):\n${res.share_url}\n\nWatermarked with viewing timestamp.`,
        [{ text: 'OK' }]
      );
    } catch (err: any) {
      Alert.alert('Error', err || 'Failed to generate share link');
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Document',
      'Are you sure you want to remove this document from the patient EHR vault? An audit record will be preserved.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await dispatch(deleteClinicalDocument(doc.document_id)).unwrap();
              Alert.alert('Document Deleted', 'File removed from patient vault.', [
                { text: 'OK', onPress: () => navigation.goBack() },
              ]);
            } catch (err: any) {
              Alert.alert('Error', err || 'Failed to delete');
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerBadge}>SCREEN D35 • DOCUMENT VIEWER</Text>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {doc.title}
          </Text>
        </View>
        <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
          <Text style={styles.deleteBtnText}>🗑️</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollArea} showsVerticalScrollIndicator={false}>
        {/* Document Preview Canvas */}
        <View style={styles.previewCanvas}>
          {/* Zoom Selector Bar */}
          <View style={styles.zoomBar}>
            <Text style={styles.zoomLabel}>Display Scale:</Text>
            {(['100%', '150%', '200%'] as const).map((lvl) => (
              <TouchableOpacity
                key={lvl}
                style={[styles.zoomChip, zoomLevel === lvl && styles.zoomChipActive]}
                onPress={() => setZoomLevel(lvl)}>
                <Text style={[styles.zoomChipText, zoomLevel === lvl && styles.zoomChipTextActive]}>
                  {lvl}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Document Content Simulation */}
          <View
            style={[
              styles.documentSheet,
              zoomLevel === '150%' && styles.sheetZoom150,
              zoomLevel === '200%' && styles.sheetZoom200,
            ]}>
            {/* Watermark Overlay */}
            <View style={styles.watermarkOverlay}>
              <Text style={styles.watermarkText}>CONFIDENTIAL MEDICAL RECORD</Text>
              <Text style={styles.watermarkSubText}>
                {doctor?.fullName || 'Dr. Mohammed Kaif'} • {doctor?.registrationNumber || 'MPMC/2015/123456'}
              </Text>
            </View>

            <View style={styles.sheetHeader}>
              <Text style={styles.sheetFacility}>{doc.issuing_facility.toUpperCase()}</Text>
              <Text style={styles.sheetDate}>DATE OF ISSUE: {doc.document_date}</Text>
            </View>

            <View style={styles.sheetDivider} />

            <Text style={styles.sheetPatientName}>PATIENT: {doc.patient_name} (MRN: {doc.patient_id})</Text>
            <Text style={styles.sheetTestTitle}>TEST REQUISITION: {doc.title}</Text>

            <View style={styles.simulatedReportTable}>
              <View style={styles.tableHeaderRow}>
                <Text style={styles.thCol1}>Investigation Parameter</Text>
                <Text style={styles.thCol2}>Observed Value</Text>
                <Text style={styles.thCol3}>Biological Reference</Text>
              </View>
              <View style={styles.tableDataRow}>
                <Text style={styles.tdCol1}>Total Serum Cholesterol</Text>
                <Text style={[styles.tdCol2, styles.textBold]}>192 mg/dL</Text>
                <Text style={styles.tdCol3}>&lt; 200 mg/dL (Desirable)</Text>
              </View>
              <View style={styles.tableDataRow}>
                <Text style={styles.tdCol1}>LDL Cholesterol</Text>
                <Text style={[styles.tdCol2, styles.textBold]}>112 mg/dL</Text>
                <Text style={styles.tdCol3}>&lt; 100 mg/dL (Optimal)</Text>
              </View>
              <View style={styles.tableDataRow}>
                <Text style={styles.tdCol1}>HDL Cholesterol</Text>
                <Text style={[styles.tdCol2, styles.textBold]}>54 mg/dL</Text>
                <Text style={styles.tdCol3}>&gt; 50 mg/dL (Optimal)</Text>
              </View>
              <View style={styles.tableDataRow}>
                <Text style={styles.tdCol1}>Serum Triglycerides</Text>
                <Text style={[styles.tdCol2, styles.textBold]}>130 mg/dL</Text>
                <Text style={styles.tdCol3}>&lt; 150 mg/dL (Normal)</Text>
              </View>
              <View style={styles.tableDataRow}>
                <Text style={styles.tdCol1}>Fasting Plasma Glucose</Text>
                <Text style={[styles.tdCol2, styles.textBold]}>88 mg/dL</Text>
                <Text style={styles.tdCol3}>70 - 99 mg/dL (Normal)</Text>
              </View>
            </View>

            <View style={styles.sheetFooter}>
              <Text style={styles.sealVerified}>✓ Verified by Accredited Pathologist</Text>
              <Text style={styles.docSha}>SHA-256: 8f4e2a1b9c7d3e5f6a0b1c2d3e4f5a6b</Text>
            </View>
          </View>
        </View>

        {/* Clinical Interpretation & Notes */}
        {doc.doctor_notes ? (
          <View style={styles.notesCard}>
            <Text style={styles.notesCardTitle}>Doctor Clinical Remarks</Text>
            <Text style={styles.notesCardBody}>{doc.doctor_notes}</Text>
          </View>
        ) : null}

        {/* Metadata Details Card */}
        <View style={styles.metaCard}>
          <Text style={styles.metaCardTitle}>Document Metadata</Text>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Document ID:</Text>
            <Text style={styles.metaVal}>{doc.document_id}</Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Issuing Facility:</Text>
            <Text style={styles.metaVal}>{doc.issuing_facility}</Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Format & Size:</Text>
            <Text style={styles.metaVal}>{doc.file_format} • {doc.file_size_kb} KB</Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Uploaded At:</Text>
            <Text style={styles.metaVal}>{new Date(doc.uploaded_at).toLocaleString('en-IN')}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Footer Toolbar */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.shareActionBtn}
          disabled={isSharing}
          onPress={handleShare}>
          {isSharing ? (
            <ActivityIndicator color="#005953" />
          ) : (
            <Text style={styles.shareActionText}>🔗 Share Time-Bound Link</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.printActionBtn}
          onPress={() =>
            Alert.alert('Print Requisition', 'Connecting to AirPrint / Wi-Fi thermal medical printer...')
          }>
          <Text style={styles.printActionText}>🖨️ Print Document</Text>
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
    fontSize: 16,
    fontWeight: 'bold',
  },
  deleteBtn: {
    padding: 6,
  },
  deleteBtnText: {
    fontSize: 18,
  },
  scrollArea: {
    flex: 1,
    padding: 16,
  },
  previewCanvas: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  zoomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F4F7F6',
  },
  zoomLabel: {
    fontSize: 12,
    color: '#637D7A',
    fontWeight: '600',
    marginRight: 8,
  },
  zoomChip: {
    backgroundColor: '#F4F7F6',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 6,
  },
  zoomChipActive: {
    backgroundColor: '#005953',
  },
  zoomChipText: {
    fontSize: 11,
    color: '#637D7A',
    fontWeight: '600',
  },
  zoomChipTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  documentSheet: {
    backgroundColor: '#FAFCFC',
    borderRadius: 8,
    padding: 14,
    borderWidth: 1,
    borderColor: '#DFE8E6',
    position: 'relative',
    overflow: 'hidden',
  },
  sheetZoom150: {
    transform: [{ scale: 1.05 }],
  },
  sheetZoom200: {
    transform: [{ scale: 1.1 }],
  },
  watermarkOverlay: {
    position: 'absolute',
    top: '35%',
    left: 0,
    right: 0,
    alignItems: 'center',
    opacity: 0.08,
    transform: [{ rotate: '-25deg' }],
  },
  watermarkText: {
    fontSize: 22,
    fontWeight: '900',
    color: '#005953',
    letterSpacing: 1.5,
  },
  watermarkSubText: {
    fontSize: 12,
    color: '#005953',
    marginTop: 4,
    fontWeight: 'bold',
  },
  sheetHeader: {
    marginBottom: 8,
  },
  sheetFacility: {
    fontSize: 13,
    fontWeight: '900',
    color: '#005953',
    letterSpacing: 0.5,
  },
  sheetDate: {
    fontSize: 10,
    color: '#8FA3A1',
    marginTop: 2,
  },
  sheetDivider: {
    height: 1,
    backgroundColor: '#005953',
    marginVertical: 6,
  },
  sheetPatientName: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#1A2E2C',
  },
  sheetTestTitle: {
    fontSize: 11,
    color: '#637D7A',
    marginBottom: 10,
  },
  simulatedReportTable: {
    borderWidth: 1,
    borderColor: '#E2EBE9',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 12,
  },
  tableHeaderRow: {
    flexDirection: 'row',
    backgroundColor: '#E0F2F1',
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  thCol1: {
    flex: 2,
    fontSize: 10,
    fontWeight: 'bold',
    color: '#005953',
  },
  thCol2: {
    flex: 1.2,
    fontSize: 10,
    fontWeight: 'bold',
    color: '#005953',
  },
  thCol3: {
    flex: 1.5,
    fontSize: 10,
    fontWeight: 'bold',
    color: '#005953',
  },
  tableDataRow: {
    flexDirection: 'row',
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F4F7F6',
  },
  tdCol1: {
    flex: 2,
    fontSize: 10,
    color: '#1A2E2C',
  },
  tdCol2: {
    flex: 1.2,
    fontSize: 10,
    color: '#1A2E2C',
  },
  tdCol3: {
    flex: 1.5,
    fontSize: 10,
    color: '#637D7A',
  },
  textBold: {
    fontWeight: 'bold',
  },
  sheetFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  sealVerified: {
    fontSize: 10,
    color: '#00A884',
    fontWeight: '700',
  },
  docSha: {
    fontSize: 8,
    color: '#8FA3A1',
    fontFamily: 'monospace',
  },
  notesCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#00A884',
  },
  notesCardTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1A2E2C',
    marginBottom: 4,
  },
  notesCardBody: {
    fontSize: 12,
    color: '#496361',
    lineHeight: 18,
  },
  metaCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
  },
  metaCardTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1A2E2C',
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  metaLabel: {
    fontSize: 11,
    color: '#637D7A',
  },
  metaVal: {
    fontSize: 11,
    color: '#1A2E2C',
    fontWeight: '600',
  },
  footer: {
    backgroundColor: '#fff',
    padding: 16,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#E2EBE9',
  },
  shareActionBtn: {
    flex: 1,
    backgroundColor: '#E6F7F5',
    height: 46,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  shareActionText: {
    color: '#005953',
    fontSize: 13,
    fontWeight: 'bold',
  },
  printActionBtn: {
    flex: 1,
    backgroundColor: '#005953',
    height: 46,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  printActionText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
  },
});

export default DocumentViewerScreen;
