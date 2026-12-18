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
import { uploadClinicalDocument } from '../../../store/documents/documentsSlice';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'UploadDocument'>;
type RouteProps = RouteProp<RootStackParamList, 'UploadDocument'>;

export const UploadDocumentScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const patientId = route.params?.patientId || 'PAT-001245';
  const patientName = route.params?.patientName || 'Priya Sharma';

  const { isUploading } = useAppSelector((state) => state.documents);

  const [category, setCategory] = useState<'LAB_REPORT' | 'RADIOLOGY' | 'PRESCRIPTION' | 'DISCHARGE_SUMMARY' | 'OTHER'>('LAB_REPORT');
  const [title, setTitle] = useState('');
  const [facility, setFacility] = useState('Dr. Lal PathLabs, Indiranagar');
  const [docDate, setDocDate] = useState('2026-10-18');
  const [selectedFormat, setSelectedFormat] = useState<'PDF' | 'JPG' | 'PNG'>('PDF');
  const [selectedFileName, setSelectedFileName] = useState('lab_report_oct2026.pdf');
  const [doctorNotes, setDoctorNotes] = useState('');

  const handleSimulatePicker = (fmt: 'PDF' | 'JPG' | 'PNG', name: string) => {
    setSelectedFormat(fmt);
    setSelectedFileName(name);
    if (!title) {
      setTitle(
        fmt === 'PDF'
          ? 'Comprehensive Metabolic & Lipid Panel'
          : 'High-Res Diagnostic Scan'
      );
    }
  };

  const handleUpload = async () => {
    if (!title.trim() || !facility.trim()) {
      Alert.alert('Required Fields', 'Please enter document title and issuing facility.');
      return;
    }

    try {
      await dispatch(
        uploadClinicalDocument({
          patient_id: patientId,
          title: title.trim(),
          category,
          issuing_facility: facility.trim(),
          document_date: docDate,
          file_format: selectedFormat,
          file_size_kb: selectedFormat === 'PDF' ? 420 : 890,
          preview_url:
            selectedFormat === 'PDF'
              ? 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800'
              : 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
          doctor_notes: doctorNotes.trim(),
        })
      ).unwrap();

      Alert.alert(
        'Document Uploaded',
        'Document catalogued securely in patient EHR vault with SHA256 integrity seal.',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } catch (err: any) {
      Alert.alert('Upload Failed', err || 'Unable to store document');
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerBadge}>SCREEN D34 • DOCUMENT UPLOAD</Text>
          <Text style={styles.headerTitle}>Upload Document</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollArea} showsVerticalScrollIndicator={false}>
        {/* Patient Context */}
        <View style={styles.patientCard}>
          <Text style={styles.patientName}>{patientName}</Text>
          <Text style={styles.patientMeta}>MRN: {patientId} • Target Patient Record</Text>
        </View>

        {/* Category Selector */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Document Classification *</Text>
          <View style={styles.chipRow}>
            {[
              { key: 'LAB_REPORT', label: 'Lab Report' },
              { key: 'RADIOLOGY', label: 'Radiology / ECG' },
              { key: 'PRESCRIPTION', label: 'Prescription' },
              { key: 'DISCHARGE_SUMMARY', label: 'Discharge Summary' },
              { key: 'OTHER', label: 'Other Record' },
            ].map((cat) => (
              <TouchableOpacity
                key={cat.key}
                style={[styles.catChip, category === cat.key && styles.catChipActive]}
                onPress={() => setCategory(cat.key as any)}>
                <Text style={[styles.catChipText, category === cat.key && styles.catChipTextActive]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Source Media Buttons */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Select Document File *</Text>
          <View style={styles.pickerRow}>
            <TouchableOpacity
              style={styles.pickerBtn}
              onPress={() => handleSimulatePicker('JPG', 'camera_capture_' + Date.now() + '.jpg')}>
              <Text style={styles.pickerIcon}>📸</Text>
              <Text style={styles.pickerText}>Camera Scan</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.pickerBtn}
              onPress={() => handleSimulatePicker('PNG', 'gallery_ecg_scan.png')}>
              <Text style={styles.pickerIcon}>🖼️</Text>
              <Text style={styles.pickerText}>Photo Gallery</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.pickerBtn, styles.pickerBtnActive]}
              onPress={() => handleSimulatePicker('PDF', 'lab_diagnostic_report.pdf')}>
              <Text style={styles.pickerIcon}>📄</Text>
              <Text style={styles.pickerText}>PDF File</Text>
            </TouchableOpacity>
          </View>

          {/* Attached File Preview Card */}
          <View style={styles.attachedCard}>
            <View style={styles.attachedIconWrap}>
              <Text style={styles.attachedIcon}>{selectedFormat === 'PDF' ? '📑' : '🖼️'}</Text>
            </View>
            <View style={styles.attachedInfo}>
              <Text style={styles.attachedFileName}>{selectedFileName}</Text>
              <Text style={styles.attachedMeta}>
                Format: {selectedFormat} • Size: {selectedFormat === 'PDF' ? '420 KB' : '890 KB'} • Ready to upload
              </Text>
            </View>
            <Text style={styles.readyTick}>✓</Text>
          </View>
        </View>

        {/* Document Title */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Document Title *</Text>
          <TextInput
            style={styles.inputSingle}
            placeholder="e.g. 12-Lead ECG / Comprehensive Metabolic Panel"
            placeholderTextColor="#8FA3A1"
            value={title}
            onChangeText={setTitle}
          />
        </View>

        {/* Issuing Facility */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Issuing Lab or Hospital *</Text>
          <TextInput
            style={styles.inputSingle}
            placeholder="e.g. Dr. Lal PathLabs, Indiranagar"
            placeholderTextColor="#8FA3A1"
            value={facility}
            onChangeText={setFacility}
          />
        </View>

        {/* Document Date */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Document Date (YYYY-MM-DD)</Text>
          <TextInput
            style={styles.inputSingle}
            placeholder="2026-10-18"
            placeholderTextColor="#8FA3A1"
            value={docDate}
            onChangeText={setDocDate}
          />
        </View>

        {/* Doctor Clinical Notes */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Physician Interpretation / Notes</Text>
          <TextInput
            style={styles.textArea}
            multiline
            numberOfLines={3}
            placeholder="Jot down significant findings, abnormal readings, or follow-up recommendations..."
            placeholderTextColor="#8FA3A1"
            value={doctorNotes}
            onChangeText={setDoctorNotes}
          />
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.uploadSubmitBtn}
          disabled={isUploading}
          onPress={handleUpload}>
          {isUploading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.uploadSubmitText}>Upload & Catalog in Patient Record</Text>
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
    marginBottom: 14,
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
  catChip: {
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    marginRight: 6,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: '#DFE8E6',
  },
  catChipActive: {
    backgroundColor: '#005953',
    borderColor: '#005953',
  },
  catChipText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#637D7A',
  },
  catChipTextActive: {
    color: '#fff',
  },
  pickerRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  pickerBtn: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    marginRight: 6,
    borderWidth: 1,
    borderColor: '#DFE8E6',
  },
  pickerBtnActive: {
    borderColor: '#00A884',
    backgroundColor: '#E6F7F5',
  },
  pickerIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  pickerText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#005953',
  },
  attachedCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#C8E6C9',
  },
  attachedIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  attachedIcon: {
    fontSize: 18,
  },
  attachedInfo: {
    flex: 1,
  },
  attachedFileName: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1A2E2C',
  },
  attachedMeta: {
    fontSize: 10,
    color: '#637D7A',
    marginTop: 2,
  },
  readyTick: {
    color: '#2E7D32',
    fontSize: 16,
    fontWeight: 'bold',
  },
  inputSingle: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    fontSize: 13,
    color: '#1A2E2C',
    borderWidth: 1,
    borderColor: '#DFE8E6',
  },
  textArea: {
    backgroundColor: '#fff',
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
  uploadSubmitBtn: {
    backgroundColor: '#005953',
    height: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadSubmitText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default UploadDocumentScreen;
