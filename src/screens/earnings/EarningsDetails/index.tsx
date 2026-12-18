import React, { useState } from 'react';
import {
  FlatList,
  Image,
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
import { styles } from './EarningsDetails.styles';

const PATIENT_RAHUL = require('../../../assets/images/patients/patient_rahul.jpg');
const PATIENT_PRIYA = require('../../../assets/images/patients/patient_priya.jpg');
const PATIENT_AMIT = require('../../../assets/images/patients/patient_amit.jpg');
const PATIENT_NEHA = require('../../../assets/images/patients/patient_neha.jpg');
const PATIENT_SURESH = require('../../../assets/images/patients/patient_suresh.jpg');

interface EarningsDetailsScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
  route?: {
    params?: {
      category?: string;
    };
  };
}

type CategoryType = 'All' | 'Consultations' | 'Rounds' | 'Procedures' | 'Surgeries';

interface TransactionItem {
  id: string;
  patientName: string;
  avatar: any;
  dateTime: string;
  consultType: string;
  amount: string;
  status: 'Settled' | 'Pending';
}

const TRANSACTIONS_DATA: TransactionItem[] = [
  {
    id: 'tx-1',
    patientName: 'Rahul Mehta',
    avatar: PATIENT_RAHUL,
    dateTime: '02 Oct 2026 • 10:30 AM',
    consultType: 'Online Consultation',
    amount: '₹800',
    status: 'Settled',
  },
  {
    id: 'tx-2',
    patientName: 'Priya Patel',
    avatar: PATIENT_PRIYA,
    dateTime: '02 Oct 2026 • 02:00 PM',
    consultType: 'OPD Consultation',
    amount: '₹800',
    status: 'Pending',
  },
  {
    id: 'tx-3',
    patientName: 'Amit Verma',
    avatar: PATIENT_AMIT,
    dateTime: '01 Oct 2026 • 11:00 AM',
    consultType: 'Follow-up',
    amount: '₹500',
    status: 'Settled',
  },
  {
    id: 'tx-4',
    patientName: 'Neha Singh',
    avatar: PATIENT_NEHA,
    dateTime: '01 Oct 2026 • 09:00 AM',
    consultType: 'OPD Consultation',
    amount: '₹800',
    status: 'Settled',
  },
  {
    id: 'tx-5',
    patientName: 'Suresh Kumar',
    avatar: PATIENT_SURESH,
    dateTime: '30 Sep 2026 • 04:30 PM',
    consultType: 'Online Consultation',
    amount: '₹800',
    status: 'Pending',
  },
  {
    id: 'tx-6',
    patientName: 'Kavita Jain',
    avatar: PATIENT_PRIYA,
    dateTime: '29 Sep 2026 • 12:00 PM',
    consultType: 'OPD Consultation',
    amount: '₹700',
    status: 'Settled',
  },
  {
    id: 'tx-7',
    patientName: 'Vikram Joshi',
    avatar: PATIENT_RAHUL,
    dateTime: '28 Sep 2026 • 10:00 AM',
    consultType: 'Follow-up',
    amount: '₹500',
    status: 'Settled',
  },
];

export const EarningsDetailsScreen: React.FC<EarningsDetailsScreenProps> = ({
  navigation,
  route,
}) => {
  const initialCategory = (route?.params?.category as CategoryType) || 'Consultations';
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>(initialCategory);

  const categories: CategoryType[] = [
    'All',
    'Consultations',
    'Rounds',
    'Procedures',
    'Surgeries',
  ];

  const filteredTxns = TRANSACTIONS_DATA;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <AppHeader
        title="Earnings Details"
        showBack={true}
        onBackPress={() => navigation.goBack()}
        rightActions={
          <Pressable
            style={styles.filterBtn}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Filter">
            <MaterialCommunityIcons
              name="filter-variant"
              size={18}
              color={colors.black}
            />
            <Text style={styles.filterBtnText}>Filter</Text>
          </Pressable>
        }
      />

      {/* Category Filter Chips Horizontal Scroll */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipsScrollView}
        contentContainerStyle={styles.chipsContent}>
        {categories.map(cat => (
          <Pressable
            key={cat}
            style={[
              styles.chip,
              selectedCategory === cat && styles.chipActive,
            ]}
            onPress={() => setSelectedCategory(cat)}
            accessibilityRole="button"
            accessibilityLabel={`Filter by ${cat}`}>
            <Text
              style={[
                styles.chipText,
                selectedCategory === cat && styles.chipTextActive,
              ]}>
              {cat}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Transactions List with Header Summary Card */}
      <FlatList
        data={filteredTxns}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            {/* Category Summary Card */}
            <View style={styles.summaryCard}>
              <View style={styles.summaryHeaderRow}>
                <View style={styles.summaryHeaderLeft}>
                  <View style={styles.summaryIconBox}>
                    <MaterialCommunityIcons
                      name="clipboard-pulse-outline"
                      size={20}
                      color={colors.warningDark}
                    />
                  </View>
                  <Text style={styles.summaryCategoryTitle}>
                    {selectedCategory}
                  </Text>
                </View>

                <View style={styles.thisMonthBadge}>
                  <Text style={styles.thisMonthBadgeText}>This Month</Text>
                </View>
              </View>

              <Text style={styles.summaryTotalAmount}>₹12,500</Text>

              {/* 4 Stats Grid Row */}
              <View style={styles.statsRow}>
                <View style={styles.statCol}>
                  <Text style={styles.statLabel}>Total Visits</Text>
                  <Text style={styles.statValue}>12</Text>
                </View>
                <View style={styles.statCol}>
                  <Text style={styles.statLabel}>Avg. Fee</Text>
                  <Text style={styles.statValue}>₹1,042</Text>
                </View>
                <View style={styles.statCol}>
                  <Text style={styles.statLabel}>Pending</Text>
                  <Text style={[styles.statValue, styles.statValuePending]}>
                    ₹2,000
                  </Text>
                </View>
                <View style={[styles.statCol, styles.statColLast]}>
                  <Text style={styles.statLabel}>Settled</Text>
                  <Text style={[styles.statValue, styles.statValueSettled]}>
                    ₹10,500
                  </Text>
                </View>
              </View>
            </View>

            <Text style={styles.sectionHeader}>Transactions</Text>
          </>
        }
        renderItem={({ item }) => (
          <Pressable
            style={styles.txnCard}
            onPress={() => navigation.navigate('Settlements')}
            accessibilityRole="button">
            <Image source={item.avatar} style={styles.patientAvatar} />

            <View style={styles.patientInfo}>
              <Text style={styles.patientName}>{item.patientName}</Text>
              <Text style={styles.txnMeta}>{item.dateTime}</Text>
              <Text style={styles.txnType}>{item.consultType}</Text>
            </View>

            <View style={styles.txnRightCol}>
              <Text style={styles.txnAmount}>{item.amount}</Text>
              <View
                style={[
                  styles.statusBadge,
                  item.status === 'Settled'
                    ? styles.badgeSettled
                    : styles.badgePending,
                ]}>
                <Text
                  style={
                    item.status === 'Settled'
                      ? styles.badgeSettledText
                      : styles.badgePendingText
                  }>
                  {item.status}
                </Text>
              </View>
            </View>

            <MaterialCommunityIcons
              name="chevron-right"
              size={18}
              color={colors.textMuted}
            />
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
};

export default EarningsDetailsScreen;
