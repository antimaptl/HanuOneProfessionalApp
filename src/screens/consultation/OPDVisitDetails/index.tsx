import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Modal,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { fetchPrescription } from '../../../store/prescription/prescriptionSlice';
import { fetchEpisodeDetails } from '../../../store/consultation/consultationSlice';
import { prescriptionsApi } from '../../../api/physician/prescriptionsApi';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'OPDVisitDetails'>;
type RouteProps = RouteProp<RootStackParamList, 'OPDVisitDetails'>;

export const OPDVisitDetailsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const episodeId = route.params?.episodeId || 'EP-2026-8801';

  const { activeEpisode } = useAppSelector((state) => state.consultation);
  const { currentPrescription } = useAppSelector((state) => state.prescription);
  const doctor = useAppSelector((state) => state.auth.doctor);

  const [cancelModalVisible, setCancelModalVisible] = useState(false);
  const [cancelReason, setCancelReason] = useState('');
  const [isCancelling, setIsCancelling] = useState(false);
  const [isCancelled, setIsCancelled] = useState(false);

  useEffect(() => {
    dispatch(fetchEpisodeDetails(episodeId));
    dispatch(fetchPrescription(episodeId));
  }, [dispatch, episodeId]);

  const handleSharePdf = () => {
    Alert.alert(
      'Download & Share e-Prescription',
      `Accredited PDF generated at:\n${currentPrescription?.pdf_url || 'https://cdn.hanuone.com/rx/RX-2026-9041.pdf'}\n\nLink copied to clipboard and queued for WhatsApp dispatch.`,
      [{ text: 'OK' }]
    );
  };

  const handleConfirmCancel = async () => {
    if (!cancelReason.trim()) {
      Alert.alert('Reason Required', 'Please explain the medical or administrative reason for voiding this record.');
      return;
    }

    try {
      setIsCancelling(true);
      await prescriptionsApi.cancelEpisode(episodeId, cancelReason.trim());
      setIsCancelling(false);
      setCancelModalVisible(false);
      setIsCancelled(true);
      Alert.alert('Encounter Voided', 'This clinical record has been flagged as VOIDED in the regulatory audit trail.');
    } catch (err: any) {
      setIsCancelling(false);
      Alert.alert('Error', err.message || 'Failed to cancel encounter');
    }
  };

  const patient = activeEpisode?.patient || { name: 'Priya Sharma', age: 32, gender: 'Female' };

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate('Dashboard')}>
          <Text style={styles.backIcon}>✕</Text>
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerBadge}>SCREEN D30 • HISTORICAL RECORD</Text>
          <Text style={styles.headerTitle}>OPD Visit Record</Text>
        </View>
        <TouchableOpacity style={styles.homeButton} onPress={() => navigation.navigate('Dashboard')}>
          <Text style={styles.homeButtonText}>Home</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollArea} showsVerticalScrollIndicator={false}>
        {/* Status Lock Banner */}
        <View style={[styles.statusBanner, isCancelled && styles.statusBannerVoided]}>
          <Text style={styles.statusIcon}>{isCancelled ? '🚫' : '🔒'}</Text>
          <View style={styles.statusInfo}>
            <Text style={[styles.statusTitle, isCancelled && styles.statusTitleVoided]}>
              {isCancelled ? 'ENCOUNTER VOIDED / CANCELLED' : 'IMMUTABLE CLINICAL ENCOUNTER'}
            </Text>
            <Text style={styles.statusSubtitle}>
              {isCancelled
                ? 'Voided per doctor request. Retained in compliance audit repository.'
                : 'Digitally signed and sealed with timestamp. Read-only view.'}
            </Text>
          </View>
        </View>

        {/* Quick Action Tiles */}
        {!isCancelled && (
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.actionTile} onPress={handleSharePdf}>
              <Text style={styles.actionTileIcon}>📄</Text>
              <Text style={styles.actionTileText}>Download Rx PDF</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionTile, styles.actionTileTeal]} onPress={handleSharePdf}>
              <Text style={styles.actionTileIcon}>📱</Text>
              <Text style={styles.actionTileText}>Share via WhatsApp</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Encounter Identification */}
        <View style={styles.card}>
          <View style={styles.metaHeader}>
            <View>
              <Text style={styles.encounterTag}>ENCOUNTER #{activeEpisode?.encounter_number || 'OPD-2026-1029'}</Text>
              <Text style={styles.patientFullName}>{patient.name}</Text>
              <Text style={styles.patientSubtitle}>
                {patient.age} Y • {patient.gender} • PAT-001245
              </Text>
            </View>
            <View style={styles.paidBadge}>
              <Text style={styles.paidBadgeText}>₹600 PAID</Text>
            </View>
          </View>
        </View>

        {/* Diagnoses Summary */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Assessment & Diagnosis</Text>
          <View style={styles.diagRow}>
            <View style={styles.icdChip}>
              <Text style={styles.icdChipText}>I10</Text>
            </View>
            <View style={styles.diagContent}>
              <Text style={styles.diagMain}>Essential (primary) hypertension</Text>
              <Text style={styles.diagType}>Final Diagnosis • Recorded under ICD-10</Text>
            </View>
          </View>
        </View>

        {/* Prescribed Medications */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Prescription Details (Rx)</Text>
          {(currentPrescription?.medications || [
            {
              id: '1',
              name: 'Telmisartan 40mg',
              dosage_form: 'Tablet',
              frequency: 'OD',
              timing: 'AFTER_FOOD',
              duration_days: 14,
              quantity: 14,
            },
            {
              id: '2',
              name: 'Pantoprazole 40mg',
              dosage_form: 'Tablet',
              frequency: 'OD',
              timing: 'EMPTY_STOMACH',
              duration_days: 10,
              quantity: 10,
            },
          ]).map((med: any, i: number) => (
            <View key={med.id || i} style={styles.medRow}>
              <Text style={styles.medIndex}>{i + 1}.</Text>
              <View style={styles.medBody}>
                <Text style={styles.medNameText}>{med.name}</Text>
                <Text style={styles.medMetaText}>
                  {med.dosage_form} • {med.frequency} • {med.timing.replace('_', ' ')} • Qty: {med.quantity}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Advice & Follow-Up */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Instructions & Next Visit</Text>
          <Text style={styles.adviceText}>
            {currentPrescription?.general_advice ||
              'Limit sodium intake to <2g/day. Regular 30 min brisk walk. Maintain home BP log.'}
          </Text>
          <View style={styles.nextVisitBox}>
            <Text style={styles.nextVisitLabel}>Scheduled Follow-Up:</Text>
            <Text style={styles.nextVisitDate}>
              {currentPrescription?.follow_up_date || '01 Nov 2026'}
            </Text>
          </View>
        </View>

        {/* Cryptographic Seal & Signer Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Accredited Electronic Seal</Text>
          <View style={styles.sealBox}>
            <Text style={styles.doctorNameSeal}>{doctor?.fullName || 'Dr. Mohammed Kaif'}</Text>
            <Text style={styles.doctorDegreeSeal}>
              {doctor?.qualification || 'MBBS, MD'} • {doctor?.registrationNumber || 'MPMC/2015/123456'}
            </Text>
            <Text style={styles.hashText}>
              Seal Hash: {currentPrescription?.signature_hash || 'SIG-SHA256-KAIF-MPMC123456-20261018'}
            </Text>
          </View>
        </View>

        {/* Void / Cancel Action */}
        {!isCancelled && (
          <TouchableOpacity
            style={styles.cancelLinkButton}
            onPress={() => setCancelModalVisible(true)}>
            <Text style={styles.cancelLinkText}>⚠️ Void / Cancel This Medical Record</Text>
          </TouchableOpacity>
        )}
      </ScrollView>

      {/* Cancellation Modal */}
      <Modal visible={cancelModalVisible} transparent animationType="fade">
        <View style={styles.modalBg}>
          <View style={styles.modalBox}>
            <Text style={styles.modalAlertTitle}>Void Medical Record</Text>
            <Text style={styles.modalAlertSubtitle}>
              Regulatory warning: Voiding a signed encounter requires documenting clinical justification. An audit log will be permanently stored.
            </Text>

            <TextInput
              style={styles.reasonInput}
              multiline
              numberOfLines={3}
              placeholder="State justification (e.g. Test entry, patient wrong chart)..."
              placeholderTextColor="#8FA3A1"
              value={cancelReason}
              onChangeText={setCancelReason}
            />

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.modalCancelBtn}
                onPress={() => setCancelModalVisible(false)}>
                <Text style={styles.modalCancelBtnText}>Dismiss</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalConfirmBtn}
                disabled={isCancelling}
                onPress={handleConfirmCancel}>
                {isCancelling ? (
                  <ActivityIndicator color="#fff" size="small" />
                ) : (
                  <Text style={styles.modalConfirmBtnText}>Confirm Void</Text>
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
    fontSize: 16,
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
  homeButton: {
    backgroundColor: '#00A884',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  homeButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  scrollArea: {
    flex: 1,
    padding: 16,
  },
  statusBanner: {
    backgroundColor: '#E8F5E9',
    borderRadius: 10,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#2E7D32',
  },
  statusBannerVoided: {
    backgroundColor: '#FFEBEE',
    borderLeftColor: '#C62828',
  },
  statusIcon: {
    fontSize: 22,
    marginRight: 12,
  },
  statusInfo: {
    flex: 1,
  },
  statusTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  statusTitleVoided: {
    color: '#C62828',
  },
  statusSubtitle: {
    fontSize: 11,
    color: '#496361',
    marginTop: 2,
  },
  actionRow: {
    flexDirection: 'row',
    marginBottom: 14,
  },
  actionTile: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    marginRight: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  actionTileTeal: {
    marginRight: 0,
    marginLeft: 8,
    backgroundColor: '#E6F7F5',
  },
  actionTileIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  actionTileText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#005953',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  metaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  encounterTag: {
    fontSize: 10,
    fontWeight: '800',
    color: '#00A884',
    letterSpacing: 0.5,
  },
  patientFullName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1A2E2C',
    marginTop: 2,
  },
  patientSubtitle: {
    fontSize: 12,
    color: '#637D7A',
    marginTop: 2,
  },
  paidBadge: {
    backgroundColor: '#E0F2F1',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  paidBadgeText: {
    color: '#005953',
    fontSize: 11,
    fontWeight: 'bold',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1A2E2C',
    marginBottom: 10,
  },
  diagRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icdChip: {
    backgroundColor: '#E0F2F1',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 10,
  },
  icdChipText: {
    color: '#005953',
    fontWeight: 'bold',
    fontSize: 12,
  },
  diagContent: {
    flex: 1,
  },
  diagMain: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1A2E2C',
  },
  diagType: {
    fontSize: 11,
    color: '#637D7A',
    marginTop: 1,
  },
  medRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F4F7F6',
  },
  medIndex: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#005953',
    marginRight: 8,
    width: 18,
  },
  medBody: {
    flex: 1,
  },
  medNameText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1A2E2C',
  },
  medMetaText: {
    fontSize: 11,
    color: '#637D7A',
    marginTop: 2,
  },
  adviceText: {
    fontSize: 12,
    color: '#496361',
    lineHeight: 18,
  },
  nextVisitBox: {
    marginTop: 12,
    backgroundColor: '#F4F7F6',
    borderRadius: 8,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nextVisitLabel: {
    fontSize: 12,
    color: '#637D7A',
    fontWeight: '600',
  },
  nextVisitDate: {
    fontSize: 12,
    color: '#005953',
    fontWeight: 'bold',
  },
  sealBox: {
    backgroundColor: '#FAFCFC',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E2EBE9',
  },
  doctorNameSeal: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1A2E2C',
  },
  doctorDegreeSeal: {
    fontSize: 11,
    color: '#637D7A',
    marginTop: 2,
  },
  hashText: {
    fontSize: 10,
    color: '#8FA3A1',
    marginTop: 8,
    fontFamily: 'monospace',
  },
  cancelLinkButton: {
    alignItems: 'center',
    paddingVertical: 14,
    marginBottom: 24,
  },
  cancelLinkText: {
    fontSize: 13,
    color: '#E53935',
    fontWeight: '600',
  },
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    padding: 24,
  },
  modalBox: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
  },
  modalAlertTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#C62828',
    marginBottom: 6,
  },
  modalAlertSubtitle: {
    fontSize: 12,
    color: '#637D7A',
    lineHeight: 17,
    marginBottom: 14,
  },
  reasonInput: {
    backgroundColor: '#F4F7F6',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DFE8E6',
    padding: 10,
    fontSize: 12,
    color: '#1A2E2C',
    textAlignVertical: 'top',
    marginBottom: 16,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  modalCancelBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    marginRight: 8,
  },
  modalCancelBtnText: {
    fontSize: 13,
    color: '#637D7A',
    fontWeight: '600',
  },
  modalConfirmBtn: {
    backgroundColor: '#C62828',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  modalConfirmBtnText: {
    fontSize: 13,
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default OPDVisitDetailsScreen;
