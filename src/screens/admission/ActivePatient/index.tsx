import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
  RefreshControl,
  Image,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { fetchAdmissions } from '../../../store/admission/admissionSlice';
import { InpatientAdmissionItem } from '../../../api/mock/mockData';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const WARD_FILTERS = ['All Wards', 'ICU', 'Deluxe', 'General'];

export const ActivePatientScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();

  const { admissions, isLoading } = useAppSelector((state) => state.admission);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedWard, setSelectedWard] = useState('All Wards');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    dispatch(fetchAdmissions({ status: 'ACTIVE' }));
  }, [dispatch]);

  const onRefresh = async () => {
    setRefreshing(true);
    await dispatch(fetchAdmissions({ status: 'ACTIVE' }));
    setRefreshing(false);
  };

  const activeList = admissions.filter((item) => {
    if (item.status !== 'ACTIVE') return false;
    const matchesSearch =
      item.patient_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.admission_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.bed_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.admitting_diagnosis.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;
    if (selectedWard === 'All Wards') return true;
    return item.ward.toLowerCase().includes(selectedWard.toLowerCase());
  });

  const totalActive = admissions.filter((a) => a.status === 'ACTIVE').length;
  const criticalCount = admissions.filter((a) => a.status === 'ACTIVE' && a.severity === 'CRITICAL').length;
  const moderateCount = admissions.filter((a) => a.status === 'ACTIVE' && a.severity === 'MODERATE').length;

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return { bg: '#FEE2E2', text: '#DC2626', label: 'Critical' };
      case 'MODERATE':
        return { bg: '#FEF3C7', text: '#D97706', label: 'Moderate' };
      default:
        return { bg: '#E6F7F5', text: '#005953', label: 'Stable' };
    }
  };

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
          <Text style={styles.headerTitle}>Inpatient Admissions</Text>
          <Text style={styles.headerSubtitle}>City Care Hospital • Inpatient Care</Text>
        </View>
        <TouchableOpacity
          style={styles.historyBtn}
          onPress={() => navigation.navigate('AdmissionHistory')}
        >
          <MaterialCommunityIcons name="history" size={22} color="#005953" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#005953']} />}
      >
        {/* Metric Summary Ribbon */}
        <View style={styles.metricsRow}>
          <View style={[styles.metricCard, { borderLeftColor: '#005953' }]}>
            <Text style={styles.metricVal}>{totalActive}</Text>
            <Text style={styles.metricLabel}>Total Inpatients</Text>
          </View>
          <View style={[styles.metricCard, { borderLeftColor: '#DC2626' }]}>
            <Text style={[styles.metricVal, { color: '#DC2626' }]}>{criticalCount}</Text>
            <Text style={styles.metricLabel}>Critical / ICU</Text>
          </View>
          <View style={[styles.metricCard, { borderLeftColor: '#D97706' }]}>
            <Text style={[styles.metricVal, { color: '#D97706' }]}>{moderateCount}</Text>
            <Text style={styles.metricLabel}>Moderate Watch</Text>
          </View>
          <View style={[styles.metricCard, { borderLeftColor: '#00A884' }]}>
            <Text style={[styles.metricVal, { color: '#00A884' }]}>78%</Text>
            <Text style={styles.metricLabel}>Occupancy</Text>
          </View>
        </View>

        {/* Action Button: Admit Patient */}
        <TouchableOpacity
          style={styles.admitBannerBtn}
          onPress={() => navigation.navigate('AdmitPatient')}
        >
          <View style={styles.admitBannerLeft}>
            <View style={styles.admitIconWrap}>
              <MaterialCommunityIcons name="bed-outline" size={24} color="#FFFFFF" />
            </View>
            <View>
              <Text style={styles.admitBannerTitle}>New Patient Admission</Text>
              <Text style={styles.admitBannerSub}>Assign ward, bed number & clinical orders</Text>
            </View>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <MaterialCommunityIcons name="magnify" size={20} color="#64748B" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by patient, bed (402-A), diagnosis..."
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <MaterialCommunityIcons name="close-circle" size={18} color="#94A3B8" />
            </TouchableOpacity>
          )}
        </View>

        {/* Ward Filter Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.wardFilterScroll}
          contentContainerStyle={styles.wardFilterContainer}
        >
          {WARD_FILTERS.map((w) => {
            const active = selectedWard === w;
            return (
              <TouchableOpacity
                key={w}
                style={[styles.wardPill, active && styles.wardPillActive]}
                onPress={() => setSelectedWard(w)}
              >
                <Text style={[styles.wardPillText, active && styles.wardPillTextActive]}>{w}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Section Title */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Active Inpatients ({activeList.length})</Text>
          <TouchableOpacity onPress={() => navigation.navigate('PatientRounds')}>
            <Text style={styles.sectionLink}>View All Rounds →</Text>
          </TouchableOpacity>
        </View>

        {isLoading && !refreshing ? (
          <View style={styles.loadingWrap}>
            <ActivityIndicator size="large" color="#005953" />
            <Text style={styles.loadingText}>Fetching active admissions...</Text>
          </View>
        ) : activeList.length === 0 ? (
          <View style={styles.emptyWrap}>
            <MaterialCommunityIcons name="bed-empty" size={54} color="#CBD5E1" />
            <Text style={styles.emptyTitle}>No Inpatients Found</Text>
            <Text style={styles.emptySub}>
              {searchQuery ? 'Try adjusting your search query or ward filter' : 'No active admissions in this ward'}
            </Text>
          </View>
        ) : (
          activeList.map((item) => {
            const sev = getSeverityBadge(item.severity);
            return (
              <View key={item.id} style={styles.admissionCard}>
                {/* Header row: Patient Info + Severity */}
                <View style={styles.cardHeaderRow}>
                  <View style={styles.patientIdentity}>
                    {item.avatar_url ? (
                      <Image source={{ uri: item.avatar_url }} style={styles.patientAvatar} />
                    ) : (
                      <View style={styles.patientAvatarFallback}>
                        <Text style={styles.avatarInitial}>{item.patient_name[0]}</Text>
                      </View>
                    )}
                    <View style={styles.nameMeta}>
                      <Text style={styles.patientName}>{item.patient_name}</Text>
                      <Text style={styles.patientMeta}>
                        {item.gender}, {item.age}y • ID: {item.admission_number}
                      </Text>
                    </View>
                  </View>
                  <View style={[styles.severityBadge, { backgroundColor: sev.bg }]}>
                    <Text style={[styles.severityText, { color: sev.text }]}>{sev.label}</Text>
                  </View>
                </View>

                {/* Bed & Ward Banner */}
                <View style={styles.bedWardRow}>
                  <View style={styles.bedChip}>
                    <MaterialCommunityIcons name="bed" size={16} color="#005953" />
                    <Text style={styles.bedChipText}>{item.bed_number}</Text>
                  </View>
                  <Text style={styles.wardText}>{item.ward}</Text>
                  <View style={styles.stayChip}>
                    <Text style={styles.stayChipText}>
                      Day {item.day_of_stay} of {item.estimated_stay_days}
                    </Text>
                  </View>
                </View>

                {/* Admitting Diagnosis */}
                <View style={styles.diagnosisRow}>
                  <Text style={styles.diagLabel}>Diagnosis:</Text>
                  <Text style={styles.diagVal} numberOfLines={2}>
                    {item.admitting_diagnosis}
                  </Text>
                </View>

                {/* Vitals Summary Strip */}
                {item.vitals_summary && (
                  <View style={styles.vitalsStrip}>
                    <View style={styles.vitalTile}>
                      <Text style={styles.vitalLabel}>BP</Text>
                      <Text style={styles.vitalVal}>{item.vitals_summary.bp}</Text>
                    </View>
                    <View style={styles.vitalDivider} />
                    <View style={styles.vitalTile}>
                      <Text style={styles.vitalLabel}>Pulse</Text>
                      <Text style={styles.vitalVal}>{item.vitals_summary.hr} bpm</Text>
                    </View>
                    <View style={styles.vitalDivider} />
                    <View style={styles.vitalTile}>
                      <Text style={styles.vitalLabel}>SpO2</Text>
                      <Text style={styles.vitalVal}>{item.vitals_summary.spo2}%</Text>
                    </View>
                    <View style={styles.vitalDivider} />
                    <View style={styles.vitalTile}>
                      <Text style={styles.vitalLabel}>Temp</Text>
                      <Text style={styles.vitalVal}>{item.vitals_summary.temp}</Text>
                    </View>
                  </View>
                )}

                {/* Action Footer */}
                <View style={styles.cardFooter}>
                  <TouchableOpacity
                    style={styles.roundActionBtn}
                    onPress={() =>
                      navigation.navigate('AddRound', {
                        admissionId: item.id,
                        patientName: item.patient_name,
                        bedNumber: item.bed_number,
                        ward: item.ward,
                      })
                    }
                  >
                    <MaterialCommunityIcons name="stethoscope" size={16} color="#FFFFFF" />
                    <Text style={styles.roundActionText}>Add Round</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.detailsActionBtn}
                    onPress={() =>
                      navigation.navigate('AdmissionDetails', {
                        admissionId: item.id,
                      })
                    }
                  >
                    <Text style={styles.detailsActionText}>View Details</Text>
                    <MaterialCommunityIcons name="chevron-right" size={16} color="#005953" />
                  </TouchableOpacity>
                </View>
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
  historyBtn: {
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
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  metricCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 10,
    borderRadius: 10,
    marginHorizontal: 3,
    borderLeftWidth: 3,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 3,
    elevation: 1,
  },
  metricVal: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  metricLabel: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 2,
    fontWeight: '500',
  },
  admitBannerBtn: {
    backgroundColor: '#005953',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    shadowColor: '#005953',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  admitBannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  admitIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  admitBannerTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  admitBannerSub: {
    fontSize: 11,
    color: '#E6F7F5',
    marginTop: 2,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#0F172A',
  },
  wardFilterScroll: {
    marginBottom: 16,
  },
  wardFilterContainer: {
    flexDirection: 'row',
  },
  wardPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginRight: 8,
  },
  wardPillActive: {
    backgroundColor: '#005953',
    borderColor: '#005953',
  },
  wardPillText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
  wardPillTextActive: {
    color: '#FFFFFF',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  sectionLink: {
    fontSize: 13,
    color: '#005953',
    fontWeight: '600',
  },
  loadingWrap: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 13,
    color: '#64748B',
  },
  emptyWrap: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#475569',
    marginTop: 12,
  },
  emptySub: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 4,
    textAlign: 'center',
  },
  admissionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 5,
    elevation: 2,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  patientIdentity: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  patientAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 10,
  },
  patientAvatarFallback: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E6F7F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  avatarInitial: {
    fontSize: 18,
    fontWeight: '700',
    color: '#005953',
  },
  nameMeta: {
    flex: 1,
  },
  patientName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  patientMeta: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  severityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  severityText: {
    fontSize: 11,
    fontWeight: '700',
  },
  bedWardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 10,
  },
  bedChip: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  bedChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#005953',
    marginLeft: 4,
  },
  wardText: {
    fontSize: 12,
    color: '#475569',
    flex: 1,
  },
  stayChip: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  stayChipText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#0F172A',
  },
  diagnosisRow: {
    marginBottom: 10,
  },
  diagLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 2,
  },
  diagVal: {
    fontSize: 13,
    color: '#1E293B',
    lineHeight: 18,
  },
  vitalsStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    paddingVertical: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EDF2F7',
  },
  vitalTile: {
    alignItems: 'center',
  },
  vitalLabel: {
    fontSize: 10,
    color: '#64748B',
    fontWeight: '600',
  },
  vitalVal: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 1,
  },
  vitalDivider: {
    width: 1,
    height: 16,
    backgroundColor: '#CBD5E1',
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  roundActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#005953',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  roundActionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  detailsActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#E6F7F5',
  },
  detailsActionText: {
    color: '#005953',
    fontSize: 12,
    fontWeight: '600',
    marginRight: 4,
  },
});

export default ActivePatientScreen;
