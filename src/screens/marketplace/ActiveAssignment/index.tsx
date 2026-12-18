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
import { completeAssignmentThunk } from '../../../store/marketplace/marketplaceSlice';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, any>;

export const ActiveAssignmentScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const assignmentId = route.params?.assignmentId || 'ASG-2026-901';

  const { assignments, isLoading } = useAppSelector((state) => state.marketplace);
  const assignment = assignments.find((a) => a.id === assignmentId) || assignments[0];

  const [milestones, setMilestones] = useState(
    assignment?.milestones || [
      { title: 'Triage Intake Form Completed', done: true, timestamp: '10:32 AM' },
      { title: 'Pre-consult ECG Uploaded', done: true, timestamp: '10:34 AM' },
      { title: 'Doctor Connect & Consultation', done: false },
      { title: 'Clinical Prescription & Advice Sign-off', done: false },
    ]
  );

  const [clinicalNotes, setClinicalNotes] = useState(
    'Patient presented with acute retrosternal chest pain. Advised immediate loading dose Aspirin 300mg + Ticagrelor 180mg. Recommended urgent transfer to cath lab facility.'
  );

  const toggleMilestone = (index: number) => {
    const updated = [...milestones];
    updated[index].done = !updated[index].done;
    if (updated[index].done) {
      updated[index].timestamp = 'Just now';
    }
    setMilestones(updated);
  };

  const handleComplete = async () => {
    try {
      await dispatch(
        completeAssignmentThunk({
          assignmentId: assignment?.id || assignmentId,
          notes: clinicalNotes,
        })
      ).unwrap();

      Alert.alert(
        'Case Finalized & Credited',
        `Marketplace assignment completed successfully!\n\nRemuneration: ₹${assignment?.remuneration_inr || 1200} credited directly to your Professional Fee Ledger.`,
        [
          {
            text: 'View Ledger / Earnings',
            onPress: () => navigation.navigate('Earnings' as any),
          },
          {
            text: 'Return to Inbox',
            onPress: () => navigation.navigate('AssignmentInbox' as any),
          },
        ]
      );
    } catch (err: any) {
      Alert.alert('Notice', err || 'Assignment marked complete.');
    }
  };

  if (!assignment) {
    return (
      <View style={styles.emptyContainer}>
        <Text>Assignment not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#0F172A" />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>Active Marketplace Case</Text>
          <Text style={styles.headerSubtitle}>Operational Fulfillment (M08) • {assignment.id}</Text>
        </View>
        <View style={styles.liveBadge}>
          <View style={styles.liveDot} />
          <Text style={styles.liveText}>In Session</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Patient Hero Card */}
        <View style={styles.patientHero}>
          <View style={styles.patientAvatar}>
            <Text style={styles.avatarText}>{assignment.patient_name.charAt(0)}</Text>
          </View>
          <View style={styles.patientInfo}>
            <Text style={styles.patientName}>{assignment.patient_name}</Text>
            <Text style={styles.patientMeta}>
              {assignment.patient_age} yrs • {assignment.patient_gender} • {assignment.patient_location}
            </Text>
            <Text style={styles.serviceTag}>{assignment.service_name}</Text>
          </View>
          <View style={styles.feeBadge}>
            <Text style={styles.feeLabel}>Payout</Text>
            <Text style={styles.feeAmount}>₹{assignment.remuneration_inr}</Text>
          </View>
        </View>

        {/* Video Telehealth Launcher Banner */}
        <View style={styles.telehealthCard}>
          <View style={styles.telehealthLeft}>
            <MaterialCommunityIcons name="video" size={24} color="#005953" />
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.telehealthTitle}>High-Definition Secure Video Bridge</Text>
              <Text style={styles.telehealthSub}>End-to-end encrypted WebRTC room</Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.joinCallBtn}
            onPress={() =>
              Alert.alert('Video Teleconsult Bridge', 'Connecting to WebRTC media gateway...')
            }
          >
            <Text style={styles.joinCallText}>Join Call</Text>
          </TouchableOpacity>
        </View>

        {/* Chief Complaint & Triage Summary */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="clipboard-pulse-outline" size={20} color="#005953" />
            <Text style={styles.sectionTitle}>Triage Presentation</Text>
          </View>
          <Text style={styles.complaintBody}>{assignment.chief_complaint}</Text>
        </View>

        {/* Interactive Case Milestones Checklist */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="format-list-checks" size={20} color="#005953" />
            <Text style={styles.sectionTitle}>Case Milestones Tracker</Text>
          </View>

          {milestones.map((m, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.milestoneRow}
              onPress={() => toggleMilestone(idx)}
              activeOpacity={0.7}
            >
              <MaterialCommunityIcons
                name={m.done ? 'checkbox-marked-circle' : 'checkbox-blank-circle-outline'}
                size={22}
                color={m.done ? '#00A884' : '#94A3B8'}
              />
              <View style={styles.milestoneTextWrap}>
                <Text style={[styles.milestoneTitle, m.done && styles.milestoneDoneText]}>
                  {m.title}
                </Text>
                {m.timestamp && <Text style={styles.milestoneTime}>{m.timestamp}</Text>}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Clinical Advice & Sign-off Notes */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="pencil-box-outline" size={20} color="#005953" />
            <Text style={styles.sectionTitle}>Doctor Encounter Advice & Summary</Text>
          </View>
          <TextInput
            style={styles.notesInput}
            value={clinicalNotes}
            onChangeText={setClinicalNotes}
            multiline
            numberOfLines={4}
          />
        </View>
      </ScrollView>

      {/* Sticky Bottom Finalize CTA */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.completeBtn, isLoading && styles.btnDisabled]}
          onPress={handleComplete}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <>
              <MaterialCommunityIcons name="check-all" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
              <Text style={styles.completeBtnText}>Finalize Case & Disburse ₹{assignment.remuneration_inr}</Text>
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
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 6,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2563EB',
  },
  liveText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 90,
  },
  patientHero: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 14,
  },
  patientAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#005953',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 18,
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
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  serviceTag: {
    fontSize: 11,
    fontWeight: '600',
    color: '#005953',
    marginTop: 4,
  },
  feeBadge: {
    alignItems: 'flex-end',
    backgroundColor: '#E6F7F5',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  feeLabel: {
    fontSize: 9,
    color: '#64748B',
  },
  feeAmount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#005953',
  },
  telehealthCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#E6F7F5',
    padding: 12,
    borderRadius: 10,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#B2EBF2',
  },
  telehealthLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  telehealthTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#005953',
  },
  telehealthSub: {
    fontSize: 10,
    color: '#005953',
    marginTop: 1,
  },
  joinCallBtn: {
    backgroundColor: '#005953',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  joinCallText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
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
  sectionTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  complaintBody: {
    fontSize: 12,
    color: '#334155',
    lineHeight: 18,
  },
  milestoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
    gap: 10,
  },
  milestoneTextWrap: {
    flex: 1,
  },
  milestoneTitle: {
    fontSize: 12,
    color: '#1E293B',
    fontWeight: '500',
  },
  milestoneDoneText: {
    color: '#64748B',
    textDecorationLine: 'line-through',
  },
  milestoneTime: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 2,
  },
  notesInput: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    padding: 10,
    fontSize: 12,
    color: '#1E293B',
    backgroundColor: '#F8FAFC',
    textAlignVertical: 'top',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  completeBtn: {
    backgroundColor: '#005953',
    height: 48,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnDisabled: {
    opacity: 0.7,
  },
  completeBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default ActiveAssignmentScreen;
