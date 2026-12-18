import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Modal,
  TextInput,
  Alert,
  Image,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  fetchAdmissionById,
  updateInpatientAdmission,
} from '../../../store/admission/admissionSlice';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, 'AdmissionDetails'>;

export const AdmissionDetailsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const { selectedAdmission, isLoading, isSaving } = useAppSelector((state) => state.admission);

  const admissionId = route.params?.admissionId || 'ADM-2026-001';

  // Transfer Bed Modal
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [newWard, setNewWard] = useState('');
  const [newBed, setNewBed] = useState('');

  useEffect(() => {
    dispatch(fetchAdmissionById(admissionId));
  }, [dispatch, admissionId]);

  const admission = selectedAdmission || {
    id: admissionId,
    admission_number: 'IPD-9901',
    patient_id: 'PAT-001245',
    patient_name: 'Priya Sharma',
    age: 38,
    gender: 'Female' as const,
    avatar_url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200',
    facility_id: 'loc_002',
    facility_name: 'City Care Hospital',
    ward: 'Deluxe Ward (Floor 4)',
    bed_number: 'Bed 402-A',
    admission_date: '2026-10-18T09:30:00Z',
    admitting_diagnosis: 'Acute Exacerbation of Asthma / Severe Bronchospasm',
    attending_physician: 'Dr. Mohammed Kaif',
    status: 'ACTIVE' as const,
    estimated_stay_days: 5,
    day_of_stay: 4,
    severity: 'STABLE' as const,
    vitals_summary: {
      bp: '124/80',
      hr: 78,
      spo2: 98,
      temp: '98.4°F',
      rr: 16,
    },
    care_team_count: 4,
    rounds_count: 3,
    clinical_notes: 'Patient responding well to nebulization and oral steroids. Wheezing resolved bilaterally. Stable on room air.',
    daily_orders: [
      'Duolin + Budecort Nebulization TDS',
      'Prednisolone 20mg OD post breakfast',
      'Monitor SpO2 & Peak Expiratory Flow Q6H',
      'Soft diet, adequate hydration',
    ],
  };

  const handleTransferCommit = async () => {
    if (!newWard.trim() || !newBed.trim()) {
      Alert.alert('Required Fields', 'Please enter both the destination ward and bed number.');
      return;
    }

    await dispatch(
      updateInpatientAdmission({
        id: admission.id,
        payload: {
          ward: newWard.trim(),
          bed_number: newBed.trim(),
        },
      })
    );

    setShowTransferModal(false);
    Alert.alert('Transfer Confirmed', `Patient transferred to ${newWard.trim()} (${newBed.trim()}) successfully.`);
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return { bg: '#FEE2E2', text: '#DC2626', label: 'Critical / ICU' };
      case 'MODERATE':
        return { bg: '#FEF3C7', text: '#D97706', label: 'Moderate Watch' };
      default:
        return { bg: '#E6F7F5', text: '#005953', label: 'Stable Condition' };
    }
  };

  const sev = getSeverityBadge(admission.severity);

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <MaterialCommunityIcons name="arrow-left" size={24} color="#0F172A" />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>Inpatient Record</Text>
          <Text style={styles.headerSubtitle}>{admission.admission_number}</Text>
        </View>
        <TouchableOpacity
          style={styles.transferIconBtn}
          onPress={() => {
            setNewWard(admission.ward);
            setNewBed(admission.bed_number);
            setShowTransferModal(true);
          }}
        >
          <MaterialCommunityIcons name="swap-horizontal" size={22} color="#005953" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Hero Patient Inpatient Card */}
        <View style={styles.heroCard}>
          <View style={styles.heroTopRow}>
            <View style={styles.patientIdentity}>
              {admission.avatar_url ? (
                <Image source={{ uri: admission.avatar_url }} style={styles.avatar} />
              ) : (
                <View style={styles.avatarFallback}>
                  <Text style={styles.avatarInitial}>{admission.patient_name[0]}</Text>
                </View>
              )}
              <View>
                <Text style={styles.heroName}>{admission.patient_name}</Text>
                <Text style={styles.heroMeta}>
                  {admission.gender}, {admission.age} yrs • ID: {admission.patient_id}
                </Text>
              </View>
            </View>

            <View style={[styles.severityBadge, { backgroundColor: sev.bg }]}>
              <Text style={[styles.severityText, { color: sev.text }]}>{sev.label}</Text>
            </View>
          </View>

          {/* Location & Stay Metrics Strip */}
          <View style={styles.locationStrip}>
            <View style={styles.locItem}>
              <MaterialCommunityIcons name="hospital-building" size={16} color="#005953" />
              <Text style={styles.locText} numberOfLines={1}>
                {admission.facility_name}
              </Text>
            </View>
            <View style={styles.locDivider} />
            <View style={styles.locItem}>
              <MaterialCommunityIcons name="bed" size={16} color="#005953" />
              <Text style={styles.locText}>
                {admission.bed_number} ({admission.ward})
              </Text>
            </View>
          </View>

          <View style={styles.stayProgressWrap}>
            <View style={styles.stayTextRow}>
              <Text style={styles.stayLabel}>Admitted: {new Date(admission.admission_date).toLocaleDateString()}</Text>
              <Text style={styles.stayHighlight}>
                Day {admission.day_of_stay} of {admission.estimated_stay_days} Days Expected
              </Text>
            </View>
            <View style={styles.progressBarTrack}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${Math.min(100, (admission.day_of_stay / admission.estimated_stay_days) * 100)}%` },
                ]}
              />
            </View>
          </View>
        </View>

        {/* 4-Tile Quick Vitals Biometrics Grid */}
        {admission.vitals_summary && (
          <View style={styles.vitalsGrid}>
            <View style={styles.vitalBox}>
              <View style={styles.vitalHeader}>
                <MaterialCommunityIcons name="heart-pulse" size={16} color="#DC2626" />
                <Text style={styles.vitalName}>BP</Text>
              </View>
              <Text style={styles.vitalData}>{admission.vitals_summary.bp}</Text>
              <Text style={styles.vitalUnit}>mmHg</Text>
            </View>

            <View style={styles.vitalBox}>
              <View style={styles.vitalHeader}>
                <MaterialCommunityIcons name="pulse" size={16} color="#D97706" />
                <Text style={styles.vitalName}>Pulse</Text>
              </View>
              <Text style={styles.vitalData}>{admission.vitals_summary.hr}</Text>
              <Text style={styles.vitalUnit}>bpm</Text>
            </View>

            <View style={styles.vitalBox}>
              <View style={styles.vitalHeader}>
                <MaterialCommunityIcons name="water-percent" size={16} color="#2563EB" />
                <Text style={styles.vitalName}>SpO2</Text>
              </View>
              <Text style={styles.vitalData}>{admission.vitals_summary.spo2}%</Text>
              <Text style={styles.vitalUnit}>Room Air</Text>
            </View>

            <View style={styles.vitalBox}>
              <View style={styles.vitalHeader}>
                <MaterialCommunityIcons name="thermometer" size={16} color="#005953" />
                <Text style={styles.vitalName}>Temp</Text>
              </View>
              <Text style={styles.vitalData}>{admission.vitals_summary.temp}</Text>
              <Text style={styles.vitalUnit}>Oral</Text>
            </View>
          </View>
        )}

        {/* Action Hub Ribbon */}
        <View style={styles.actionHub}>
          <TouchableOpacity
            style={styles.actionHubBtnPrimary}
            onPress={() =>
              navigation.navigate('AddRound', {
                admissionId: admission.id,
                patientName: admission.patient_name,
                bedNumber: admission.bed_number,
                ward: admission.ward,
              })
            }
          >
            <MaterialCommunityIcons name="stethoscope" size={18} color="#FFFFFF" />
            <Text style={styles.actionHubTextPrimary}>Record Bedside Round</Text>
          </TouchableOpacity>

          <View style={styles.actionHubRowSecondary}>
            <TouchableOpacity
              style={styles.actionHubBtnSecondary}
              onPress={() => navigation.navigate('PatientRounds', { admissionId: admission.id })}
            >
              <MaterialCommunityIcons name="clipboard-text-clock-outline" size={16} color="#005953" />
              <Text style={styles.actionHubTextSecondary}>Rounds History ({admission.rounds_count})</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionHubBtnSecondary}
              onPress={() => navigation.navigate('CareTeam', { patientId: admission.patient_id })}
            >
              <MaterialCommunityIcons name="account-group-outline" size={16} color="#005953" />
              <Text style={styles.actionHubTextSecondary}>Care Team ({admission.care_team_count})</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.actionHubRowSecondary}>
            <TouchableOpacity
              style={styles.actionHubBtnSecondary}
              onPress={() =>
                navigation.navigate('ClinicalNotes', {
                  patientId: admission.patient_id,
                  patientName: admission.patient_name,
                })
              }
            >
              <MaterialCommunityIcons name="notebook-outline" size={16} color="#005953" />
              <Text style={styles.actionHubTextSecondary}>Clinical Notes</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionHubBtnSecondary}
              onPress={() =>
                navigation.navigate('Documents', {
                  patientId: admission.patient_id,
                  patientName: admission.patient_name,
                })
              }
            >
              <MaterialCommunityIcons name="file-document-multiple-outline" size={16} color="#005953" />
              <Text style={styles.actionHubTextSecondary}>EHR Documents</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.actionHubRowSecondary}>
            <TouchableOpacity
              style={styles.actionHubBtnSecondary}
              onPress={() =>
                navigation.navigate('Procedures', {
                  patientId: admission.patient_id,
                  patientName: admission.patient_name,
                })
              }
            >
              <MaterialCommunityIcons name="needle" size={16} color="#005953" />
              <Text style={styles.actionHubTextSecondary}>Procedures</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionHubBtnSecondary}
              onPress={() =>
                navigation.navigate('Surgeries', {
                  admissionId: admission.id,
                  patientId: admission.patient_id,
                })
              }
            >
              <MaterialCommunityIcons name="knife" size={16} color="#005953" />
              <Text style={styles.actionHubTextSecondary}>Surgeries & OT</Text>
            </TouchableOpacity>
          </View>

          {/* Discharge Action Button */}
          {admission.status === 'ACTIVE' ? (
            <TouchableOpacity
              style={[styles.actionHubBtnPrimary, { backgroundColor: '#B91C1C', marginTop: 4 }]}
              onPress={() =>
                navigation.navigate('DischargePatient', {
                  admissionId: admission.id,
                  patientId: admission.patient_id,
                  patientName: admission.patient_name,
                })
              }
            >
              <MaterialCommunityIcons name="exit-to-app" size={18} color="#FFFFFF" />
              <Text style={styles.actionHubTextPrimary}>Authorize Discharge & Summary</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[styles.actionHubBtnPrimary, { backgroundColor: '#005953', marginTop: 4 }]}
              onPress={() =>
                navigation.navigate('DischargeSummary', {
                  admissionId: admission.id,
                })
              }
            >
              <MaterialCommunityIcons name="file-certificate-outline" size={18} color="#FFFFFF" />
              <Text style={styles.actionHubTextPrimary}>View Discharge Summary</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Clinical Diagnosis & Progress Card */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionCardHeader}>
            <MaterialCommunityIcons name="text-box-search-outline" size={20} color="#005953" />
            <Text style={styles.sectionCardTitle}>Admitting Diagnosis & Notes</Text>
          </View>
          <Text style={styles.diagPrimary}>{admission.admitting_diagnosis}</Text>
          <Text style={styles.notesBody}>{admission.clinical_notes}</Text>
          <View style={styles.doctorBadge}>
            <MaterialCommunityIcons name="doctor" size={16} color="#005953" />
            <Text style={styles.doctorBadgeText}>Attending: {admission.attending_physician}</Text>
          </View>
        </View>

        {/* Daily Standing Orders Card */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionCardHeader}>
            <MaterialCommunityIcons name="playlist-check" size={20} color="#005953" />
            <Text style={styles.sectionCardTitle}>Daily Standing Orders ({admission.daily_orders?.length || 0})</Text>
          </View>
          {admission.daily_orders && admission.daily_orders.length > 0 ? (
            admission.daily_orders.map((order, idx) => (
              <View key={idx} style={styles.orderRow}>
                <View style={styles.orderBullet}>
                  <Text style={styles.orderBulletText}>{idx + 1}</Text>
                </View>
                <Text style={styles.orderText}>{order}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.noOrdersText}>No daily standing orders recorded yet.</Text>
          )}
        </View>
      </ScrollView>

      {/* Transfer Bed/Ward Modal */}
      <Modal visible={showTransferModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Transfer Inpatient Bed/Ward</Text>
              <TouchableOpacity onPress={() => setShowTransferModal(false)}>
                <MaterialCommunityIcons name="close" size={22} color="#64748B" />
              </TouchableOpacity>
            </View>

            <Text style={styles.modalDesc}>
              Update the current ward and bed allocation for {admission.patient_name}. All care team assignments will be retained.
            </Text>

            <Text style={styles.inputLabel}>Destination Ward</Text>
            <TextInput
              style={styles.modalInput}
              value={newWard}
              onChangeText={setNewWard}
              placeholder="e.g. ICU (Block B), Deluxe Ward (Floor 4)"
            />

            <Text style={styles.inputLabel}>Destination Bed Number</Text>
            <TextInput
              style={styles.modalInput}
              value={newBed}
              onChangeText={setNewBed}
              placeholder="e.g. Bed 402-A, ICU-04"
            />

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setShowTransferModal(false)}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.confirmBtn}
                onPress={handleTransferCommit}
                disabled={isSaving}
              >
                {isSaving ? (
                  <ActivityIndicator size="small" color="#FFFFFF" />
                ) : (
                  <Text style={styles.confirmBtnText}>Save Transfer</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 14,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  backButton: {
    padding: 6,
    marginRight: 8,
  },
  headerTitleWrap: {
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
  transferIconBtn: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#E6F7F5',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  heroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 5,
    elevation: 2,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  patientIdentity: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  avatarFallback: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E6F7F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarInitial: {
    fontSize: 20,
    fontWeight: '700',
    color: '#005953',
  },
  heroName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
  },
  heroMeta: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  severityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  severityText: {
    fontSize: 11,
    fontWeight: '700',
  },
  locationStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 14,
  },
  locItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  locText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1E293B',
    marginLeft: 6,
  },
  locDivider: {
    width: 1,
    height: 16,
    backgroundColor: '#CBD5E1',
    marginHorizontal: 8,
  },
  stayProgressWrap: {
    marginTop: 2,
  },
  stayTextRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  stayLabel: {
    fontSize: 11,
    color: '#64748B',
  },
  stayHighlight: {
    fontSize: 11,
    fontWeight: '700',
    color: '#005953',
  },
  progressBarTrack: {
    height: 6,
    backgroundColor: '#E2E8F0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: 6,
    backgroundColor: '#005953',
    borderRadius: 3,
  },
  vitalsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  vitalBox: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 10,
    marginHorizontal: 3,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
  },
  vitalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  vitalName: {
    fontSize: 10,
    fontWeight: '700',
    color: '#64748B',
    marginLeft: 4,
  },
  vitalData: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  vitalUnit: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 2,
  },
  actionHub: {
    marginBottom: 16,
  },
  actionHubBtnPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#005953',
    borderRadius: 10,
    paddingVertical: 12,
    marginBottom: 8,
    shadowColor: '#005953',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 2,
  },
  actionHubTextPrimary: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    marginLeft: 8,
  },
  actionHubRowSecondary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  actionHubBtnSecondary: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    paddingVertical: 10,
    marginHorizontal: 3,
  },
  actionHubTextSecondary: {
    fontSize: 12,
    fontWeight: '600',
    color: '#005953',
    marginLeft: 6,
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sectionCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionCardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    marginLeft: 8,
  },
  diagPrimary: {
    fontSize: 14,
    fontWeight: '700',
    color: '#005953',
    marginBottom: 6,
  },
  notesBody: {
    fontSize: 13,
    color: '#334155',
    lineHeight: 19,
    marginBottom: 10,
  },
  doctorBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  doctorBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
    marginLeft: 6,
  },
  orderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  orderBullet: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#E6F7F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    marginTop: 1,
  },
  orderBulletText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#005953',
  },
  orderText: {
    flex: 1,
    fontSize: 13,
    color: '#1E293B',
    lineHeight: 18,
  },
  noOrdersText: {
    fontSize: 13,
    color: '#94A3B8',
    fontStyle: 'italic',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 20,
    width: '100%',
    maxWidth: 400,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
  },
  modalDesc: {
    fontSize: 12,
    color: '#64748B',
    lineHeight: 17,
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 6,
  },
  modalInput: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0F172A',
    marginBottom: 14,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
  },
  cancelBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    marginRight: 8,
  },
  cancelBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  confirmBtn: {
    backgroundColor: '#005953',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
  },
  confirmBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default AdmissionDetailsScreen;
