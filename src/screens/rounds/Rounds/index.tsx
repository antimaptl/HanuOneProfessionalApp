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
import { fetchRounds } from '../../../store/rounds/roundsSlice';
import { InpatientRoundItem } from '../../../api/mock/mockData';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, 'PatientRounds'>;

const STATUS_FILTERS = ['All Rounds', 'COMPLETED', 'PENDING', 'FLAGGED'];

export const PatientRoundsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const { rounds, isLoading } = useAppSelector((state) => state.rounds);
  const admissionId = route.params?.admissionId;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All Rounds');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    dispatch(fetchRounds(admissionId ? { admission_id: admissionId } : undefined));
  }, [dispatch, admissionId]);

  const onRefresh = async () => {
    setRefreshing(true);
    await dispatch(fetchRounds(admissionId ? { admission_id: admissionId } : undefined));
    setRefreshing(false);
  };

  const filteredRounds = rounds.filter((r) => {
    if (admissionId && r.admission_id !== admissionId) return false;
    if (selectedStatus !== 'All Rounds' && r.status !== selectedStatus) return false;

    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      r.patient_name.toLowerCase().includes(q) ||
      r.ward.toLowerCase().includes(q) ||
      r.bed_number.toLowerCase().includes(q) ||
      r.observation.toLowerCase().includes(q)
    );
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return { bg: '#E6F7F5', text: '#005953', label: 'Completed' };
      case 'FLAGGED':
        return { bg: '#FEE2E2', text: '#DC2626', label: 'Flagged / Urgent' };
      default:
        return { bg: '#FEF3C7', text: '#D97706', label: 'Pending Review' };
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <MaterialCommunityIcons name="arrow-left" size={24} color="#0F172A" />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>Inpatient Bedside Rounds</Text>
          <Text style={styles.headerSubtitle}>
            {admissionId ? `Admission: ${admissionId}` : 'Daily Inpatient Rounds Board'}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.addRoundIconBtn}
          onPress={() =>
            navigation.navigate('AddRound', {
              admissionId: admissionId || 'ADM-2026-001',
              patientName: rounds[0]?.patient_name || 'Inpatient',
              bedNumber: rounds[0]?.bed_number || 'Bed 402-A',
              ward: rounds[0]?.ward || 'Deluxe Ward',
            })
          }
        >
          <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#005953']} />}
      >
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <MaterialCommunityIcons name="magnify" size={20} color="#64748B" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search rounds by patient, bed or observation..."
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

        {/* Status Filter Pills */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          {STATUS_FILTERS.map((s) => {
            const active = selectedStatus === s;
            return (
              <TouchableOpacity
                key={s}
                style={[styles.filterPill, active && styles.filterPillActive]}
                onPress={() => setSelectedStatus(s)}
              >
                <Text style={[styles.filterPillText, active && styles.filterPillTextActive]}>{s}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recorded Rounds ({filteredRounds.length})</Text>
          <Text style={styles.sectionSub}>Timestamped and clinically verified</Text>
        </View>

        {isLoading && !refreshing ? (
          <View style={styles.loadingWrap}>
            <ActivityIndicator size="large" color="#005953" />
            <Text style={styles.loadingText}>Fetching bedside rounds...</Text>
          </View>
        ) : filteredRounds.length === 0 ? (
          <View style={styles.emptyWrap}>
            <MaterialCommunityIcons name="stethoscope" size={54} color="#CBD5E1" />
            <Text style={styles.emptyTitle}>No Rounds Found</Text>
            <Text style={styles.emptySub}>Tap '+ Record Round' to log bedside clinical observations</Text>
          </View>
        ) : (
          filteredRounds.map((round, idx) => {
            const st = getStatusBadge(round.status);
            const isLast = idx === filteredRounds.length - 1;

            return (
              <View key={round.id} style={styles.timelineRow}>
                {/* Timeline Track with Dot */}
                <View style={styles.timelineTrack}>
                  <View style={[styles.timelineDot, { backgroundColor: st.text }]} />
                  {!isLast && <View style={styles.timelineConnector} />}
                </View>

                {/* Round Card Body */}
                <TouchableOpacity
                  style={styles.roundCard}
                  activeOpacity={0.9}
                  onPress={() => navigation.navigate('RoundDetails', { roundId: round.id })}
                >
                  <View style={styles.cardTop}>
                    <View style={styles.cardHeaderLeft}>
                      <Text style={styles.patientName}>{round.patient_name}</Text>
                      <View style={styles.bedWardTag}>
                        <MaterialCommunityIcons name="bed" size={13} color="#005953" />
                        <Text style={styles.bedWardText}>
                          {round.bed_number} • {round.ward}
                        </Text>
                      </View>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: st.bg }]}>
                      <Text style={[styles.statusText, { color: st.text }]}>{st.label}</Text>
                    </View>
                  </View>

                  {/* Date & Time Strip */}
                  <View style={styles.dateTimeRow}>
                    <MaterialCommunityIcons name="clock-outline" size={14} color="#64748B" />
                    <Text style={styles.dateTimeText}>
                      {new Date(round.round_date).toLocaleDateString()} at {round.round_time}
                    </Text>
                    <Text style={styles.doctorName}>• {round.attending_doctor}</Text>
                  </View>

                  {/* Bedside Observation */}
                  <Text style={styles.observationText} numberOfLines={3}>
                    {round.observation}
                  </Text>

                  {/* Vitals summary chip */}
                  {round.vitals && (
                    <View style={styles.vitalsChipRow}>
                      <View style={styles.vitalChip}>
                        <Text style={styles.vitalChipLabel}>BP:</Text>
                        <Text style={styles.vitalChipVal}>{round.vitals.bp}</Text>
                      </View>
                      <View style={styles.vitalChip}>
                        <Text style={styles.vitalChipLabel}>HR:</Text>
                        <Text style={styles.vitalChipVal}>{round.vitals.pulse} bpm</Text>
                      </View>
                      <View style={styles.vitalChip}>
                        <Text style={styles.vitalChipLabel}>SpO2:</Text>
                        <Text style={styles.vitalChipVal}>{round.vitals.spo2}%</Text>
                      </View>
                      <View style={styles.vitalChip}>
                        <Text style={styles.vitalChipLabel}>Temp:</Text>
                        <Text style={styles.vitalChipVal}>{round.vitals.temp}</Text>
                      </View>
                    </View>
                  )}

                  {/* Action Link */}
                  <View style={styles.cardFooter}>
                    <Text style={styles.readMoreLink}>View Clinical Notes & Orders</Text>
                    <MaterialCommunityIcons name="chevron-right" size={16} color="#005953" />
                  </View>
                </TouchableOpacity>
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
  addRoundIconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#005953',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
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
  filterScroll: {
    marginBottom: 16,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginRight: 8,
  },
  filterPillActive: {
    backgroundColor: '#005953',
    borderColor: '#005953',
  },
  filterPillText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
  filterPillTextActive: {
    color: '#FFFFFF',
  },
  sectionHeader: {
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  sectionSub: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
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
  timelineRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  timelineTrack: {
    width: 20,
    alignItems: 'center',
    marginRight: 10,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: 16,
  },
  timelineConnector: {
    width: 2,
    flex: 1,
    backgroundColor: '#E2E8F0',
    marginTop: 4,
  },
  roundCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  cardHeaderLeft: {
    flex: 1,
  },
  patientName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  bedWardTag: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  bedWardText: {
    fontSize: 12,
    color: '#005953',
    fontWeight: '600',
    marginLeft: 4,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  dateTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  dateTimeText: {
    fontSize: 11,
    color: '#64748B',
    marginLeft: 4,
  },
  doctorName: {
    fontSize: 11,
    color: '#64748B',
    marginLeft: 4,
  },
  observationText: {
    fontSize: 13,
    color: '#334155',
    lineHeight: 18,
    marginBottom: 10,
  },
  vitalsChipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: '#F8FAFC',
    padding: 8,
    borderRadius: 6,
    marginBottom: 10,
  },
  vitalChip: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  vitalChipLabel: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '600',
    marginRight: 3,
  },
  vitalChipVal: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0F172A',
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  readMoreLink: {
    fontSize: 12,
    fontWeight: '600',
    color: '#005953',
  },
});

export default PatientRoundsScreen;
