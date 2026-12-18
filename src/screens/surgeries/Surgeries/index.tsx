import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { fetchSurgeries } from '../../../store/surgeries/surgeriesSlice';
import { SurgeryRecordItem } from '../../../api/mock/mockData';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, 'Surgeries'>;

const STATUS_FILTERS = ['ALL', 'COMPLETED', 'SCHEDULED', 'IN_PROGRESS'];

export const SurgeriesScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const { surgeries, isLoading } = useAppSelector((state) => state.surgeries);
  const patientId = route.params?.patientId;
  const admissionId = route.params?.admissionId;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    dispatch(fetchSurgeries(patientId ? { patient_id: patientId } : undefined));
  }, [dispatch, patientId]);

  const onRefresh = async () => {
    setRefreshing(true);
    await dispatch(fetchSurgeries(patientId ? { patient_id: patientId } : undefined));
    setRefreshing(false);
  };

  const filteredSurgeries = surgeries.filter((s) => {
    if (patientId && s.patient_id !== patientId) return false;
    if (admissionId && s.admission_id !== admissionId) return false;
    if (selectedStatus !== 'ALL' && s.status !== selectedStatus) return false;

    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      s.surgery_name.toLowerCase().includes(q) ||
      s.patient_name.toLowerCase().includes(q) ||
      s.ot_room.toLowerCase().includes(q) ||
      s.post_op_diagnosis.toLowerCase().includes(q)
    );
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return { bg: '#F0FDF4', text: '#15803D' };
      case 'IN_PROGRESS':
        return { bg: '#FEF3C7', text: '#D97706' };
      case 'SCHEDULED':
        return { bg: '#EFF6FF', text: '#2563EB' };
      default:
        return { bg: '#F1F5F9', text: '#64748B' };
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons name="arrow-left" size={24} color="#0F172A" />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Surgical Operations & OT</Text>
          <Text style={styles.headerSubtitle}>
            {patientId ? `Patient Cases: ${patientId}` : 'Operating Theater Registry'}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.headerAddBtn}
          onPress={() => navigation.navigate('AddSurgery', { patientId, admissionId })}
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons name="plus" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Metrics Banner */}
      <View style={styles.metricsContainer}>
        <View style={styles.metricCard}>
          <Text style={styles.metricVal}>{surgeries.length}</Text>
          <Text style={styles.metricLbl}>Total Cases</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={[styles.metricVal, { color: '#15803D' }]}>
            {surgeries.filter((s) => s.status === 'COMPLETED').length}
          </Text>
          <Text style={styles.metricLbl}>Completed</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={[styles.metricVal, { color: '#D97706' }]}>
            {surgeries.filter((s) => s.status === 'IN_PROGRESS').length}
          </Text>
          <Text style={styles.metricLbl}>In OT</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={[styles.metricVal, { color: '#005953' }]}>98%</Text>
          <Text style={styles.metricLbl}>Success Rate</Text>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <MaterialCommunityIcons name="magnify" size={20} color="#64748B" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search procedure, patient, OT room, or diagnosis..."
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
      </View>

      {/* Status Filter Chips */}
      <View style={styles.filtersWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
          {STATUS_FILTERS.map((st) => {
            const isSelected = selectedStatus === st;
            return (
              <TouchableOpacity
                key={st}
                style={[styles.filterChip, isSelected && styles.filterChipActive]}
                onPress={() => setSelectedStatus(st)}
                activeOpacity={0.8}
              >
                <Text style={[styles.filterChipText, isSelected && styles.filterChipTextActive]}>
                  {st.replace('_', ' ')}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Content Area */}
      {isLoading && surgeries.length === 0 ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#005953" />
          <Text style={styles.loadingText}>Loading surgical operations...</Text>
        </View>
      ) : (
        <ScrollView
          style={styles.listContainer}
          contentContainerStyle={styles.listContent}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#005953']} />}
        >
          {filteredSurgeries.length === 0 ? (
            <View style={styles.emptyContainer}>
              <MaterialCommunityIcons name="knife" size={54} color="#CBD5E1" />
              <Text style={styles.emptyTitle}>No Surgical Records Found</Text>
              <Text style={styles.emptySubtitle}>
                {searchQuery || selectedStatus !== 'ALL'
                  ? 'No surgery records match your current filter.'
                  : 'No surgeries recorded yet in this department.'}
              </Text>
              <TouchableOpacity
                style={styles.emptyActionBtn}
                onPress={() => navigation.navigate('AddSurgery', { patientId, admissionId })}
              >
                <MaterialCommunityIcons name="plus" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
                <Text style={styles.emptyActionBtnText}>Record Surgical Case</Text>
              </TouchableOpacity>
            </View>
          ) : (
            filteredSurgeries.map((surg) => {
              const statusBadge = getStatusColor(surg.status);
              return (
                <TouchableOpacity
                  key={surg.id}
                  style={styles.surgeryCard}
                  onPress={() => navigation.navigate('SurgeryDetails', { surgeryId: surg.id })}
                  activeOpacity={0.7}
                >
                  <View style={styles.cardHeader}>
                    <View style={styles.headerInfo}>
                      <Text style={styles.surgeryName} numberOfLines={1}>
                        {surg.surgery_name}
                      </Text>
                      <View style={styles.patientLine}>
                        <MaterialCommunityIcons name="account-outline" size={14} color="#64748B" />
                        <Text style={styles.patientName}>{surg.patient_name}</Text>
                        <Text style={styles.metaDot}>•</Text>
                        <Text style={styles.otRoom}>{surg.ot_room}</Text>
                      </View>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: statusBadge.bg }]}>
                      <Text style={[styles.statusBadgeText, { color: statusBadge.text }]}>
                        {surg.status.replace('_', ' ')}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.cardDivider} />

                  <View style={styles.teamSection}>
                    <View style={styles.teamItem}>
                      <Text style={styles.teamRole}>Surgeon:</Text>
                      <Text style={styles.teamName}>{surg.lead_surgeon}</Text>
                    </View>
                    <View style={styles.teamItem}>
                      <Text style={styles.teamRole}>Anesthesia:</Text>
                      <Text style={styles.teamName}>
                        {surg.anesthesiologist} ({surg.anesthesia_type})
                      </Text>
                    </View>
                  </View>

                  <View style={styles.diagnosisSection}>
                    <Text style={styles.diagLabel}>Post-Op Diagnosis:</Text>
                    <Text style={styles.diagText} numberOfLines={2}>
                      {surg.post_op_diagnosis}
                    </Text>
                  </View>

                  <View style={styles.cardFooter}>
                    <View style={styles.footerInfo}>
                      <MaterialCommunityIcons name="clock-outline" size={14} color="#64748B" />
                      <Text style={styles.footerTime}>
                        {surg.surgery_date} • {surg.start_time} - {surg.end_time}
                      </Text>
                    </View>
                    <View style={styles.footerPills}>
                      <View style={styles.destinationPill}>
                        <Text style={styles.destinationText}>{surg.post_op_destination}</Text>
                      </View>
                      {surg.implants_used.length > 0 && (
                        <View style={styles.implantPill}>
                          <MaterialCommunityIcons name="nut" size={12} color="#005953" />
                          <Text style={styles.implantText}>{surg.implants_used.length} Implant</Text>
                        </View>
                      )}
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })
          )}
        </ScrollView>
      )}

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.floatingBtn}
        onPress={() => navigation.navigate('AddSurgery', { patientId, admissionId })}
        activeOpacity={0.85}
      >
        <MaterialCommunityIcons name="knife" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
        <Text style={styles.floatingBtnText}>Record Surgical Case</Text>
      </TouchableOpacity>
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
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerTitleContainer: {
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
  headerAddBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#005953',
    justifyContent: 'center',
    alignItems: 'center',
  },
  metricsContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingBottom: 14,
    gap: 8,
  },
  metricCard: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  metricVal: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
  },
  metricLbl: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  searchSection: {
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: '#FFFFFF',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 42,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 13,
    color: '#0F172A',
    paddingVertical: 0,
  },
  filtersWrapper: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  filterScroll: {
    paddingHorizontal: 16,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  filterChipActive: {
    backgroundColor: '#005953',
    borderColor: '#005953',
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },
  listContainer: {
    flex: 1,
  },
  listContent: {
    padding: 16,
    paddingBottom: 90,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#64748B',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginTop: 12,
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 6,
    paddingHorizontal: 32,
  },
  emptyActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#005953',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 18,
  },
  emptyActionBtnText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 13,
  },
  surgeryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  headerInfo: {
    flex: 1,
    marginRight: 10,
  },
  surgeryName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  patientLine: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  patientName: {
    fontSize: 12,
    color: '#334155',
    fontWeight: '600',
    marginLeft: 4,
  },
  metaDot: {
    marginHorizontal: 6,
    color: '#94A3B8',
  },
  otRoom: {
    fontSize: 12,
    color: '#005953',
    fontWeight: '600',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 10,
  },
  teamSection: {
    gap: 4,
    marginBottom: 8,
  },
  teamItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  teamRole: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
    width: 80,
  },
  teamName: {
    fontSize: 12,
    color: '#1E293B',
    fontWeight: '500',
    flex: 1,
  },
  diagnosisSection: {
    backgroundColor: '#F8FAFC',
    padding: 8,
    borderRadius: 6,
    marginBottom: 10,
  },
  diagLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#475569',
    marginBottom: 2,
  },
  diagText: {
    fontSize: 12,
    color: '#334155',
    lineHeight: 16,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F8FAFC',
  },
  footerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerTime: {
    fontSize: 11,
    color: '#64748B',
    marginLeft: 5,
  },
  footerPills: {
    flexDirection: 'row',
    gap: 6,
  },
  destinationPill: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  destinationText: {
    fontSize: 11,
    color: '#475569',
    fontWeight: '600',
  },
  implantPill: {
    backgroundColor: '#E6F7F5',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 4,
    gap: 3,
  },
  implantText: {
    fontSize: 11,
    color: '#005953',
    fontWeight: '600',
  },
  floatingBtn: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#005953',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  floatingBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
});

export default SurgeriesScreen;
