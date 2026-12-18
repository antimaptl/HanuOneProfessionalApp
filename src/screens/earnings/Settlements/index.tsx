import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../theme/colors';
import AppHeader from '../../../components/ui/Header/AppHeader';
import { styles } from './Settlements.styles';

interface SettlementsScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
}

type TabFilter = 'Pending' | 'Processing' | 'Paid' | 'All';

export const SettlementsScreen: React.FC<SettlementsScreenProps> = ({
  navigation,
}) => {
  const [selectedTab, setSelectedTab] = useState<TabFilter>('Pending');

  const tabs: TabFilter[] = ['Pending', 'Processing', 'Paid', 'All'];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <AppHeader
        title="Settlements"
        showBack={true}
        onBackPress={() => navigation.goBack()}
      />

      {/* Filter Chips */}
      <View style={styles.chipsRow}>
        {tabs.map(tab => (
          <Pressable
            key={tab}
            style={[styles.chip, selectedTab === tab && styles.chipActive]}
            onPress={() => setSelectedTab(tab)}
            accessibilityRole="button"
            accessibilityLabel={`Filter ${tab}`}>
            <Text
              style={[
                styles.chipText,
                selectedTab === tab && styles.chipTextActive,
              ]}>
              {tab}
            </Text>
          </Pressable>
        ))}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Pending Amount Card */}
        <View style={styles.pendingCard}>
          <View style={styles.pendingCardLeft}>
            <View style={styles.pendingIconBox}>
              <MaterialCommunityIcons
                name="wallet-outline"
                size={22}
                color={colors.warningDark}
              />
            </View>
            <View>
              <Text style={styles.pendingLabel}>Pending Amount</Text>
              <Text style={styles.pendingAmount}>₹12,500</Text>
              <Text style={styles.pendingCountText}>3 transactions</Text>
            </View>
          </View>

          <Pressable
            style={styles.exportBtn}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Export settlements">
            <MaterialCommunityIcons
              name="tray-arrow-down"
              size={16}
              color={colors.primary}
            />
            <Text style={styles.exportBtnText}>Export</Text>
          </Pressable>
        </View>

        {/* Pending Transactions List */}
        <View style={styles.pendingList}>
          {/* Item 1 */}
          <View style={styles.pendingItem}>
            <View
              style={[
                styles.itemIconBox,
                { backgroundColor: colors.cardMintBg },
              ]}>
              <MaterialCommunityIcons
                name="clipboard-pulse-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.itemInfoCol}>
              <Text style={styles.itemTitle}>02 Oct 2026</Text>
              <Text style={styles.itemSub}>OPD Consultation • Rahul Mehta</Text>
            </View>
            <View style={styles.itemRightCol}>
              <Text style={styles.itemAmount}>₹800</Text>
              <View style={[styles.statusBadge, styles.badgePending]}>
                <Text style={styles.badgePendingText}>Pending</Text>
              </View>
            </View>
          </View>

          {/* Item 2 */}
          <View style={styles.pendingItem}>
            <View
              style={[
                styles.itemIconBox,
                { backgroundColor: colors.cardGoldBg },
              ]}>
              <MaterialCommunityIcons
                name="hospital-box-outline"
                size={20}
                color={colors.warningDark}
              />
            </View>
            <View style={styles.itemInfoCol}>
              <Text style={styles.itemTitle}>30 Sep 2026</Text>
              <Text style={styles.itemSub}>Round • Priya Patel</Text>
            </View>
            <View style={styles.itemRightCol}>
              <Text style={styles.itemAmount}>₹1,000</Text>
              <View style={[styles.statusBadge, styles.badgePending]}>
                <Text style={styles.badgePendingText}>Pending</Text>
              </View>
            </View>
          </View>

          {/* Item 3 */}
          <View style={styles.pendingItem}>
            <View
              style={[
                styles.itemIconBox,
                { backgroundColor: colors.cardBlueBg },
              ]}>
              <MaterialCommunityIcons
                name="needle"
                size={20}
                color={colors.info}
              />
            </View>
            <View style={styles.itemInfoCol}>
              <Text style={styles.itemTitle}>28 Sep 2026</Text>
              <Text style={styles.itemSub}>Procedure • Amit Verma</Text>
            </View>
            <View style={styles.itemRightCol}>
              <Text style={styles.itemAmount}>₹2,500</Text>
              <View style={[styles.statusBadge, styles.badgePending]}>
                <Text style={styles.badgePendingText}>Pending</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Payout Bank Account Settings Banner */}
        <Pressable
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#FFFFFF',
            marginHorizontal: 16,
            marginBottom: 16,
            padding: 12,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: '#E2E8F0',
          }}
          onPress={() => navigation.navigate('BankAccount' as any)}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <MaterialCommunityIcons name="bank-check" size={22} color="#005953" />
            <View style={{ marginLeft: 10 }}>
              <Text style={{ fontSize: 13, fontWeight: 'bold', color: '#0F172A' }}>Payout Bank & Tax (D52/D53)</Text>
              <Text style={{ fontSize: 11, color: '#64748B' }}>HDFC Bank • Penny Drop Verified</Text>
            </View>
          </View>
          <Text style={{ fontSize: 11, fontWeight: 'bold', color: '#005953' }}>Configure →</Text>
        </Pressable>

        {/* Payout History Section */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Payout History</Text>
          <Pressable
            style={styles.dropdownBtn}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Filter Payout History by time">
            <Text style={styles.dropdownText}>Last 3 Months</Text>
            <MaterialCommunityIcons
              name="chevron-down"
              size={16}
              color={colors.textSecondary}
            />
          </Pressable>
        </View>

        <View style={styles.historyList}>
          {/* History 1 */}
          <Pressable
            style={styles.historyItem}
            onPress={() => navigation.navigate('SettlementDetails', { settlementId: 'SET-2026-101' })}
          >
            <View style={styles.bankIconBox}>
              <MaterialCommunityIcons
                name="bank"
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.itemInfoCol}>
              <Text style={styles.itemTitle}>15 Sep 2026</Text>
              <Text style={styles.itemSub}>Settlement #STL-1023</Text>
            </View>
            <View style={styles.itemRightCol}>
              <Text style={styles.itemAmount}>₹18,500</Text>
              <View style={[styles.statusBadge, styles.badgePaid]}>
                <Text style={styles.badgePaidText}>Paid</Text>
              </View>
            </View>
          </Pressable>

          {/* History 2 */}
          <Pressable
            style={styles.historyItem}
            onPress={() => navigation.navigate('SettlementDetails', { settlementId: 'SET-2026-102' })}
          >
            <View style={styles.bankIconBox}>
              <MaterialCommunityIcons
                name="bank"
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.itemInfoCol}>
              <Text style={styles.itemTitle}>01 Sep 2026</Text>
              <Text style={styles.itemSub}>Settlement #STL-0987</Text>
            </View>
            <View style={styles.itemRightCol}>
              <Text style={styles.itemAmount}>₹22,000</Text>
              <View style={[styles.statusBadge, styles.badgePaid]}>
                <Text style={styles.badgePaidText}>Settled</Text>
              </View>
            </View>
          </Pressable>

          {/* History 3 */}
          <View style={styles.historyItem}>
            <View style={styles.bankIconBox}>
              <MaterialCommunityIcons
                name="bank"
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.itemInfoCol}>
              <Text style={styles.itemTitle}>15 Aug 2026</Text>
              <Text style={styles.itemSub}>Settlement #STL-0765</Text>
            </View>
            <View style={styles.itemRightCol}>
              <Text style={styles.itemAmount}>₹25,500</Text>
              <View style={[styles.statusBadge, styles.badgePaid]}>
                <Text style={styles.badgePaidText}>Settled</Text>
              </View>
            </View>
          </View>

          {/* History 4 */}
          <View style={styles.historyItem}>
            <View style={styles.bankIconBox}>
              <MaterialCommunityIcons
                name="bank"
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.itemInfoCol}>
              <Text style={styles.itemTitle}>01 Aug 2026</Text>
              <Text style={styles.itemSub}>Settlement #STL-0654</Text>
            </View>
            <View style={styles.itemRightCol}>
              <Text style={styles.itemAmount}>₹20,000</Text>
              <View style={[styles.statusBadge, styles.badgePaid]}>
                <Text style={styles.badgePaidText}>Settled</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SettlementsScreen;
