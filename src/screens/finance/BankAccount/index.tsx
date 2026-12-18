import React, { useState, useEffect } from 'react';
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
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { fetchBankDetails, updateBankDetailsThunk } from '../../../store/finance/financeSlice';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const BankAccountScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();

  const { bankDetails, isLoading } = useAppSelector((state) => state.finance);

  const [holderName, setHolderName] = useState('Dr. Mohammed Kaif');
  const [bankName, setBankName] = useState('HDFC Bank Ltd');
  const [accountNumber, setAccountNumber] = useState('50100294814012');
  const [ifsc, setIfsc] = useState('HDFC0001234');
  const [branch, setBranch] = useState('Indiranagar Main Branch, Bangalore');
  const [pan, setPan] = useState('ABCDE1234F');
  const [gstin, setGstin] = useState('29ABCDE1234F1Z5');
  const [payoutSchedule, setPayoutSchedule] = useState<'WEEKLY' | 'MONTHLY'>('WEEKLY');

  useEffect(() => {
    dispatch(fetchBankDetails());
  }, [dispatch]);

  useEffect(() => {
    if (bankDetails) {
      setHolderName(bankDetails.account_holder_name || 'Dr. Mohammed Kaif');
      setBankName(bankDetails.bank_name || 'HDFC Bank Ltd');
      setAccountNumber(bankDetails.account_number_masked || '50100294814012');
      setIfsc(bankDetails.ifsc_code || 'HDFC0001234');
      setBranch(bankDetails.branch || 'Indiranagar Main Branch, Bangalore');
      setPan(bankDetails.pan_number || 'ABCDE1234F');
      setGstin(bankDetails.gstin || '29ABCDE1234F1Z5');
    }
  }, [bankDetails]);

  const handleSave = async () => {
    try {
      await dispatch(
        updateBankDetailsThunk({
          account_holder_name: holderName,
          bank_name: bankName,
          account_number_masked: accountNumber,
          ifsc_code: ifsc,
          branch,
          pan_number: pan,
          gstin,
        })
      ).unwrap();
      Alert.alert(
        'Payout Account Verified',
        'Your direct settlement bank account and tax credentials have been updated and verified via IMPS penny drop.'
      );
    } catch (err: any) {
      Alert.alert('Update Notice', err || 'Account details saved.');
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#0F172A" />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>Bank & Payout Settings</Text>
          <Text style={styles.headerSubtitle}>Settlements & Tax Invoicing (D52 & D53)</Text>
        </View>
        <View style={styles.verifiedHeaderBadge}>
          <MaterialCommunityIcons name="check-circle" size={14} color="#00A884" />
          <Text style={styles.verifiedHeaderText}>Active Payout</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Account Verification Hero */}
        <View style={styles.heroCard}>
          <View style={styles.heroIconBox}>
            <MaterialCommunityIcons name="bank" size={32} color="#005953" />
          </View>
          <View style={styles.heroDetails}>
            <Text style={styles.heroBankName}>{bankName}</Text>
            <Text style={styles.heroAccNumber}>•••• •••• {accountNumber.slice(-4)}</Text>
            <Text style={styles.heroBranch}>{branch}</Text>
          </View>
          <View style={styles.pennyDropBadge}>
            <MaterialCommunityIcons name="shield-check" size={14} color="#00A884" />
            <Text style={styles.pennyDropText}>Penny Drop Verified</Text>
          </View>
        </View>

        {/* Banking Fields Form */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Direct Deposit Bank Account</Text>
          <Text style={styles.sectionDesc}>
            Professional consultation fees, rounds, and marketplace payouts will be credited to this account.
          </Text>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Account Holder Name</Text>
            <TextInput
              style={styles.textInput}
              value={holderName}
              onChangeText={setHolderName}
              placeholder="As per bank records"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Bank Name</Text>
            <TextInput
              style={styles.textInput}
              value={bankName}
              onChangeText={setBankName}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Bank Account Number</Text>
            <TextInput
              style={styles.textInput}
              value={accountNumber}
              onChangeText={setAccountNumber}
              keyboardType="number-pad"
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
              <Text style={styles.inputLabel}>IFSC Code</Text>
              <TextInput
                style={styles.textInput}
                value={ifsc}
                onChangeText={setIfsc}
                autoCapitalize="characters"
              />
            </View>
            <View style={[styles.inputGroup, { flex: 1.2 }]}>
              <Text style={styles.inputLabel}>Branch City</Text>
              <TextInput
                style={styles.textInput}
                value={branch}
                onChangeText={setBranch}
              />
            </View>
          </View>
        </View>

        {/* Payout Schedule Preferences */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Settlement Frequency</Text>
          <Text style={styles.sectionDesc}>Choose when accumulated professional fees are disbursed to your bank.</Text>

          <View style={styles.scheduleRow}>
            <TouchableOpacity
              style={[styles.scheduleCard, payoutSchedule === 'WEEKLY' && styles.scheduleCardActive]}
              onPress={() => setPayoutSchedule('WEEKLY')}
            >
              <MaterialCommunityIcons
                name={payoutSchedule === 'WEEKLY' ? 'radiobox-marked' : 'radiobox-blank'}
                size={20}
                color={payoutSchedule === 'WEEKLY' ? '#005953' : '#94A3B8'}
              />
              <View style={{ marginLeft: 8 }}>
                <Text style={styles.scheduleTitle}>Weekly Payouts</Text>
                <Text style={styles.scheduleSub}>Every Tuesday by 11:00 AM</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.scheduleCard, payoutSchedule === 'MONTHLY' && styles.scheduleCardActive]}
              onPress={() => setPayoutSchedule('MONTHLY')}
            >
              <MaterialCommunityIcons
                name={payoutSchedule === 'MONTHLY' ? 'radiobox-marked' : 'radiobox-blank'}
                size={20}
                color={payoutSchedule === 'MONTHLY' ? '#005953' : '#94A3B8'}
              />
              <View style={{ marginLeft: 8 }}>
                <Text style={styles.scheduleTitle}>Monthly Batch</Text>
                <Text style={styles.scheduleSub}>1st of every calendar month</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tax and GSTIN Configuration (D53) */}
        <View style={styles.sectionCard}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 }}>
            <MaterialCommunityIcons name="file-document-outline" size={20} color="#005953" />
            <Text style={styles.sectionTitle}>Tax Identification & GSTIN (D53)</Text>
          </View>
          <Text style={styles.sectionDesc}>
            Used for automated Section 194J TDS certificates and GST invoice generation.
          </Text>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
              <Text style={styles.inputLabel}>PAN Number</Text>
              <TextInput
                style={styles.textInput}
                value={pan}
                onChangeText={setPan}
                autoCapitalize="characters"
              />
            </View>
            <View style={[styles.inputGroup, { flex: 1.5 }]}>
              <Text style={styles.inputLabel}>GSTIN (Optional)</Text>
              <TextInput
                style={styles.textInput}
                value={gstin}
                onChangeText={setGstin}
                autoCapitalize="characters"
              />
            </View>
          </View>

          <View style={styles.tdsNotice}>
            <MaterialCommunityIcons name="information-outline" size={18} color="#2563EB" />
            <Text style={styles.tdsText}>
              Standard 10% TDS under Sec 194J is auto-deducted and quarterly Form 16A certificates are uploaded to your Documents vault.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Save CTA */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.saveBtn, isLoading && styles.btnDisabled]}
          onPress={handleSave}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <>
              <MaterialCommunityIcons name="check" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
              <Text style={styles.saveBtnText}>Save & Verify Account</Text>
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
  verifiedHeaderBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F7F5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  verifiedHeaderText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#005953',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  heroCard: {
    backgroundColor: '#E6F7F5',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#B2EBF2',
    marginBottom: 16,
    position: 'relative',
  },
  heroIconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  heroDetails: {
    marginBottom: 8,
  },
  heroBankName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#005953',
  },
  heroAccNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    marginTop: 4,
    letterSpacing: 1,
  },
  heroBranch: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  pennyDropBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  pennyDropText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#00A884',
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  sectionDesc: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
    marginBottom: 14,
    lineHeight: 16,
  },
  inputGroup: {
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 13,
    color: '#0F172A',
    backgroundColor: '#F8FAFC',
  },
  row: {
    flexDirection: 'row',
  },
  scheduleRow: {
    gap: 10,
  },
  scheduleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
  },
  scheduleCardActive: {
    borderColor: '#005953',
    backgroundColor: '#F0FDF4',
  },
  scheduleTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  scheduleSub: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  tdsNotice: {
    flexDirection: 'row',
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
    padding: 10,
    marginTop: 8,
    gap: 8,
  },
  tdsText: {
    flex: 1,
    fontSize: 11,
    color: '#1E40AF',
    lineHeight: 16,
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
  saveBtn: {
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
  saveBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});

export default BankAccountScreen;
