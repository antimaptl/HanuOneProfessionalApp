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
import { fetchProcedures } from '../../../store/procedures/proceduresSlice';
import { ClinicalProcedureItem } from '../../../api/mock/mockData';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, 'Procedures'>;

const CATEGORY_FILTERS = ['ALL', 'THERAPEUTIC', 'MINOR_OT', 'DIAGNOSTIC', 'EMERGENCY'];

export const ProceduresScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const { procedures, isLoading } = useAppSelector((state) => state.procedures);
  const patientId = route.params?.patientId;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    dispatch(fetchProcedures(patientId ? { patient_id: patientId } : undefined));
  }, [dispatch, patientId]);

  const onRefresh = async () => {
    setRefreshing(true);
    await dispatch(fetchProcedures(patientId ? { patient_id: patientId } : undefined));
    setRefreshing(false);
  };

  const filteredProcedures = procedures.filter((p) => {
    if (patientId && p.patient_id !== patientId) return false;
    if (selectedCategory !== 'ALL' && p.category !== selectedCategory) return false;

    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.procedure_name.toLowerCase().includes(q) ||
      p.patient_name.toLowerCase().includes(q) ||
      p.indication.toLowerCase().includes(q) ||
      p.findings.toLowerCase().includes(q)
    );
  });

  const getCategoryBadgeColor = (category: string) => {
    switch (category) {
      case 'THERAPEUTIC':
        return { bg: '#E6F7F5', text: '#005953' };
      case 'MINOR_OT':
        return { bg: '#FEF3C7', text: '#D97706' };
      case 'DIAGNOSTIC':
        return { bg: '#EFF6FF', text: '#2563EB' };
      case 'EMERGENCY':
        return { bg: '#FEE2E2', text: '#DC2626' };
      default:
        return { bg: '#F1F5F9', text: '#475569' };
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
          <Text style={styles.headerTitle}>Procedures & Minor OT</Text>
          <Text style={styles.headerSubtitle}>
            {patientId ? `Patient: ${route.params?.patientName || patientId}` : 'Clinical Interventions Registry'}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.headerAddBtn}
          onPress={() => navigation.navigate('AddProcedure', { patientId, patientName: route.params?.patientName })}
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons name="plus" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Summary Metrics Banner */}
      <View style={styles.metricsContainer}>
        <View style={styles.metricCard}>
          <Text style={styles.metricVal}>{procedures.length}</Text>
          <Text style={styles.metricLbl}>Total Logged</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={[styles.metricVal, { color: '#005953' }]}>
            {procedures.filter((p) => p.category === 'THERAPEUTIC').length}
          </Text>
          <Text style={styles.metricLbl}>Therapeutic</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={[styles.metricVal, { color: '#D97706' }]}>
            {procedures.filter((p) => p.category === 'MINOR_OT').length}
          </Text>
          <Text style={styles.metricLbl}>Minor OT</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={[styles.metricVal, { color: '#2563EB' }]}>
            {procedures.filter((p) => p.category === 'DIAGNOSTIC').length}
          </Text>
          <Text style={styles.metricLbl}>Diagnostic</Text>
        </View>
      </View>

      {/* Search Input */}
      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <MaterialCommunityIcons name="magnify" size={20} color="#64748B" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search procedure, indication, or patient..."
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

      {/* Category Filter Chips */}
      <View style={styles.filtersWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
          {CATEGORY_FILTERS.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.filterChip, isSelected && styles.filterChipActive]}
                onPress={() => setSelectedCategory(cat)}
                activeOpacity={0.8}
              >
                <Text style={[styles.filterChipText, isSelected && styles.filterChipTextActive]}>
                  {cat.replace('_', ' ')}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Main Content Area */}
      {isLoading && procedures.length === 0 ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#005953" />
          <Text style={styles.loadingText}>Loading procedures registry...</Text>
        </View>
      ) : (
        <ScrollView
          style={styles.listContainer}
          contentContainerStyle={styles.listContent}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#005953']} />}
        >
          {filteredProcedures.length === 0 ? (
            <View style={styles.emptyContainer}>
              <MaterialCommunityIcons name="needle" size={54} color="#CBD5E1" />
              <Text style={styles.emptyTitle}>No Procedures Found</Text>
              <Text style={styles.emptySubtitle}>
                {searchQuery || selectedCategory !== 'ALL'
                  ? 'No records match the current filter selection.'
                  : 'No surgical or clinical procedures recorded yet.'}
              </Text>
              <TouchableOpacity
                style={styles.emptyActionBtn}
                onPress={() => navigation.navigate('AddProcedure', { patientId, patientName: route.params?.patientName })}
              >
                <MaterialCommunityIcons name="plus" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
                <Text style={styles.emptyActionBtnText}>Record First Procedure</Text>
              </TouchableOpacity>
            </View>
          ) : (
            filteredProcedures.map((proc) => {
              const badge = getCategoryBadgeColor(proc.category);
              return (
                <TouchableOpacity
                  key={proc.id}
                  style={styles.procedureCard}
                  onPress={() => navigation.navigate('ProcedureDetails', { procedureId: proc.id })}
                  activeOpacity={0.7}
                >
                  <View style={styles.cardHeader}>
                    <View style={styles.procedureInfo}>
                      <Text style={styles.procedureName} numberOfLines={1}>
                        {proc.procedure_name}
                      </Text>
                      <View style={styles.metaRow}>
                        <MaterialCommunityIcons name="account-outline" size={15} color="#64748B" />
                        <Text style={styles.metaPatient}>{proc.patient_name}</Text>
                        <Text style={styles.metaDot}>•</Text>
                        <Text style={styles.metaPatientId}>{proc.patient_id}</Text>
                      </View>
                    </View>
                    <View style={[styles.categoryBadge, { backgroundColor: badge.bg }]}>
                      <Text style={[styles.categoryBadgeText, { color: badge.text }]}>
                        {proc.category.replace('_', ' ')}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.cardDivider} />

                  <View style={styles.cardBody}>
                    <Text style={styles.indicationLabel}>Clinical Indication:</Text>
                    <Text style={styles.indicationText} numberOfLines={2}>
                      {proc.indication}
                    </Text>
                  </View>

                  <View style={styles.cardFooter}>
                    <View style={styles.footerDetails}>
                      <View style={styles.detailItem}>
                        <MaterialCommunityIcons name="calendar-clock" size={14} color="#64748B" />
                        <Text style={styles.detailText}>
                          {proc.date} • {proc.time}
                        </Text>
                      </View>
                      <View style={styles.detailItem}>
                        <MaterialCommunityIcons name="needle" size={14} color="#64748B" />
                        <Text style={styles.detailText}>Anesthesia: {proc.anesthesia_type}</Text>
                      </View>
                    </View>
                    <View style={styles.feeBadge}>
                      <Text style={styles.feeText}>₹{proc.fee.toLocaleString('en-IN')}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })
          )}
        </ScrollView>
      )}

      {/* Floating CTA */}
      <TouchableOpacity
        style={styles.floatingBtn}
        onPress={() => navigation.navigate('AddProcedure', { patientId, patientName: route.params?.patientName })}
        activeOpacity={0.85}
      >
        <MaterialCommunityIcons name="needle" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
        <Text style={styles.floatingBtnText}>Record Procedure</Text>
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
  procedureCard: {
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
  procedureInfo: {
    flex: 1,
    marginRight: 10,
  },
  procedureName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  metaPatient: {
    fontSize: 12,
    color: '#475569',
    fontWeight: '600',
    marginLeft: 4,
  },
  metaDot: {
    marginHorizontal: 6,
    color: '#94A3B8',
  },
  metaPatientId: {
    fontSize: 12,
    color: '#64748B',
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  categoryBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 10,
  },
  cardBody: {
    marginBottom: 10,
  },
  indicationLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 2,
  },
  indicationText: {
    fontSize: 13,
    color: '#334155',
    lineHeight: 18,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F8FAFC',
  },
  footerDetails: {
    flex: 1,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  detailText: {
    fontSize: 11,
    color: '#64748B',
    marginLeft: 5,
  },
  feeBadge: {
    backgroundColor: '#F0FDF4',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#DCFCE7',
  },
  feeText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#16A34A',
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

export default ProceduresScreen;
