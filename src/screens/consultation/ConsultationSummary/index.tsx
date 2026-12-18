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
import { fetchPrescription, finalizeEpisode } from '../../../store/prescription/prescriptionSlice';
import { fetchEpisodeDetails } from '../../../store/consultation/consultationSlice';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'ConsultationSummary'>;
type RouteProps = RouteProp<RootStackParamList, 'ConsultationSummary'>;

export const ConsultationSummaryScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const episodeId = route.params?.episodeId || 'EP-2026-8801';

  const { activeEpisode } = useAppSelector((state) => state.consultation);
  const { currentPrescription, isFinalizing } = useAppSelector((state) => state.prescription);
  const doctor = useAppSelector((state) => state.auth.doctor);

  const [confirmSignature, setConfirmSignature] = useState(true);

  useEffect(() => {
    dispatch(fetchEpisodeDetails(episodeId));
    dispatch(fetchPrescription(episodeId));
  }, [dispatch, episodeId]);

  const handleFinalize = async () => {
    if (!confirmSignature) {
      Alert.alert('Signature Required', 'Please confirm the electronic signature declaration.');
      return;
    }

    try {
      await dispatch(
        finalizeEpisode({
          episodeId,
          payload: {
            digital_signature_confirmed: true,
            notes: 'Encounter concluded with patient agreement on clinical regimen.',
          },
        })
      ).unwrap();

      Alert.alert(
        'Encounter Finalized',
        'Clinical encounter and e-Prescription signed and securely locked.',
        [
          {
            text: 'View Completed Record',
            onPress: () => navigation.navigate('OPDVisitDetails', { episodeId }),
          },
        ]
      );
    } catch (err: any) {
      Alert.alert('Error', err || 'Failed to finalize encounter');
    }
  };

  const patient = activeEpisode?.patient || { name: 'Priya Sharma', age: 32, gender: 'Female' };
  const draft = activeEpisode?.draft_data || {};
  const vitals = draft.vitals || {
    systolic_bp: 128,
    diastolic_bp: 82,
    heart_rate: 78,
    temperature_f: 98.4,
    spo2: 99,
  };

  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerBadge}>SCREEN D29 • ENCOUNTER SIGN-OFF</Text>
          <Text style={styles.headerTitle}>Review & Finalize OPD</Text>
        </View>
        <View style={styles.stepBadge}>
          <Text style={styles.stepBadgeText}>Step 4/4</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollArea} showsVerticalScrollIndicator={false}>
        {/* Verification Warning */}
        <View style={styles.warningCard}>
          <Text style={styles.warningIcon}>🔒</Text>
          <View style={styles.warningTextWrap}>
            <Text style={styles.warningTitle}>Pre-Lock Verification</Text>
            <Text style={styles.warningSubtitle}>
              Finalizing will digitally sign and lock this medical encounter. Any subsequent updates require an addendum audit entry.
            </Text>
          </View>
        </View>

        {/* Patient & Encounter Header */}
        <View style={styles.sectionCard}>
          <View style={styles.metaRow}>
            <View>
              <Text style={styles.encounterNumber}>Encounter #{activeEpisode?.encounter_number || 'OPD-2026-1029'}</Text>
              <Text style={styles.patientName}>{patient.name}</Text>
              <Text style={styles.patientMeta}>
                {patient.age} Y • {patient.gender} • Card: PAT-001245
              </Text>
            </View>
            <View style={styles.typeBadge}>
              <Text style={styles.typeBadgeText}>OPD Consultation</Text>
            </View>
          </View>
        </View>

        {/* Vitals Summary Grid */}
        <View style={styles.sectionCard}>
          <Text style={styles.cardHeaderTitle}>Recorded Vitals</Text>
          <View style={styles.vitalsGrid}>
            <View style={styles.vitalTile}>
              <Text style={styles.vitalLabel}>BP</Text>
              <Text style={styles.vitalVal}>{vitals.systolic_bp}/{vitals.diastolic_bp}</Text>
              <Text style={styles.vitalUnit}>mmHg</Text>
            </View>
            <View style={styles.vitalTile}>
              <Text style={styles.vitalLabel}>Heart Rate</Text>
              <Text style={styles.vitalVal}>{vitals.heart_rate}</Text>
              <Text style={styles.vitalUnit}>bpm</Text>
            </View>
            <View style={styles.vitalTile}>
              <Text style={styles.vitalLabel}>SpO2</Text>
              <Text style={styles.vitalVal}>{vitals.spo2}</Text>
              <Text style={styles.vitalUnit}>%</Text>
            </View>
            <View style={styles.vitalTile}>
              <Text style={styles.vitalLabel}>Temp</Text>
              <Text style={styles.vitalVal}>{vitals.temperature_f}</Text>
              <Text style={styles.vitalUnit}>°F</Text>
            </View>
          </View>
        </View>

        {/* Diagnosis & Findings */}
        <View style={styles.sectionCard}>
          <Text style={styles.cardHeaderTitle}>Clinical Assessment & ICD-10</Text>
          <View style={styles.diagnosisItem}>
            <View style={styles.icdTag}>
              <Text style={styles.icdTagText}>Primary: I10</Text>
            </View>
            <Text style={styles.diagnosisText}>Essential (primary) hypertension</Text>
          </View>
          <View style={[styles.diagnosisItem, { marginTop: 8 }]}>
            <View style={[styles.icdTag, { backgroundColor: '#E0F2F1' }]}>
              <Text style={[styles.icdTagText, { color: '#005953' }]}>Diff: R00.2</Text>
            </View>
            <Text style={styles.diagnosisText}>Palpitations, unspecified</Text>
          </View>
        </View>

        {/* Prescribed Medications */}
        <View style={styles.sectionCard}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardHeaderTitle}>Prescribed Medications</Text>
            <Text style={styles.medCountText}>
              {currentPrescription?.medications?.length || 2} Items
            </Text>
          </View>

          {(currentPrescription?.medications || [
            {
              id: '1',
              name: 'Telmisartan 40mg',
              dosage_form: 'Tablet',
              frequency: 'OD',
              timing: 'AFTER_FOOD',
              duration_days: 14,
              quantity: 14,
              instructions: 'Once daily after breakfast',
            },
            {
              id: '2',
              name: 'Pantoprazole 40mg',
              dosage_form: 'Tablet',
              frequency: 'OD',
              timing: 'EMPTY_STOMACH',
              duration_days: 10,
              quantity: 10,
              instructions: 'Morning 30 min before breakfast',
            },
          ]).map((med: any, index: number) => (
            <View key={med.id || index} style={styles.medItemRow}>
              <View style={styles.medItemBullet}>
                <Text style={styles.bulletNumber}>{index + 1}</Text>
              </View>
              <View style={styles.medItemContent}>
                <Text style={styles.medItemName}>{med.name}</Text>
                <Text style={styles.medItemDose}>
                  {med.dosage_form} • {med.frequency} • {med.timing.replace('_', ' ')} • {med.duration_days} Days
                </Text>
                {med.instructions ? (
                  <Text style={styles.medItemInst}>Note: {med.instructions}</Text>
                ) : null}
              </View>
            </View>
          ))}
        </View>

        {/* Advice & Follow-up */}
        <View style={styles.sectionCard}>
          <Text style={styles.cardHeaderTitle}>Lifestyle Advice & Follow-Up</Text>
          <Text style={styles.adviceBodyText}>
            {currentPrescription?.general_advice ||
              'Limit sodium intake to <2g/day. Regular 30 min brisk walk. Maintain home BP log.'}
          </Text>
          <View style={styles.followUpBanner}>
            <Text style={styles.followUpBannerLabel}>Recommended Next Review:</Text>
            <Text style={styles.followUpBannerDate}>
              {currentPrescription?.follow_up_date || '01 Nov 2026 (In 14 Days)'}
            </Text>
          </View>
        </View>

        {/* Digital Signature & Doctor Stamp */}
        <View style={styles.signatureCard}>
          <Text style={styles.cardHeaderTitle}>Digital Signature & Accreditation</Text>
          <View style={styles.stampBox}>
            <View style={styles.doctorSeal}>
              <Text style={styles.sealIcon}>⚕️</Text>
            </View>
            <View style={styles.sealDetails}>
              <Text style={styles.doctorFullName}>{doctor?.fullName || 'Dr. Mohammed Kaif'}</Text>
              <Text style={styles.doctorDegree}>{doctor?.qualification || 'MBBS, MD (General Medicine)'}</Text>
              <Text style={styles.doctorReg}>Reg No: {doctor?.registrationNumber || 'MPMC/2015/123456'}</Text>
              <Text style={styles.doctorClinic}>Sharma Heart Care Clinic</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() => setConfirmSignature(!confirmSignature)}>
            <View style={[styles.checkbox, confirmSignature && styles.checkboxActive]}>
              {confirmSignature && <Text style={styles.checkboxTick}>✓</Text>}
            </View>
            <Text style={styles.checkboxLabel}>
              I confirm that I have evaluated this patient and hereby issue this accredited electronic prescription under the NMC Telemedicine & EHR Guidelines.
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.signButton, !confirmSignature && styles.signButtonDisabled]}
          disabled={!confirmSignature || isFinalizing}
          onPress={handleFinalize}>
          {isFinalizing ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.signButtonText}>✍️ Sign & Finalize OPD Encounter</Text>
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
  warningCard: {
    backgroundColor: '#FFF8E1',
    borderRadius: 10,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#FFA000',
  },
  warningIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  warningTextWrap: {
    flex: 1,
  },
  warningTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#B78103',
  },
  warningSubtitle: {
    fontSize: 11,
    color: '#7A5B08',
    marginTop: 2,
    lineHeight: 16,
  },
  sectionCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  encounterNumber: {
    fontSize: 11,
    fontWeight: '700',
    color: '#00A884',
    textTransform: 'uppercase',
  },
  patientName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1A2E2C',
    marginTop: 2,
  },
  patientMeta: {
    fontSize: 12,
    color: '#637D7A',
    marginTop: 2,
  },
  typeBadge: {
    backgroundColor: '#E0F2F1',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  typeBadgeText: {
    color: '#005953',
    fontSize: 11,
    fontWeight: '700',
  },
  cardHeaderTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1A2E2C',
    marginBottom: 10,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  medCountText: {
    fontSize: 12,
    color: '#00A884',
    fontWeight: '600',
  },
  vitalsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  vitalTile: {
    flex: 1,
    backgroundColor: '#F4F7F6',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
    marginHorizontal: 3,
  },
  vitalLabel: {
    fontSize: 10,
    color: '#637D7A',
    fontWeight: '600',
  },
  vitalVal: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#005953',
    marginTop: 2,
  },
  vitalUnit: {
    fontSize: 9,
    color: '#8FA3A1',
    marginTop: 1,
  },
  diagnosisItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icdTag: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginRight: 10,
  },
  icdTagText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2E7D32',
  },
  diagnosisText: {
    fontSize: 13,
    color: '#1A2E2C',
    fontWeight: '600',
    flex: 1,
  },
  medItemRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F4F7F6',
  },
  medItemBullet: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#005953',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    marginTop: 2,
  },
  bulletNumber: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  medItemContent: {
    flex: 1,
  },
  medItemName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1A2E2C',
  },
  medItemDose: {
    fontSize: 11,
    color: '#637D7A',
    marginTop: 2,
  },
  medItemInst: {
    fontSize: 11,
    color: '#00A884',
    marginTop: 2,
  },
  adviceBodyText: {
    fontSize: 12,
    color: '#496361',
    lineHeight: 18,
  },
  followUpBanner: {
    marginTop: 12,
    backgroundColor: '#E8EAF6',
    borderRadius: 8,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  followUpBannerLabel: {
    fontSize: 12,
    color: '#3F51B5',
    fontWeight: '600',
  },
  followUpBannerDate: {
    fontSize: 12,
    color: '#3F51B5',
    fontWeight: 'bold',
  },
  signatureCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#C8E6C9',
  },
  stampBox: {
    flexDirection: 'row',
    backgroundColor: '#FAFCFC',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E2EBE9',
    marginBottom: 12,
  },
  doctorSeal: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E0F2F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  sealIcon: {
    fontSize: 22,
  },
  sealDetails: {
    flex: 1,
  },
  doctorFullName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1A2E2C',
  },
  doctorDegree: {
    fontSize: 11,
    color: '#496361',
    marginTop: 1,
  },
  doctorReg: {
    fontSize: 11,
    color: '#005953',
    fontWeight: '600',
    marginTop: 2,
  },
  doctorClinic: {
    fontSize: 10,
    color: '#8FA3A1',
    marginTop: 1,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#005953',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    marginTop: 2,
  },
  checkboxActive: {
    backgroundColor: '#005953',
  },
  checkboxTick: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  checkboxLabel: {
    flex: 1,
    fontSize: 11,
    color: '#496361',
    lineHeight: 16,
  },
  footer: {
    backgroundColor: '#fff',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E2EBE9',
  },
  signButton: {
    backgroundColor: '#005953',
    height: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  signButtonDisabled: {
    backgroundColor: '#A0B2B0',
  },
  signButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});

export default ConsultationSummaryScreen;
