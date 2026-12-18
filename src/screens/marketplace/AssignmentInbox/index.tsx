import React, { useEffect, useState } from 'react';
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
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  fetchAssignments,
  acceptAssignmentThunk,
  declineAssignmentThunk,
} from '../../../store/marketplace/marketplaceSlice';
import { MarketplaceAssignment } from '../../../api/mock/mockData';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const AssignmentInboxScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();

  const { assignments, isLoading } = useAppSelector((state) => state.marketplace);

  const [activeFilter, setActiveFilter] = useState<'ALL' | 'OFFERED' | 'ACCEPTED' | 'COMPLETED'>('ALL');

  useEffect(() => {
    dispatch(fetchAssignments(undefined));
  }, [dispatch]);

  const handleAccept = async (assignment: MarketplaceAssignment) => {
    try {
      await dispatch(acceptAssignmentThunk(assignment.id)).unwrap();
      Alert.alert(
        'Assignment Accepted',
        `You have confirmed case ${assignment.id} for ${assignment.patient_name}.\nConsultation waiting room is ready.`,
        [
          {
            text: 'Launch Consultation',
            onPress: () =>
              navigation.navigate('ActiveAssignment' as any, { assignmentId: assignment.id }),
          },
        ]
      );
    } catch (err: any) {
      Alert.alert('Notice', err || 'Accepted assignment');
    }
  };

  const handleDecline = (assignment: MarketplaceAssignment) => {
    Alert.alert(
      'Decline Assignment',
      'Please select why you cannot take this case so the system can reroute immediately:',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'In Surgery / OT',
          onPress: () => dispatch(declineAssignmentThunk({ assignmentId: assignment.id, reason: 'IN_SURGERY' })),
        },
        {
          text: 'Off-Duty',
          onPress: () => dispatch(declineAssignmentThunk({ assignmentId: assignment.id, reason: 'OFF_DUTY' })),
        },
      ]
    );
  };

  const filteredAssignments = assignments.filter((a) => {
    if (activeFilter === 'ALL') return true;
    return a.status === activeFilter;
  });

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#0F172A" />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>Marketplace Job Inbox</Text>
          <Text style={styles.headerSubtitle}>Real-Time Assignments & Triage (M05–M07)</Text>
        </View>
        <TouchableOpacity
          style={styles.refreshBtn}
          onPress={() => dispatch(fetchAssignments(undefined))}
        >
          <MaterialCommunityIcons name="refresh" size={18} color="#005953" />
        </TouchableOpacity>
      </View>

      {/* Filter Chips */}
      <View style={styles.filterRow}>
        {[
          { key: 'ALL', label: 'All Jobs' },
          { key: 'OFFERED', label: 'Incoming Offers' },
          { key: 'ACCEPTED', label: 'In Progress' },
          { key: 'COMPLETED', label: 'Completed' },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.filterChip, activeFilter === tab.key && styles.filterChipActive]}
            onPress={() => setActiveFilter(tab.key as any)}
          >
            <Text
              style={[
                styles.filterChipText,
                activeFilter === tab.key && styles.filterChipTextActive,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {isLoading ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#005953" />
            <Text style={styles.loadingText}>Polling on-demand dispatch queue...</Text>
          </View>
        ) : filteredAssignments.length === 0 ? (
          <View style={styles.emptyCard}>
            <MaterialCommunityIcons name="tray-full" size={44} color="#94A3B8" />
            <Text style={styles.emptyTitle}>No Assignments Found</Text>
            <Text style={styles.emptySub}>
              Ensure your availability toggle is ON in My Participations to receive real-time alerts.
            </Text>
          </View>
        ) : (
          filteredAssignments.map((item) => {
            const isEmergency = item.urgency === 'EMERGENCY';
            const isHigh = item.urgency === 'HIGH';

            return (
              <View key={item.id} style={styles.jobCard}>
                {/* Top Badge Strip */}
                <View style={styles.cardHeader}>
                  <View
                    style={[
                      styles.urgencyBadge,
                      isEmergency
                        ? styles.urgencyEmergency
                        : isHigh
                        ? styles.urgencyHigh
                        : styles.urgencyStandard,
                    ]}
                  >
                    <MaterialCommunityIcons
                      name={isEmergency ? 'alarm-light' : 'clock-fast'}
                      size={12}
                      color="#FFFFFF"
                    />
                    <Text style={styles.urgencyText}>{item.urgency} TRIAGE</Text>
                  </View>

                  {item.sla_minutes_remaining > 0 && item.status === 'OFFERED' && (
                    <View style={styles.timerPill}>
                      <MaterialCommunityIcons name="timer-sand" size={12} color="#DC2626" />
                      <Text style={styles.timerText}>
                        Expires in {item.sla_minutes_remaining}m
                      </Text>
                    </View>
                  )}
                  {item.status === 'ACCEPTED' && (
                    <View style={styles.inProgressPill}>
                      <Text style={styles.inProgressText}>ACTIVE SESSION</Text>
                    </View>
                  )}
                  {item.status === 'COMPLETED' && (
                    <View style={styles.completedPill}>
                      <Text style={styles.completedText}>SETTLED</Text>
                    </View>
                  )}
                </View>

                {/* Service & Patient Info */}
                <Text style={styles.serviceName}>{item.service_name}</Text>
                <View style={styles.patientRow}>
                  <Text style={styles.patientName}>{item.patient_name}</Text>
                  <Text style={styles.patientMeta}>
                    {item.patient_age} yrs • {item.patient_gender} • {item.patient_location}
                  </Text>
                </View>

                {/* Chief Complaint Callout */}
                <View style={styles.complaintBox}>
                  <Text style={styles.complaintLabel}>CHIEF COMPLAINT</Text>
                  <Text style={styles.complaintText}>{item.chief_complaint}</Text>
                </View>

                {/* Match Score & Remuneration Banner */}
                <View style={styles.metaBanner}>
                  <View style={styles.matchScoreBox}>
                    <MaterialCommunityIcons name="star-check" size={16} color="#005953" />
                    <Text style={styles.matchScoreText}>{item.match_score}% Doctor Match</Text>
                  </View>
                  <View style={styles.payoutBox}>
                    <Text style={styles.payoutLabel}>Guaranteed Fee</Text>
                    <Text style={styles.payoutValue}>₹{item.remuneration_inr}</Text>
                  </View>
                </View>

                {/* Action Buttons */}
                {item.status === 'OFFERED' && (
                  <View style={styles.actionRow}>
                    <TouchableOpacity
                      style={styles.declineBtn}
                      onPress={() => handleDecline(item)}
                    >
                      <Text style={styles.declineText}>Decline</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.acceptBtn}
                      onPress={() => handleAccept(item)}
                    >
                      <MaterialCommunityIcons name="check" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
                      <Text style={styles.acceptText}>Accept Case (₹{item.remuneration_inr})</Text>
                    </TouchableOpacity>
                  </View>
                )}

                {item.status === 'ACCEPTED' && (
                  <TouchableOpacity
                    style={styles.resumeBtn}
                    onPress={() =>
                      navigation.navigate('ActiveAssignment' as any, { assignmentId: item.id })
                    }
                  >
                    <MaterialCommunityIcons name="video" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
                    <Text style={styles.resumeBtnText}>Open Active Consultation & Records</Text>
                  </TouchableOpacity>
                )}
              </View>
            );
          })
        )}
      </ScrollView>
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
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  headerSubtitle: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  refreshBtn: {
    padding: 8,
    backgroundColor: '#E6F7F5',
    borderRadius: 8,
  },
  filterRow: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
  },
  filterChipActive: {
    backgroundColor: '#005953',
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  loadingBox: {
    padding: 40,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    color: '#64748B',
    fontSize: 12,
  },
  emptyCard: {
    padding: 40,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginTop: 20,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 12,
  },
  emptySub: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 4,
    lineHeight: 16,
  },
  jobCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  urgencyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  urgencyEmergency: {
    backgroundColor: '#DC2626',
  },
  urgencyHigh: {
    backgroundColor: '#D97706',
  },
  urgencyStandard: {
    backgroundColor: '#2563EB',
  },
  urgencyText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  timerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  timerText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#DC2626',
  },
  inProgressPill: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  inProgressText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#0284C7',
  },
  completedPill: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  completedText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#15803D',
  },
  serviceName: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  patientRow: {
    marginTop: 4,
    marginBottom: 10,
  },
  patientName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  patientMeta: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  complaintBox: {
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#005953',
    marginBottom: 12,
  },
  complaintLabel: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#64748B',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  complaintText: {
    fontSize: 12,
    color: '#1E293B',
    lineHeight: 17,
  },
  metaBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  matchScoreBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  matchScoreText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#005953',
  },
  payoutBox: {
    alignItems: 'flex-end',
  },
  payoutLabel: {
    fontSize: 9,
    color: '#64748B',
  },
  payoutValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#005953',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  declineBtn: {
    flex: 1,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  declineText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
  },
  acceptBtn: {
    flex: 2,
    height: 44,
    borderRadius: 8,
    backgroundColor: '#005953',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  acceptText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  resumeBtn: {
    height: 44,
    borderRadius: 8,
    backgroundColor: '#0284C7',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  resumeBtnText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default AssignmentInboxScreen;
