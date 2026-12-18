import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
  ActivityIndicator,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  fetchEpisodeDetails,
  saveOpdDraft,
} from '../../../store/consultation/consultationSlice';
import { RootStackParamList } from '../../../navigation/NavigationTypes';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteParams = {
  OPDVisitDraft: {
    episodeId: string;
    encounterNumber?: string;
  };
};

export const OPDVisitDraftScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProp<RouteParams, 'OPDVisitDraft'>>();
  const dispatch = useAppDispatch();
  const { activeEpisode, savingDraft, lastSavedAt } = useAppSelector(
    (state) => state.consultation
  );

  const episodeId = route.params?.episodeId || activeEpisode?.episode_id || 'EP-2026-8801';
  const encounterNumber = route.params?.encounterNumber || activeEpisode?.encounter_number || 'OPD-2026-1029';

  // Live timer
  const [secondsElapsed, setSecondsElapsed] = useState(320);

  useEffect(() => {
    dispatch(fetchEpisodeDetails(episodeId));
    const timer = setInterval(() => {
      setSecondsElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [dispatch, episodeId]);

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSaveDraft = async () => {
    const res = await dispatch(
      saveOpdDraft({
        episodeId,
        payload: {
          duration_minutes: Math.ceil(secondsElapsed / 60),
          notes: 'Draft saved by physician',
        },
      })
    );
    if (saveOpdDraft.fulfilled.match(res)) {
      Alert.alert('Draft Saved ✅', 'Encounter draft saved to cloud EHR.');
    }
  };

  const vitalsRecorded = !!activeEpisode?.draft_data?.vitals;
  const diagnosesRecorded = !!activeEpisode?.draft_data?.diagnoses?.length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerSubtitle}>SCREEN D25 • OPD ENCOUNTER BOARD</Text>
          <Text style={styles.headerTitle}>Encounter: {encounterNumber}</Text>
        </View>
        <TouchableOpacity
          style={styles.saveDraftBtn}
          onPress={handleSaveDraft}
          disabled={savingDraft}
        >
          {savingDraft ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <>
              <MaterialCommunityIcons name="cloud-upload-outline" size={16} color="#FFFFFF" />
              <Text style={styles.saveDraftBtnText}>Save</Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Status & Live Timer Bar */}
        <View style={styles.statusBarCard}>
          <View style={styles.timerCol}>
            <MaterialCommunityIcons name="timer-outline" size={20} color="#005953" />
            <Text style={styles.timerText}>{formatTimer(secondsElapsed)}</Text>
            <Text style={styles.timerLabel}>Consultation Time</Text>
          </View>
          <View style={styles.verticalDivider} />
          <View style={styles.syncCol}>
            <View style={styles.syncPill}>
              <View style={styles.pulseDot} />
              <Text style={styles.syncPillText}>AUTOSAVING</Text>
            </View>
            <Text style={styles.syncTime}>Last: {lastSavedAt || 'Just now'}</Text>
          </View>
        </View>

        {/* Patient Demographic Card */}
        <View style={styles.patientCard}>
          <View style={styles.avatar}>
            <MaterialCommunityIcons name="account" size={26} color="#005953" />
          </View>
          <View style={styles.patientDetails}>
            <Text style={styles.patientName}>
              {activeEpisode?.patient?.name || 'Priya Sharma'}
            </Text>
            <Text style={styles.patientSub}>
              ID: {activeEpisode?.patient?.id || 'PAT-001245'} • Female, 32 yrs • Blood: B+
            </Text>
            <Text style={styles.patientClinic}>
              {activeEpisode?.location?.name || 'Sharma Heart Care Clinic'}
            </Text>
          </View>
          <View style={styles.feeBadge}>
            <Text style={styles.feeBadgeText}>₹600 Paid</Text>
          </View>
        </View>

        {/* Workflow Progression Steps */}
        <Text style={styles.workflowHeading}>Clinical Encounter Steps</Text>

        {/* Step 1: Complaints & Vitals Examination */}
        <TouchableOpacity
          style={styles.stepCard}
          onPress={() =>
            navigation.navigate('ComplaintExamination' as any, {
              episodeId,
            })
          }
        >
          <View style={[styles.stepIconWrap, vitalsRecorded && styles.stepIconWrapDone]}>
            <MaterialCommunityIcons
              name={vitalsRecorded ? 'check' : 'heart-pulse'}
              size={22}
              color={vitalsRecorded ? '#FFFFFF' : '#005953'}
            />
          </View>
          <View style={styles.stepInfo}>
            <View style={styles.stepTitleRow}>
              <Text style={styles.stepTitle}>1. Complaints & Vitals Exam (D26)</Text>
              <View style={[styles.stepStatusBadge, vitalsRecorded ? styles.badgeDone : styles.badgePending]}>
                <Text style={[styles.stepStatusText, vitalsRecorded ? styles.textDone : styles.textPending]}>
                  {vitalsRecorded ? 'Recorded' : 'Pending'}
                </Text>
              </View>
            </View>
            <Text style={styles.stepDesc}>
              {vitalsRecorded
                ? `BP: ${activeEpisode?.draft_data?.vitals?.systolic_bp || 128}/${activeEpisode?.draft_data?.vitals?.diastolic_bp || 82} • HR: ${activeEpisode?.draft_data?.vitals?.heart_rate || 78} bpm`
                : 'Enter blood pressure, pulse, SpO2, BMI & systemic findings'}
            </Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={22} color="#94A3B8" />
        </TouchableOpacity>

        {/* Step 2: Diagnosis & Treatment Plan */}
        <TouchableOpacity
          style={styles.stepCard}
          onPress={() =>
            navigation.navigate('DiagnosisTreatment' as any, {
              episodeId,
            })
          }
        >
          <View style={[styles.stepIconWrap, diagnosesRecorded && styles.stepIconWrapDone]}>
            <MaterialCommunityIcons
              name={diagnosesRecorded ? 'check' : 'clipboard-pulse-outline'}
              size={22}
              color={diagnosesRecorded ? '#FFFFFF' : '#005953'}
            />
          </View>
          <View style={styles.stepInfo}>
            <View style={styles.stepTitleRow}>
              <Text style={styles.stepTitle}>2. Diagnosis & Plan (D27)</Text>
              <View style={[styles.stepStatusBadge, diagnosesRecorded ? styles.badgeDone : styles.badgePending]}>
                <Text style={[styles.stepStatusText, diagnosesRecorded ? styles.textDone : styles.textPending]}>
                  {diagnosesRecorded ? 'Recorded' : 'Pending'}
                </Text>
              </View>
            </View>
            <Text style={styles.stepDesc}>
              {diagnosesRecorded
                ? `Primary: ${activeEpisode?.draft_data?.diagnoses?.[0]?.name || 'Essential Hypertension'}`
                : 'ICD-10 clinical diagnosis, management plan & advice'}
            </Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={22} color="#94A3B8" />
        </TouchableOpacity>

        {/* Step 3: Link Prescription */}
        <TouchableOpacity
          style={styles.stepCard}
          onPress={() =>
            navigation.navigate('PrescriptionScreen' as any, {
              episodeId,
              patientId: activeEpisode?.patient?.id,
              patientName: activeEpisode?.patient?.name,
            })
          }
        >
          <View style={styles.stepIconWrap}>
            <MaterialCommunityIcons name="pill" size={22} color="#005953" />
          </View>
          <View style={styles.stepInfo}>
            <View style={styles.stepTitleRow}>
              <Text style={styles.stepTitle}>3. e-Prescription (D28)</Text>
              <View style={[styles.stepStatusBadge, styles.badgePending]}>
                <Text style={[styles.stepStatusText, styles.textPending]}>Ready</Text>
              </View>
            </View>
            <Text style={styles.stepDesc}>Search medications, dosage, frequency & food relation</Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={22} color="#94A3B8" />
        </TouchableOpacity>

        {/* Step 4: Finalize & Sign */}
        <TouchableOpacity
          style={styles.stepCard}
          onPress={() =>
            navigation.navigate('ConsultationSummary' as any, {
              episodeId,
            })
          }
        >
          <View style={styles.stepIconWrap}>
            <MaterialCommunityIcons name="file-sign" size={22} color="#005953" />
          </View>
          <View style={styles.stepInfo}>
            <View style={styles.stepTitleRow}>
              <Text style={styles.stepTitle}>4. Review & Finalize (D29)</Text>
              <View style={[styles.stepStatusBadge, styles.badgePending]}>
                <Text style={[styles.stepStatusText, styles.textPending]}>Sign-off</Text>
              </View>
            </View>
            <Text style={styles.stepDesc}>Digital signature, PDF generation & immutable record</Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={22} color="#94A3B8" />
        </TouchableOpacity>
      </ScrollView>

      {/* Sticky Bottom Actions */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.primaryActionBtn}
          onPress={() =>
            navigation.navigate('ComplaintExamination' as any, {
              episodeId,
            })
          }
        >
          <Text style={styles.primaryActionBtnText}>Continue to Vitals & Exam (D26)</Text>
          <MaterialCommunityIcons name="arrow-right" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    backgroundColor: '#004640',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtn: {
    padding: 8,
    marginRight: 8,
  },
  headerTitleWrap: {
    flex: 1,
  },
  headerSubtitle: {
    fontSize: 10,
    fontWeight: '800',
    color: '#A7F3D0',
    letterSpacing: 0.5,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 2,
  },
  saveDraftBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#005953',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2DD4BF',
    gap: 4,
  },
  saveDraftBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 90,
  },
  statusBarCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
  },
  timerCol: {
    flex: 1,
    alignItems: 'center',
  },
  timerText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#005953',
    fontVariant: ['tabular-nums'],
    marginTop: 2,
  },
  timerLabel: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  verticalDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#E2E8F0',
    marginHorizontal: 16,
  },
  syncCol: {
    flex: 1,
    alignItems: 'center',
  },
  syncPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F7F5',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    gap: 5,
  },
  pulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#00A884',
  },
  syncPillText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#005953',
    letterSpacing: 0.5,
  },
  syncTime: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 6,
  },
  patientCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E6F7F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  patientDetails: {
    flex: 1,
  },
  patientName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  patientSub: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  patientClinic: {
    fontSize: 11,
    color: '#005953',
    fontWeight: '600',
    marginTop: 2,
  },
  feeBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  feeBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#16A34A',
  },
  workflowHeading: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 12,
  },
  stepCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  stepIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#E6F7F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  stepIconWrapDone: {
    backgroundColor: '#005953',
  },
  stepInfo: {
    flex: 1,
  },
  stepTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginRight: 6,
  },
  stepTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
  },
  stepStatusBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeDone: {
    backgroundColor: '#DCFCE7',
  },
  badgePending: {
    backgroundColor: '#FEF3C7',
  },
  stepStatusText: {
    fontSize: 10,
    fontWeight: '700',
  },
  textDone: {
    color: '#16A34A',
  },
  textPending: {
    color: '#D97706',
  },
  stepDesc: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
    lineHeight: 16,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderColor: '#E2E8F0',
    padding: 16,
  },
  primaryActionBtn: {
    backgroundColor: '#005953',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 10,
    gap: 8,
  },
  primaryActionBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

export default OPDVisitDraftScreen;
