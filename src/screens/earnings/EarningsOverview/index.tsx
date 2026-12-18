import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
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
import BottomNavBar, {
  BottomNavTab,
} from '../../../components/ui/Navigation/BottomNavBar';
import { styles } from './EarningsOverview.styles';

interface EarningsOverviewScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
}

type PeriodFilter = 'This Month' | 'Last 3 Months' | 'This Year';

interface ChartBarItem {
  id: string;
  dayLabel: string;
  height: number;
  amount: string;
  date: string;
}

const THIS_MONTH_BARS: ChartBarItem[] = [
  { id: 'm1', dayLabel: '1 Oct', height: 28, amount: '₹6,500', date: '01 Oct 2026' },
  { id: 'm2', dayLabel: '', height: 42, amount: '₹9,800', date: '03 Oct 2026' },
  { id: 'm3', dayLabel: '', height: 55, amount: '₹12,400', date: '05 Oct 2026' },
  { id: 'm4', dayLabel: '7 Oct', height: 48, amount: '₹10,200', date: '07 Oct 2026' },
  { id: 'm5', dayLabel: '', height: 64, amount: '₹14,000', date: '09 Oct 2026' },
  { id: 'm6', dayLabel: '', height: 80, amount: '₹16,500', date: '11 Oct 2026' },
  { id: 'm7', dayLabel: '14 Oct', height: 98, amount: '₹18,500', date: '12 Oct 2026' },
  { id: 'm8', dayLabel: '', height: 72, amount: '₹15,000', date: '15 Oct 2026' },
  { id: 'm9', dayLabel: '', height: 50, amount: '₹11,000', date: '17 Oct 2026' },
  { id: 'm10', dayLabel: '21 Oct', height: 68, amount: '₹14,500', date: '21 Oct 2026' },
  { id: 'm11', dayLabel: '', height: 90, amount: '₹17,800', date: '23 Oct 2026' },
  { id: 'm12', dayLabel: '', height: 60, amount: '₹13,200', date: '25 Oct 2026' },
  { id: 'm13', dayLabel: '28 Oct', height: 82, amount: '₹16,800', date: '28 Oct 2026' },
  { id: 'm14', dayLabel: '', height: 56, amount: '₹12,000', date: '29 Oct 2026' },
  { id: 'm15', dayLabel: '', height: 74, amount: '₹15,500', date: '30 Oct 2026' },
  { id: 'm16', dayLabel: '31 Oct', height: 86, amount: '₹17,200', date: '31 Oct 2026' },
];

const LAST_3_MONTHS_BARS: ChartBarItem[] = [
  { id: '3m1', dayLabel: 'Aug 1', height: 35, amount: '₹8,200', date: '01 Aug 2026' },
  { id: '3m2', dayLabel: '', height: 52, amount: '₹12,000', date: '08 Aug 2026' },
  { id: '3m3', dayLabel: 'Aug 15', height: 75, amount: '₹16,500', date: '15 Aug 2026' },
  { id: '3m4', dayLabel: '', height: 60, amount: '₹13,800', date: '22 Aug 2026' },
  { id: '3m5', dayLabel: 'Sep 1', height: 85, amount: '₹19,000', date: '01 Sep 2026' },
  { id: '3m6', dayLabel: '', height: 68, amount: '₹15,200', date: '08 Sep 2026' },
  { id: '3m7', dayLabel: 'Sep 15', height: 104, amount: '₹22,000', date: '15 Sep 2026' },
  { id: '3m8', dayLabel: '', height: 80, amount: '₹17,500', date: '22 Sep 2026' },
  { id: '3m9', dayLabel: 'Oct 1', height: 55, amount: '₹12,400', date: '01 Oct 2026' },
  { id: '3m10', dayLabel: '', height: 78, amount: '₹16,800', date: '08 Oct 2026' },
  { id: '3m11', dayLabel: 'Oct 15', height: 98, amount: '₹18,500', date: '15 Oct 2026' },
  { id: '3m12', dayLabel: '', height: 88, amount: '₹17,000', date: '22 Oct 2026' },
  { id: '3m13', dayLabel: 'Oct 31', height: 92, amount: '₹18,000', date: '31 Oct 2026' },
];

const THIS_YEAR_BARS: ChartBarItem[] = [
  { id: 'y1', dayLabel: 'Jan', height: 40, amount: '₹42,000', date: 'Jan 2026' },
  { id: 'y2', dayLabel: 'Feb', height: 48, amount: '₹51,000', date: 'Feb 2026' },
  { id: 'y3', dayLabel: 'Mar', height: 65, amount: '₹63,500', date: 'Mar 2026' },
  { id: 'y4', dayLabel: 'Apr', height: 58, amount: '₹59,000', date: 'Apr 2026' },
  { id: 'y5', dayLabel: 'May', height: 72, amount: '₹71,200', date: 'May 2026' },
  { id: 'y6', dayLabel: 'Jun', height: 80, amount: '₹78,000', date: 'Jun 2026' },
  { id: 'y7', dayLabel: 'Jul', height: 70, amount: '₹68,500', date: 'Jul 2026' },
  { id: 'y8', dayLabel: 'Aug', height: 84, amount: '₹81,000', date: 'Aug 2026' },
  { id: 'y9', dayLabel: 'Sep', height: 92, amount: '₹84,200', date: 'Sep 2026' },
  { id: 'y10', dayLabel: 'Oct', height: 102, amount: '₹85,500', date: 'Oct 2026' },
];

export const EarningsOverviewScreen: React.FC<EarningsOverviewScreenProps> = ({
  navigation,
}) => {
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodFilter>('This Month');
  const [activeBarIndex, setActiveBarIndex] = useState<number>(6);
  const chartScrollRef = useRef<any>(null);

  // Smooth bar rising animation
  const growAnim = useRef(new Animated.Value(0)).current;
  // Interactive tooltip bounce animation
  const tooltipAnim = useRef(new Animated.Value(1)).current;

  const currentBars: ChartBarItem[] = useMemo(() => {
    if (selectedPeriod === 'Last 3 Months') return LAST_3_MONTHS_BARS;
    if (selectedPeriod === 'This Year') return THIS_YEAR_BARS;
    return THIS_MONTH_BARS;
  }, [selectedPeriod]);

  // Re-animate whenever selected period changes
  useEffect(() => {
    const defaultIdx =
      selectedPeriod === 'This Year' ? 9 : selectedPeriod === 'Last 3 Months' ? 6 : 6;
    setActiveBarIndex(defaultIdx);

    growAnim.setValue(0);
    Animated.timing(growAnim, {
      toValue: 1,
      duration: 650,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();

    tooltipAnim.setValue(0.2);
    Animated.spring(tooltipAnim, {
      toValue: 1,
      friction: 5,
      tension: 100,
      useNativeDriver: true,
    }).start();

    chartScrollRef.current?.scrollTo({ x: 0, animated: true });
  }, [selectedPeriod]);

  const handleBarPress = (index: number) => {
    setActiveBarIndex(index);
    tooltipAnim.setValue(0.4);
    Animated.spring(tooltipAnim, {
      toValue: 1,
      friction: 5,
      tension: 120,
      useNativeDriver: true,
    }).start();
  };

  const handleTabPress = (tab: BottomNavTab) => {
    if (tab === 'Home') {
      navigation.navigate('Dashboard');
    } else if (tab === 'Appointments') {
      navigation.navigate('Appointments');
    } else if (tab === 'Patients') {
      navigation.navigate('PatientSearch');
    } else if (tab === 'Earnings') {
      // Current tab
    } else if (tab === 'Profile') {
      navigation.navigate('MyProfile');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* Central Reusable AppHeader */}
      <AppHeader title="Earnings" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Time Period Filter Chips */}
        <View style={styles.chipsRow}>
          {(['This Month', 'Last 3 Months', 'This Year'] as PeriodFilter[]).map(
            chip => (
              <Pressable
                key={chip}
                style={[
                  styles.filterChip,
                  selectedPeriod === chip && styles.filterChipActive,
                ]}
                onPress={() => setSelectedPeriod(chip)}
                accessibilityRole="button"
                accessibilityLabel={`Period filter ${chip}`}>
                <Text
                  style={[
                    styles.filterChipText,
                    selectedPeriod === chip && styles.filterChipTextActive,
                  ]}>
                  {chip}
                </Text>
              </Pressable>
            ),
          )}
        </View>

        {/* Total Earnings Card */}
        <View style={styles.totalCard}>
          <View>
            <Text style={styles.totalLabel}>Total Earnings</Text>
            <View style={styles.totalAmountRow}>
              <Text style={styles.totalAmountText}>₹85,500</Text>
              <View style={styles.growthBadge}>
                <MaterialCommunityIcons
                  name="arrow-top-right"
                  size={14}
                  color={colors.tagConfirmedText}
                />
                <Text style={styles.growthText}>+ 12%</Text>
              </View>
            </View>
          </View>

          {/* Mini Bar Chart Preview */}
          <View style={styles.miniChartWrapper}>
            {[18, 26, 32, 28, 40, 34, 46, 38].map((h, i) => (
              <View key={i} style={[styles.miniBar, { height: h }]} />
            ))}
          </View>
        </View>

        {/* 2x2 Grid Category Metrics */}
        <View style={styles.gridRow}>
          <Pressable
            style={styles.categoryCard}
            onPress={() => navigation.navigate('EarningsDetails', { category: 'Consultations' })}>
            <View style={styles.categoryTop}>
              <View
                style={[
                  styles.categoryIconBox,
                  { backgroundColor: colors.cardMintBg },
                ]}>
                <MaterialCommunityIcons
                  name="calendar-check"
                  size={18}
                  color={colors.primary}
                />
              </View>
              <Text style={styles.categoryTitle}>Consultations</Text>
            </View>
            <View style={styles.categoryBottom}>
              <Text style={styles.categoryAmount}>₹12,500</Text>
              <Text style={styles.categoryCount}>12</Text>
            </View>
          </Pressable>

          <Pressable
            style={styles.categoryCard}
            onPress={() => navigation.navigate('EarningsDetails', { category: 'Rounds' })}>
            <View style={styles.categoryTop}>
              <View
                style={[
                  styles.categoryIconBox,
                  { backgroundColor: colors.cardGoldBg },
                ]}>
                <MaterialCommunityIcons
                  name="hospital-box"
                  size={18}
                  color={colors.warningDark}
                />
              </View>
              <Text style={styles.categoryTitle}>Rounds</Text>
            </View>
            <View style={styles.categoryBottom}>
              <Text style={styles.categoryAmount}>₹18,000</Text>
              <Text style={styles.categoryCount}>9</Text>
            </View>
          </Pressable>
        </View>

        <View style={styles.gridRow}>
          <Pressable
            style={styles.categoryCard}
            onPress={() => navigation.navigate('EarningsDetails', { category: 'Procedures' })}>
            <View style={styles.categoryTop}>
              <View
                style={[
                  styles.categoryIconBox,
                  { backgroundColor: colors.cardBlueBg },
                ]}>
                <MaterialCommunityIcons
                  name="needle"
                  size={18}
                  color={colors.info}
                />
              </View>
              <Text style={styles.categoryTitle}>Procedures</Text>
            </View>
            <View style={styles.categoryBottom}>
              <Text style={styles.categoryAmount}>₹20,000</Text>
              <Text style={styles.categoryCount}>6</Text>
            </View>
          </Pressable>

          <Pressable
            style={styles.categoryCard}
            onPress={() => navigation.navigate('EarningsDetails', { category: 'Surgeries' })}>
            <View style={styles.categoryTop}>
              <View
                style={[
                  styles.categoryIconBox,
                  { backgroundColor: colors.cardGoldBg },
                ]}>
                <MaterialCommunityIcons
                  name="heart-pulse"
                  size={18}
                  color={colors.warning}
                />
              </View>
              <Text style={styles.categoryTitle}>Surgeries</Text>
            </View>
            <View style={styles.categoryBottom}>
              <Text style={styles.categoryAmount}>₹35,000</Text>
              <Text style={styles.categoryCount}>3</Text>
            </View>
          </Pressable>
        </View>

        {/* Earnings Trend Chart Section */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Earnings Trend</Text>
          <View style={styles.slideHintBadge}>
            <MaterialCommunityIcons
              name="gesture-swipe-horizontal"
              size={13}
              color={colors.primary}
            />
            <Text style={styles.slideHintText}>Slide to explore</Text>
          </View>
        </View>

        <View style={styles.trendCard}>
          <View style={styles.chartAreaWrapper}>
            {/* Fixed Y-Axis Labels */}
            <View style={styles.yAxisLabels}>
              <Text style={styles.axisLabelText}>30K</Text>
              <Text style={styles.axisLabelText}>20K</Text>
              <Text style={styles.axisLabelText}>10K</Text>
              <Text style={styles.axisLabelText}>0</Text>
            </View>

            {/* Slideable Bars Area with Horizontal ScrollView */}
            <View style={styles.slideableChartContainer}>
              {/* Background Reference Lines */}
              <View style={styles.gridLinesContainer} pointerEvents="none">
                <View style={styles.gridLine} />
                <View style={styles.gridLine} />
                <View style={styles.gridLine} />
                <View style={[styles.gridLine, styles.gridLineBase]} />
              </View>

              <ScrollView
                ref={chartScrollRef}
                horizontal
                showsHorizontalScrollIndicator={false}
                nestedScrollEnabled={true}
                contentContainerStyle={styles.scrollableBarsContent}>
                {currentBars.map((bar, idx) => {
                  const isActive = idx === activeBarIndex;
                  const animatedHeight = growAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [4, bar.height],
                  });

                  return (
                    <Pressable
                      key={bar.id}
                      style={styles.barColumn}
                      onPress={() => handleBarPress(idx)}
                      accessibilityRole="button"
                      accessibilityLabel={`${bar.date}: ${bar.amount}`}>
                      {isActive && (
                        <Animated.View
                          style={[
                            styles.tooltipBubble,
                            {
                              opacity: tooltipAnim,
                              transform: [{ scale: tooltipAnim }],
                            },
                          ]}>
                          <Text style={styles.tooltipAmount}>{bar.amount}</Text>
                          <Text style={styles.tooltipDate}>{bar.date}</Text>
                          <View style={styles.tooltipArrow} />
                        </Animated.View>
                      )}

                      <Animated.View
                        style={[
                          styles.chartBar,
                          { height: animatedHeight },
                          isActive && styles.chartBarActive,
                        ]}
                      />

                      <Text
                        style={[
                          styles.barDateText,
                          isActive && styles.barDateTextActive,
                        ]}
                        numberOfLines={1}>
                        {bar.dayLabel}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>
          </View>
        </View>

        {/* Recent Earnings Section */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Recent Earnings</Text>
          <Pressable
            onPress={() => navigation.navigate('EarningsDetails')}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="View all recent earnings">
            <Text style={styles.viewAllText}>View All</Text>
          </Pressable>
        </View>

        <View style={styles.recentList}>
          {/* Item 1 */}
          <Pressable
            style={styles.recentItem}
            onPress={() => navigation.navigate('EarningsDetails')}>
            <View
              style={[
                styles.recentIconBox,
                { backgroundColor: colors.cardMintBg },
              ]}>
              <MaterialCommunityIcons
                name="clipboard-pulse-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.recentInfoCol}>
              <Text style={styles.recentTitle}>OPD Consultation</Text>
              <Text style={styles.recentSub}>Rahul Mehta • 02 Oct 2026</Text>
            </View>
            <View style={styles.recentRightCol}>
              <Text style={styles.recentAmount}>₹800</Text>
              <View style={[styles.statusBadge, styles.badgeSettled]}>
                <Text style={styles.badgeSettledText}>Settled</Text>
              </View>
            </View>
          </Pressable>

          {/* Item 2 */}
          <Pressable
            style={styles.recentItem}
            onPress={() => navigation.navigate('Settlements')}>
            <View
              style={[
                styles.recentIconBox,
                { backgroundColor: colors.cardGoldBg },
              ]}>
              <MaterialCommunityIcons
                name="hospital-box-outline"
                size={20}
                color={colors.warningDark}
              />
            </View>
            <View style={styles.recentInfoCol}>
              <Text style={styles.recentTitle}>Round</Text>
              <Text style={styles.recentSub}>Priya Patel • 02 Oct 2026</Text>
            </View>
            <View style={styles.recentRightCol}>
              <Text style={styles.recentAmount}>₹1,000</Text>
              <View style={[styles.statusBadge, styles.badgePending]}>
                <Text style={styles.badgePendingText}>Pending</Text>
              </View>
            </View>
          </Pressable>

          {/* Item 3 */}
          <Pressable
            style={styles.recentItem}
            onPress={() => navigation.navigate('EarningsDetails')}>
            <View
              style={[
                styles.recentIconBox,
                { backgroundColor: colors.cardBlueBg },
              ]}>
              <MaterialCommunityIcons
                name="needle"
                size={20}
                color={colors.info}
              />
            </View>
            <View style={styles.recentInfoCol}>
              <Text style={styles.recentTitle}>Procedure</Text>
              <Text style={styles.recentSub}>Amit Verma • 01 Oct 2026</Text>
            </View>
            <View style={styles.recentRightCol}>
              <Text style={styles.recentAmount}>₹2,500</Text>
              <View style={[styles.statusBadge, styles.badgeSettled]}>
                <Text style={styles.badgeSettledText}>Settled</Text>
              </View>
            </View>
          </Pressable>

          {/* Item 4 */}
          <Pressable
            style={styles.recentItem}
            onPress={() => navigation.navigate('Settlements')}>
            <View
              style={[
                styles.recentIconBox,
                { backgroundColor: colors.cardGoldBg },
              ]}>
              <MaterialCommunityIcons
                name="heart-pulse"
                size={20}
                color={colors.warning}
              />
            </View>
            <View style={styles.recentInfoCol}>
              <Text style={styles.recentTitle}>Surgery</Text>
              <Text style={styles.recentSub}>Suresh Kumar • 01 Oct 2026</Text>
            </View>
            <View style={styles.recentRightCol}>
              <Text style={styles.recentAmount}>₹15,000</Text>
              <View style={[styles.statusBadge, styles.badgePending]}>
                <Text style={styles.badgePendingText}>Pending</Text>
              </View>
            </View>
          </Pressable>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <BottomNavBar activeTab="Earnings" onTabPress={handleTabPress} />
    </SafeAreaView>
  );
};

export default EarningsOverviewScreen;
