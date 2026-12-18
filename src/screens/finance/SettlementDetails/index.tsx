import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Share,
  Alert,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { fetchSettlementById, fetchSettlements } from '../../../store/finance/financeSlice';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, any>;

export const SettlementDetailsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const { selectedSettlement, settlements, isLoading } = useAppSelector((state) => state.finance);
  const settlementId = route.params?.settlementId || 'SET-2026-101';

  useEffect(() => {
    if (settlementId) {
      dispatch(fetchSettlementById(settlementId));
    } else {
      dispatch(fetchSettlements(undefined));
    }
  }, [dispatch, settlementId]);

  const settlement = selectedSettlement || settlements[0];

  const handleShare = async () => {
    if (!settlement) return;
    try {
      await Share.share({
        title: `Payout Voucher: ${settlement.settlement_number}`,
        message: `HanuONE Settlement Statement\n\nSettlement Ref: ${settlement.settlement_number}\nPeriod: ${settlement.payout_period}\nGross: ₹${settlement.gross_amount}\nTDS: -₹${settlement.tds_deductions}\nPlatform Fee: -₹${settlement.platform_deductions}\nNet Credited: ₹${settlement.net_payout}\nBank: ${settlement.bank_name} (${settlement.bank_account_masked})\nUTR: ${settlement.utr_number || 'Under Processing'}\nStatus: ${settlement.status}`,
      });
    } catch (err) {
      // Ignored
    }
  };

  const copyUTR = () => {
    if (settlement?.utr_number) {
      Alert.alert('UTR Number Copied', `Reference: ${settlement.utr_number}`);
    }
  };

  if (isLoading || !settlement) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#005953" />
        <Text style={styles.loadingText}>Loading settlement payout voucher...</Text>
      </View>
    );
  }

  const isPaid = settlement.status === 'PAID';

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#0F172A" />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Settlement Details</Text>
          <Text style={styles.headerSubtitle}>{settlement.settlement_number}</Text>
        </View>
        <TouchableOpacity onPress={handleShare} style={styles.shareBtn}>
          <MaterialCommunityIcons name="tray-arrow-down" size={20} color="#005953" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Payout Hero Card */}
        <View style={styles.heroCard}>
          <View style={styles.heroHeader}>
            <View>
              <Text style={styles.heroLabel}>Net Bank Payout</Text>
              <Text style={styles.heroAmount}>₹{settlement.net_payout.toLocaleString('en-IN')}</Text>
            </View>
            <View style={[styles.statusBadge, isPaid ? styles.badgePaid : styles.badgeProcessing]}>
              <MaterialCommunityIcons
                name={isPaid ? 'check-circle' : 'clock-outline'}
                size={14}
                color={isPaid ? '#15803D' : '#D97706'}
                style={{ marginRight: 4 }}
              />
              <Text style={[styles.statusText, isPaid ? styles.textPaid : styles.textProcessing]}>
                {settlement.status}
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.heroMetaRow}>
            <View style={styles.heroMetaItem}>
              <Text style={styles.heroMetaLabel}>Payout Cycle</Text>
              <Text style={styles.heroMetaVal}>{settlement.payout_period}</Text>
            </View>
            <View style={styles.heroMetaItem}>
              <Text style={styles.heroMetaLabel}>Encounters</Text>
              <Text style={styles.heroMetaVal}>{settlement.transactions_count} Items</Text>
            </View>
          </View>
        </View>

        {/* Bank Account & UTR Card */}
        <View style={styles.card}>
          <Text style={styles.sectionHeading}>Beneficiary Bank Account</Text>
          <View style={styles.bankRow}>
            <View style={styles.bankIconBox}>
              <MaterialCommunityIcons name="bank" size={22} color="#005953" />
            </View>
            <View style={styles.bankInfo}>
              <Text style={styles.bankName}>{settlement.bank_name}</Text>
              <Text style={styles.bankAccount}>{settlement.bank_account_masked}</Text>
            </View>
            <View style={styles.verifiedTag}>
              <MaterialCommunityIcons name="shield-check" size={14} color="#15803D" />
              <Text style={styles.verifiedTagText}>Verified</Text>
            </View>
          </View>

          {settlement.utr_number && (
            <View style={styles.utrBox}>
              <View>
                <Text style={styles.utrLabel}>Bank Transfer Reference (UTR)</Text>
                <Text style={styles.utrValue}>{settlement.utr_number}</Text>
              </View>
              <TouchableOpacity onPress={copyUTR} style={styles.copyBtn}>
                <MaterialCommunityIcons name="content-copy" size={16} color="#005953" />
                <Text style={styles.copyBtnText}>Copy</Text>
              </TouchableOpacity>
            </View>
          )}

          {settlement.transferred_at && (
            <View style={styles.transferredRow}>
              <MaterialCommunityIcons name="calendar-check" size={14} color="#64748B" />
              <Text style={styles.transferredText}>
                Transferred on {settlement.transferred_at.replace('T', ' ').slice(0, 16)}
              </Text>
            </View>
          )}
        </View>

        {/* Financial Breakdown Card */}
        <View style={styles.card}>
          <Text style={styles.sectionHeading}>Payout Calculation Breakdown</Text>

          <View style={styles.calcRow}>
            <Text style={styles.calcLabel}>Gross Clinical Fees</Text>
            <Text style={styles.calcValue}>₹{settlement.gross_amount.toLocaleString('en-IN')}</Text>
          </View>

          <View style={styles.calcRow}>
            <Text style={[styles.calcLabel, { color: '#64748B' }]}>TDS Withholding (10% u/s 194J)</Text>
            <Text style={[styles.calcValue, { color: '#DC2626' }]}>
              - ₹{settlement.tds_deductions.toLocaleString('en-IN')}
            </Text>
          </View>

          <View style={styles.calcRow}>
            <Text style={[styles.calcLabel, { color: '#64748B' }]}>Platform Technology Fee (5%)</Text>
            <Text style={[styles.calcValue, { color: '#DC2626' }]}>
              - ₹{settlement.platform_deductions.toLocaleString('en-IN')}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.calcRow}>
            <Text style={styles.totalNetLabel}>Net Amount Disbursed</Text>
            <Text style={styles.totalNetValue}>₹{settlement.net_payout.toLocaleString('en-IN')}</Text>
          </View>
        </View>

        {/* Itemized Encounters List */}
        <View style={styles.card}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionHeading}>Encounter Line Items</Text>
            <Text style={styles.itemCountText}>{settlement.items.length} of {settlement.transactions_count}</Text>
          </View>

          {settlement.items.map((item, idx) => (
            <View key={idx} style={styles.encounterItem}>
              <View style={styles.encounterInfo}>
                <Text style={styles.encounterPatient}>{item.patient_name}</Text>
                <Text style={styles.encounterType}>
                  {item.type} • {item.date}
                </Text>
              </View>
              <Text style={styles.encounterAmount}>₹{item.amount.toLocaleString('en-IN')}</Text>
            </View>
          ))}
        </View>

        {/* Dispute Resolution Callout */}
        <TouchableOpacity
          style={styles.disputeButton}
          onPress={() =>
            Alert.alert(
              'Fee Query / Dispute',
              'Have questions regarding deductions or payout for this settlement batch? Our finance support desk is available.',
              [
                { text: 'Cancel', style: 'cancel' },
                {
                  text: 'Contact Finance Desk',
                  onPress: () =>
                    Alert.alert('Ticket Created', 'Your query has been logged under reference #FIN-2026-901.'),
                },
              ]
            )
          }
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons name="help-circle-outline" size={18} color="#005953" />
          <Text style={styles.disputeButtonText}>Query Deduction or Dispute Payout</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#64748B',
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
  shareBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#E6F7F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  heroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  heroLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
  heroAmount: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 4,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  badgePaid: {
    backgroundColor: '#F0FDF4',
  },
  badgeProcessing: {
    backgroundColor: '#FEF3C7',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  textPaid: {
    color: '#15803D',
  },
  textProcessing: {
    color: '#D97706',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 14,
  },
  heroMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  heroMetaItem: {
    flex: 1,
  },
  heroMetaLabel: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 2,
  },
  heroMetaVal: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E293B',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sectionHeading: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  itemCountText: {
    fontSize: 12,
    color: '#64748B',
  },
  bankRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bankIconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#E6F7F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bankInfo: {
    marginLeft: 12,
    flex: 1,
  },
  bankName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  bankAccount: {
    fontSize: 13,
    color: '#475569',
    marginTop: 2,
  },
  verifiedTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0FDF4',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  verifiedTagText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#15803D',
  },
  utrBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  utrLabel: {
    fontSize: 11,
    color: '#64748B',
  },
  utrValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 2,
  },
  copyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    backgroundColor: '#E6F7F5',
    gap: 4,
  },
  copyBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#005953',
  },
  transferredRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 6,
  },
  transferredText: {
    fontSize: 12,
    color: '#64748B',
  },
  calcRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  calcLabel: {
    fontSize: 13,
    color: '#334155',
  },
  calcValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
  },
  totalNetLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
  },
  totalNetValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#15803D',
  },
  encounterItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  encounterInfo: {
    flex: 1,
    marginRight: 10,
  },
  encounterPatient: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
  },
  encounterType: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  encounterAmount: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  disputeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#005953',
    gap: 8,
  },
  disputeButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#005953',
  },
});

export default SettlementDetailsScreen;
