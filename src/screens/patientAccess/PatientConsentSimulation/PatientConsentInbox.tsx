import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  fetchPatientConsentRequests,
  fetchActiveConsents,
} from '../../../store/consentSimulation/consentSimulationSlice';
import { PatientConsentRequestItem } from '../../../api/patient/patientConsentApi';
import { RootStackParamList } from '../../../navigation/NavigationTypes';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const PatientConsentInboxScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();
  const { requests, activeConsents, loading } = useAppSelector(
    (state) => state.consentSimulation
  );
  const [activeTab, setActiveTab] = useState<'REQUESTS' | 'ACTIVE'>('REQUESTS');

  useEffect(() => {
    dispatch(fetchPatientConsentRequests());
    dispatch(fetchActiveConsents());
  }, [dispatch]);

  const onRefresh = () => {
    dispatch(fetchPatientConsentRequests());
    dispatch(fetchActiveConsents());
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          accessibilityLabel="Back"
        >
          <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <View style={styles.simulationBadge}>
            <MaterialCommunityIcons name="cellphone-check" size={14} color="#005953" />
            <Text style={styles.simulationBadgeText}>PATIENT DEVICE SIMULATION</Text>
          </View>
          <Text style={styles.headerTitle}>Consent Authorization Inbox</Text>
          <Text style={styles.headerSubtitle}>Patient: Priya Sharma (PAT-001245)</Text>
        </View>
      </View>

      {/* Top Advisory Banner */}
      <View style={styles.advisoryBanner}>
        <MaterialCommunityIcons name="shield-account" size={22} color="#005953" />
        <View style={styles.advisoryTextContainer}>
          <Text style={styles.advisoryTitle}>Two-Party Handshake Simulation (P01)</Text>
          <Text style={styles.advisoryDesc}>
            Test how real patients receive cross-doctor access requests and grant granular scope permissions.
          </Text>
        </View>
      </View>

      {/* Segmented Switcher */}
      <View style={styles.segmentedContainer}>
        <TouchableOpacity
          style={[styles.segmentBtn, activeTab === 'REQUESTS' && styles.segmentBtnActive]}
          onPress={() => setActiveTab('REQUESTS')}
        >
          <Text
            style={[
              styles.segmentBtnText,
              activeTab === 'REQUESTS' && styles.segmentBtnTextActive,
            ]}
          >
            Pending Requests ({requests.filter((r) => r.status === 'PENDING').length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.segmentBtn, activeTab === 'ACTIVE' && styles.segmentBtnActive]}
          onPress={() => setActiveTab('ACTIVE')}
        >
          <Text
            style={[
              styles.segmentBtnText,
              activeTab === 'ACTIVE' && styles.segmentBtnTextActive,
            ]}
          >
            Active Consents ({activeConsents.length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Body List */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={onRefresh} colors={['#005953']} />}
      >
        {activeTab === 'REQUESTS' ? (
          requests.length === 0 ? (
            <View style={styles.emptyContainer}>
              <MaterialCommunityIcons name="tray-alert" size={48} color="#94A3B8" />
              <Text style={styles.emptyTitle}>No Pending Consent Requests</Text>
              <Text style={styles.emptySubtitle}>
                When a doctor dispatches a record access request from Screen D22, it will appear here.
              </Text>
            </View>
          ) : (
            requests.map((item: PatientConsentRequestItem) => {
              const isPending = item.status === 'PENDING';
              return (
                <View key={item.id} style={styles.requestCard}>
                  <View style={styles.cardHeaderRow}>
                    <View style={styles.doctorAvatar}>
                      <MaterialCommunityIcons name="doctor" size={24} color="#005953" />
                    </View>
                    <View style={styles.doctorInfoCol}>
                      <Text style={styles.doctorName}>{item.requesting_doctor.name}</Text>
                      <Text style={styles.doctorClinic}>
                        {item.requesting_doctor.specialty || 'Physician'} • {item.requesting_doctor.clinic}
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.statusBadge,
                        isPending ? styles.badgePending : styles.badgeDecided,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusBadgeText,
                          isPending ? styles.textPending : styles.textDecided,
                        ]}
                      >
                        {item.status}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.cardDivider} />

                  <View style={styles.fieldRow}>
                    <MaterialCommunityIcons name="hospital-building" size={16} color="#64748B" />
                    <Text style={styles.fieldLabel}>Source Records:</Text>
                    <Text style={styles.fieldValue}>{item.source_doctor.clinic}</Text>
                  </View>

                  <View style={styles.fieldRow}>
                    <MaterialCommunityIcons name="bullseye" size={16} color="#64748B" />
                    <Text style={styles.fieldLabel}>Purpose:</Text>
                    <Text style={styles.fieldValue}>{item.purpose}</Text>
                  </View>

                  <View style={styles.categoryWrap}>
                    {item.categories.map((cat, idx) => (
                      <View key={idx} style={styles.categoryChip}>
                        <MaterialCommunityIcons name="file-check-outline" size={13} color="#005953" />
                        <Text style={styles.categoryChipText}>{cat}</Text>
                      </View>
                    ))}
                  </View>

                  <View style={styles.expiryRow}>
                    <MaterialCommunityIcons name="clock-outline" size={14} color="#EA580C" />
                    <Text style={styles.expiryText}>Valid for {item.duration_days} days upon approval</Text>
                  </View>

                  {isPending && (
                    <TouchableOpacity
                      style={styles.reviewButton}
                      onPress={() =>
                        navigation.navigate('PatientConsentReview' as any, {
                          request: item,
                        })
                      }
                    >
                      <Text style={styles.reviewButtonText}>Review & Decide Access</Text>
                      <MaterialCommunityIcons name="chevron-right" size={18} color="#FFFFFF" />
                    </TouchableOpacity>
                  )}
                </View>
              );
            })
          )
        ) : (
          // ACTIVE CONSENTS TAB
          activeConsents.length === 0 ? (
            <View style={styles.emptyContainer}>
              <MaterialCommunityIcons name="shield-check" size={48} color="#94A3B8" />
              <Text style={styles.emptyTitle}>No Active Consents</Text>
              <Text style={styles.emptySubtitle}>
                Permissions you approve will show here with instant 1-tap revocation options.
              </Text>
            </View>
          ) : (
            activeConsents.map((consent) => (
              <View key={consent.consent_id} style={styles.requestCard}>
                <View style={styles.cardHeaderRow}>
                  <View style={[styles.doctorAvatar, { backgroundColor: '#E6F7F5' }]}>
                    <MaterialCommunityIcons name="shield-check" size={24} color="#00A884" />
                  </View>
                  <View style={styles.doctorInfoCol}>
                    <Text style={styles.doctorName}>{consent.doctor_name}</Text>
                    <Text style={styles.doctorClinic}>{consent.clinic}</Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: '#DCFCE7' }]}>
                    <Text style={[styles.statusBadgeText, { color: '#16A34A' }]}>ACTIVE</Text>
                  </View>
                </View>
                <View style={styles.cardDivider} />
                <Text style={styles.activeScopeLabel}>Authorized Categories:</Text>
                <View style={styles.categoryWrap}>
                  {consent.categories.map((c, i) => (
                    <View key={i} style={styles.categoryChip}>
                      <Text style={styles.categoryChipText}>{c}</Text>
                    </View>
                  ))}
                </View>
                <View style={styles.expiryRow}>
                  <MaterialCommunityIcons name="calendar-clock" size={14} color="#005953" />
                  <Text style={[styles.expiryText, { color: '#005953' }]}>
                    Valid until {consent.valid_until}
                  </Text>
                </View>
              </View>
            ))
          )
        )}
      </ScrollView>

      {/* Bottom Shortcut to History */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.historyBtn}
          onPress={() => navigation.navigate('PatientConsentHistory' as any)}
        >
          <MaterialCommunityIcons name="history" size={18} color="#005953" />
          <Text style={styles.historyBtnText}>View Full Patient Consent Audit (P03)</Text>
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
  backButton: {
    padding: 8,
    marginRight: 8,
  },
  headerTitleContainer: {
    flex: 1,
  },
  simulationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#A7F3D0',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginBottom: 4,
    gap: 4,
  },
  simulationBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#005953',
    letterSpacing: 0.5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#E6F7F5',
    marginTop: 2,
  },
  advisoryBanner: {
    flexDirection: 'row',
    backgroundColor: '#E6F7F5',
    borderBottomWidth: 1,
    borderColor: '#99F6E4',
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: 'center',
    gap: 12,
  },
  advisoryTextContainer: {
    flex: 1,
  },
  advisoryTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#005953',
  },
  advisoryDesc: {
    fontSize: 11,
    color: '#334155',
    marginTop: 2,
  },
  segmentedContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 12,
    backgroundColor: '#E2E8F0',
    borderRadius: 10,
    padding: 3,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 8,
  },
  segmentBtnActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  segmentBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  segmentBtnTextActive: {
    color: '#005953',
    fontWeight: '700',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
  },
  requestCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  doctorAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E6F7F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  doctorInfoCol: {
    flex: 1,
  },
  doctorName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  doctorClinic: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgePending: {
    backgroundColor: '#FEF3C7',
  },
  badgeDecided: {
    backgroundColor: '#E2E8F0',
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  textPending: {
    color: '#D97706',
  },
  textDecided: {
    color: '#475569',
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 12,
  },
  fieldRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    gap: 6,
  },
  fieldLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  fieldValue: {
    fontSize: 12,
    color: '#0F172A',
    fontWeight: '600',
    flex: 1,
  },
  categoryWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginVertical: 8,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0FDFA',
    borderWidth: 1,
    borderColor: '#CCFBF1',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 4,
  },
  categoryChipText: {
    fontSize: 11,
    color: '#005953',
    fontWeight: '600',
  },
  expiryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 6,
  },
  expiryText: {
    fontSize: 11,
    color: '#EA580C',
    fontWeight: '500',
  },
  reviewButton: {
    backgroundColor: '#005953',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 11,
    borderRadius: 8,
    marginTop: 14,
    gap: 6,
  },
  reviewButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  activeScopeLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 4,
  },
  bottomBar: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderColor: '#E2E8F0',
    padding: 12,
  },
  historyBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    gap: 6,
  },
  historyBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#005953',
  },
});

export default PatientConsentInboxScreen;
