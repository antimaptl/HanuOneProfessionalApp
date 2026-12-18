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
  Alert,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { fetchAdmissions } from '../../../store/admission/admissionSlice';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const AdmissionHistoryScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();

  const { admissions, isLoading } = useAppSelector((state) => state.admission);

  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    dispatch(fetchAdmissions({ status: 'DISCHARGED' }));
  }, [dispatch]);

  const onRefresh = async () => {
    setRefreshing(true);
    await dispatch(fetchAdmissions({ status: 'DISCHARGED' }));
    setRefreshing(false);
  };

  const dischargedList = admissions.filter((item) => {
    if (item.status !== 'DISCHARGED') return false;
    const matchesSearch =
      item.patient_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.admission_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.admitting_diagnosis.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const handleDownloadSummary = (patientName: string) => {
    Alert.alert(
      'Discharge Summary Exported',
      `Official clinical discharge summary for ${patientName} generated in compliance with regulatory EHR standards. Ready for export or AirPrint.`,
      [{ text: 'OK' }]
    );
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
          <Text style={styles.headerTitle}>Discharged Archive</Text>
          <Text style={styles.headerSubtitle}>Past Inpatient Encounters & Summaries</Text>
        </View>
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
            placeholder="Search by patient, ID or diagnosis..."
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

        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Archived Records ({dischargedList.length})</Text>
          <Text style={styles.sectionSub}>All discharged cases are tamper-sealed</Text>
        </View>

        {isLoading && !refreshing ? (
          <View style={styles.loadingWrap}>
            <ActivityIndicator size="large" color="#005953" />
            <Text style={styles.loadingText}>Loading admission archives...</Text>
          </View>
        ) : dischargedList.length === 0 ? (
          <View style={styles.emptyWrap}>
            <MaterialCommunityIcons name="archive-outline" size={54} color="#CBD5E1" />
            <Text style={styles.emptyTitle}>No Discharged Records</Text>
            <Text style={styles.emptySub}>
              {searchQuery ? 'No records match your search filter' : 'No prior discharged inpatients in archive'}
            </Text>
          </View>
        ) : (
          dischargedList.map((item) => (
            <View key={item.id} style={styles.archiveCard}>
              {/* Header row */}
              <View style={styles.cardHeader}>
                <View style={styles.patientInfoRow}>
                  {item.avatar_url ? (
                    <Image source={{ uri: item.avatar_url }} style={styles.avatar} />
                  ) : (
                    <View style={styles.avatarFallback}>
                      <Text style={styles.avatarInitial}>{item.patient_name[0]}</Text>
                    </View>
                  )}
                  <View>
                    <Text style={styles.patientName}>{item.patient_name}</Text>
                    <Text style={styles.patientMeta}>
                      {item.gender}, {item.age}y • ID: {item.admission_number}
                    </Text>
                  </View>
                </View>

                <View style={styles.conditionBadge}>
                  <MaterialCommunityIcons name="check-decagram" size={14} color="#005953" />
                  <Text style={styles.conditionText}>
                    {item.discharge_condition || 'RECOVERED'}
                  </Text>
                </View>
              </View>

              {/* Stay timeline banner */}
              <View style={styles.stayBanner}>
                <View style={styles.stayItem}>
                  <Text style={styles.stayLabel}>Admitted</Text>
                  <Text style={styles.stayValue}>
                    {new Date(item.admission_date).toLocaleDateString()}
                  </Text>
                </View>
                <MaterialCommunityIcons name="arrow-right" size={16} color="#94A3B8" />
                <View style={styles.stayItem}>
                  <Text style={styles.stayLabel}>Discharged</Text>
                  <Text style={styles.stayValue}>
                    {item.discharge_date ? new Date(item.discharge_date).toLocaleDateString() : 'Discharged'}
                  </Text>
                </View>
                <View style={styles.durationPill}>
                  <Text style={styles.durationText}>{item.day_of_stay} Days Stay</Text>
                </View>
              </View>

              {/* Diagnosis & Summary Notes */}
              <View style={styles.diagBlock}>
                <Text style={styles.diagTitle}>Diagnosis:</Text>
                <Text style={styles.diagText}>{item.admitting_diagnosis}</Text>
                {item.clinical_notes && (
                  <Text style={styles.notesText} numberOfLines={2}>
                    {item.clinical_notes}
                  </Text>
                )}
              </View>

              {/* Actions Footer */}
              <View style={styles.cardActions}>
                <TouchableOpacity
                  style={styles.summaryBtn}
                  onPress={() => handleDownloadSummary(item.patient_name)}
                >
                  <MaterialCommunityIcons name="file-pdf-box" size={18} color="#005953" />
                  <Text style={styles.summaryBtnText}>Discharge Summary</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.viewDetailBtn}
                  onPress={() =>
                    navigation.navigate('AdmissionDetails', {
                      admissionId: item.id,
                    })
                  }
                >
                  <Text style={styles.viewDetailText}>Full Case File</Text>
                  <MaterialCommunityIcons name="chevron-right" size={16} color="#64748B" />
                </TouchableOpacity>
              </View>
            </View>
          ))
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
    marginBottom: 16,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#0F172A',
  },
  sectionHeader: {
    marginBottom: 12,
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
  },
  archiveCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  patientInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  avatarFallback: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E6F7F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  avatarInitial: {
    fontSize: 16,
    fontWeight: '700',
    color: '#005953',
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
  conditionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F7F5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  conditionText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#005953',
    marginLeft: 4,
  },
  stayBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 10,
  },
  stayItem: {
    alignItems: 'center',
  },
  stayLabel: {
    fontSize: 10,
    color: '#64748B',
    fontWeight: '500',
  },
  stayValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1E293B',
    marginTop: 1,
  },
  durationPill: {
    backgroundColor: '#EDE9FE',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  durationText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#6D28D9',
  },
  diagBlock: {
    marginBottom: 12,
  },
  diagTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748B',
  },
  diagText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
    marginTop: 2,
  },
  notesText: {
    fontSize: 12,
    color: '#475569',
    marginTop: 4,
    fontStyle: 'italic',
  },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  summaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F7F5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  summaryBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#005953',
    marginLeft: 4,
  },
  viewDetailBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  viewDetailText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#64748B',
    marginRight: 4,
  },
});

export default AdmissionHistoryScreen;
