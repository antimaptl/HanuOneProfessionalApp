import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  fetchMyParticipations,
  updateMyParticipation,
} from '../../../store/marketplace/marketplaceSlice';
import { ServiceParticipation } from '../../../api/mock/mockData';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const MyParticipationsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();

  const { participations, isLoading } = useAppSelector((state) => state.marketplace);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [customFee, setCustomFee] = useState<string>('');

  useEffect(() => {
    dispatch(fetchMyParticipations());
  }, [dispatch]);

  const handleToggleAvailability = (item: ServiceParticipation, val: boolean) => {
    dispatch(
      updateMyParticipation({
        id: item.id,
        updates: { is_available: val },
      })
    );
  };

  const handleToggleAutoAccept = (item: ServiceParticipation, val: boolean) => {
    dispatch(
      updateMyParticipation({
        id: item.id,
        updates: { auto_accept: val },
      })
    );
  };

  const handleSaveFee = (item: ServiceParticipation) => {
    const feeNum = parseInt(customFee, 10);
    if (isNaN(feeNum) || feeNum <= 0) {
      Alert.alert('Invalid Fee', 'Please enter a valid numeric fee in INR');
      return;
    }
    dispatch(
      updateMyParticipation({
        id: item.id,
        updates: { custom_fee_inr: feeNum },
      })
    );
    setEditingId(null);
  };

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#0F172A" />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>My Service Participations</Text>
          <Text style={styles.headerSubtitle}>Availability & Custom Pricing (M03 & M04)</Text>
        </View>
        <TouchableOpacity
          style={styles.browseBtn}
          onPress={() => navigation.navigate('MarketplaceCatalog' as any)}
        >
          <MaterialCommunityIcons name="plus" size={16} color="#005953" />
          <Text style={styles.browseBtnText}>Catalog</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Marketplace Summary Cards */}
        <View style={styles.statsRow}>
          <View style={styles.statTile}>
            <Text style={styles.statVal}>{participations.length}</Text>
            <Text style={styles.statLabel}>Active Services</Text>
          </View>
          <View style={styles.statTile}>
            <Text style={styles.statVal}>
              {participations.reduce((sum, p) => sum + p.completed_assignments, 0)}
            </Text>
            <Text style={styles.statLabel}>Cases Completed</Text>
          </View>
          <View style={styles.statTile}>
            <Text style={styles.statVal}>
              ₹{participations.reduce((sum, p) => sum + p.total_earned_inr, 0).toLocaleString('en-IN')}
            </Text>
            <Text style={styles.statLabel}>Total Earned</Text>
          </View>
        </View>

        <Text style={styles.sectionHeading}>Enrolled Marketplace Programs</Text>

        {isLoading ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#005953" />
            <Text style={styles.loadingText}>Loading participation settings...</Text>
          </View>
        ) : participations.length === 0 ? (
          <View style={styles.emptyBox}>
            <MaterialCommunityIcons name="briefcase-outline" size={40} color="#94A3B8" />
            <Text style={styles.emptyTitle}>No Enrolled Marketplace Services</Text>
            <Text style={styles.emptySub}>Browse the marketplace catalog to enroll in priority services.</Text>
          </View>
        ) : (
          participations.map((item) => (
            <View key={item.id} style={styles.participationCard}>
              <View style={styles.cardTop}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.serviceTitle}>{item.service_title}</Text>
                  <Text style={styles.enrolledMeta}>Enrolled on {item.enrolled_date}</Text>
                </View>
                <View style={styles.ratingBadge}>
                  <MaterialCommunityIcons name="star" size={14} color="#D97706" />
                  <Text style={styles.ratingText}>{item.rating}</Text>
                </View>
              </View>

              {/* Online / Active Receiving Toggle */}
              <View style={styles.toggleRow}>
                <View>
                  <Text style={styles.toggleTitle}>Accepting Incoming Requests</Text>
                  <Text style={styles.toggleSub}>
                    {item.is_available ? 'You appear available for on-demand alerts' : 'Paused / Offline'}
                  </Text>
                </View>
                <Switch
                  value={item.is_available}
                  onValueChange={(val) => handleToggleAvailability(item, val)}
                  trackColor={{ false: '#CBD5E1', true: '#005953' }}
                  thumbColor="#FFFFFF"
                />
              </View>

              {/* Custom Fee Configuration */}
              <View style={styles.configSection}>
                <Text style={styles.configLabel}>Your Consultation Fee (INR)</Text>
                {editingId === item.id ? (
                  <View style={styles.editFeeRow}>
                    <TextInput
                      style={styles.feeInput}
                      value={customFee}
                      onChangeText={setCustomFee}
                      keyboardType="number-pad"
                      autoFocus
                    />
                    <TouchableOpacity
                      style={styles.saveFeeBtn}
                      onPress={() => handleSaveFee(item)}
                    >
                      <Text style={styles.saveFeeText}>Save</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.cancelFeeBtn}
                      onPress={() => setEditingId(null)}
                    >
                      <Text style={styles.cancelFeeText}>Cancel</Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View style={styles.feeDisplayRow}>
                    <Text style={styles.feeDisplayVal}>₹{item.custom_fee_inr}</Text>
                    <TouchableOpacity
                      onPress={() => {
                        setEditingId(item.id);
                        setCustomFee(String(item.custom_fee_inr));
                      }}
                    >
                      <Text style={styles.editLink}>Edit Fee</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>

              {/* Active Slots & Schedule */}
              <View style={styles.metaRow}>
                <MaterialCommunityIcons name="calendar-clock" size={16} color="#64748B" />
                <Text style={styles.metaText}>{item.available_slots}</Text>
              </View>

              {/* Auto-Accept Toggle */}
              <View style={styles.autoAcceptRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.autoAcceptTitle}>Instant Auto-Accept</Text>
                  <Text style={styles.autoAcceptSub}>Auto-confirm matching requests without manual prompt</Text>
                </View>
                <Switch
                  value={item.auto_accept}
                  onValueChange={(val) => handleToggleAutoAccept(item, val)}
                  trackColor={{ false: '#CBD5E1', true: '#00A884' }}
                  thumbColor="#FFFFFF"
                />
              </View>

              {/* Mini Stats Footer */}
              <View style={styles.cardFooter}>
                <Text style={styles.footerStat}>
                  {item.completed_assignments} cases completed
                </Text>
                <Text style={styles.footerEarnings}>
                  ₹{item.total_earned_inr.toLocaleString('en-IN')} earned
                </Text>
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
  browseBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F7F5',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  browseBtnText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#005953',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  statTile: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
  },
  statVal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#005953',
  },
  statLabel: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 2,
  },
  sectionHeading: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 12,
  },
  loadingBox: {
    padding: 30,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    color: '#64748B',
    fontSize: 12,
  },
  emptyBox: {
    padding: 40,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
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
  },
  participationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 14,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  serviceTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  enrolledMeta: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  ratingText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#B45309',
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#F1F5F9',
    marginBottom: 12,
  },
  toggleTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
  },
  toggleSub: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  configSection: {
    marginBottom: 10,
  },
  configLabel: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 4,
  },
  feeDisplayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  feeDisplayVal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#005953',
  },
  editLink: {
    fontSize: 12,
    color: '#2563EB',
    fontWeight: '600',
  },
  editFeeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  feeInput: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    width: 80,
    fontSize: 13,
  },
  saveFeeBtn: {
    backgroundColor: '#005953',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  saveFeeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  cancelFeeBtn: {
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  cancelFeeText: {
    color: '#64748B',
    fontSize: 11,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },
  metaText: {
    fontSize: 11,
    color: '#475569',
  },
  autoAcceptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
  autoAcceptTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  autoAcceptSub: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 2,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  footerStat: {
    fontSize: 11,
    color: '#64748B',
  },
  footerEarnings: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#005953',
  },
});

export default MyParticipationsScreen;
