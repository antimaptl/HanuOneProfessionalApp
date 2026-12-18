import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  fetchMarketplaceServices,
  applyMarketplaceService,
} from '../../../store/marketplace/marketplaceSlice';
import { MarketplaceService } from '../../../api/mock/mockData';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const MarketplaceCatalogScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();

  const { services, isLoading, actionSuccessMessage } = useAppSelector(
    (state) => state.marketplace
  );

  const [activeTab, setActiveTab] = useState<'ALL' | 'TELECONSULT' | 'ON_CALL' | 'SECOND_OPINION'>('ALL');

  useEffect(() => {
    dispatch(fetchMarketplaceServices());
  }, [dispatch]);

  const handleApply = async (service: MarketplaceService) => {
    Alert.alert(
      `Apply for ${service.title}`,
      `By enrolling, you agree to respond within designated SLA windows and accept compensation of ${service.compensation_range}.\n\nYour verified medical council credentials will be attached.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Agree & Enroll',
          onPress: async () => {
            try {
              await dispatch(
                applyMarketplaceService({
                  serviceId: service.id,
                  summary: 'Physician credentials pre-verified',
                })
              ).unwrap();
              Alert.alert('Enrolled Successfully', 'Service activated. You will now receive assignments matching your specialty.');
            } catch (err: any) {
              Alert.alert('Notice', err || 'Enrollment processed');
            }
          },
        },
      ]
    );
  };

  const filteredServices = services.filter((s) => {
    if (activeTab === 'ALL') return true;
    if (activeTab === 'TELECONSULT') return s.category === 'TELECONSULT';
    if (activeTab === 'ON_CALL') return s.category === 'ON_CALL_EMERGENCY';
    if (activeTab === 'SECOND_OPINION') return s.category === 'SECOND_OPINION';
    return true;
  });

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#0F172A" />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>Professional Marketplace</Text>
          <Text style={styles.headerSubtitle}>Service Catalog & Enrollment (M01 & M02)</Text>
        </View>
        <TouchableOpacity
          style={styles.myServicesBtn}
          onPress={() => navigation.navigate('MyParticipations' as any)}
        >
          <MaterialCommunityIcons name="cog" size={16} color="#005953" />
          <Text style={styles.myServicesBtnText}>My Services</Text>
        </TouchableOpacity>
      </View>

      {/* Filter Tabs */}
      <View style={styles.tabsRow}>
        {[
          { key: 'ALL', label: 'All Services' },
          { key: 'TELECONSULT', label: 'Teleconsult' },
          { key: 'ON_CALL', label: 'Emergency On-Call' },
          { key: 'SECOND_OPINION', label: 'Second Opinion' },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tabChip, activeTab === tab.key && styles.tabChipActive]}
            onPress={() => setActiveTab(tab.key as any)}
          >
            <Text style={[styles.tabChipText, activeTab === tab.key && styles.tabChipTextActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Marketplace Banner */}
        <View style={styles.promoBanner}>
          <View style={styles.promoLeft}>
            <Text style={styles.promoTitle}>HanuONE Clinical Network</Text>
            <Text style={styles.promoDesc}>
              Enroll in specialized healthcare programs, provide on-demand consultations, and earn verified payouts directly to your bank.
            </Text>
          </View>
          <TouchableOpacity
            style={styles.inboxShortcutBtn}
            onPress={() => navigation.navigate('AssignmentInbox' as any)}
          >
            <MaterialCommunityIcons name="bell-ring" size={18} color="#FFFFFF" />
            <Text style={styles.inboxShortcutText}>Live Job Inbox →</Text>
          </TouchableOpacity>
        </View>

        {isLoading ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#005953" />
            <Text style={styles.loadingText}>Fetching available marketplace programs...</Text>
          </View>
        ) : (
          filteredServices.map((service) => (
            <View key={service.id} style={styles.serviceCard}>
              <View style={styles.cardHeaderRow}>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryBadgeText}>
                    {service.category.replace(/_/g, ' ')}
                  </Text>
                </View>
                {service.badge && (
                  <View style={styles.highlightBadge}>
                    <Text style={styles.highlightBadgeText}>{service.badge}</Text>
                  </View>
                )}
              </View>

              <Text style={styles.serviceTitle}>{service.title}</Text>
              <Text style={styles.serviceDesc}>{service.description}</Text>

              {/* Remuneration Box */}
              <View style={styles.compensationBox}>
                <MaterialCommunityIcons name="cash-multiple" size={20} color="#005953" />
                <View style={{ marginLeft: 10 }}>
                  <Text style={styles.compensationTitle}>{service.compensation_range}</Text>
                  <Text style={styles.compensationSub}>Rate Type: {service.rate_type.replace('_', ' ')}</Text>
                </View>
              </View>

              {/* Eligibility & Experience */}
              <View style={styles.eligibilityRow}>
                <View style={styles.eligibilityItem}>
                  <MaterialCommunityIcons name="clock-outline" size={14} color="#64748B" />
                  <Text style={styles.eligibilityText}>Min {service.min_experience_years}+ Yrs Exp.</Text>
                </View>
                <View style={styles.eligibilityItem}>
                  <MaterialCommunityIcons name="star" size={14} color="#D97706" />
                  <Text style={styles.eligibilityText}>{service.rating || '4.9'} Rating</Text>
                </View>
              </View>

              {/* Action Button */}
              {service.is_enrolled ? (
                <View style={styles.enrolledActionRow}>
                  <View style={styles.activePill}>
                    <MaterialCommunityIcons name="check-circle" size={16} color="#00A884" />
                    <Text style={styles.activePillText}>Enrolled & Active</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.configBtn}
                    onPress={() => navigation.navigate('MyParticipations' as any)}
                  >
                    <Text style={styles.configBtnText}>Configure Rates</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <TouchableOpacity
                  style={styles.applyBtn}
                  onPress={() => handleApply(service)}
                >
                  <Text style={styles.applyBtnText}>Apply & Enroll</Text>
                </TouchableOpacity>
              )}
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
  myServicesBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F7F5',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  myServicesBtnText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#005953',
  },
  tabsRow: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    gap: 8,
  },
  tabChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
  },
  tabChipActive: {
    backgroundColor: '#005953',
  },
  tabChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  tabChipTextActive: {
    color: '#FFFFFF',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 60,
  },
  promoBanner: {
    backgroundColor: '#005953',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },
  promoLeft: {
    marginBottom: 12,
  },
  promoTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  promoDesc: {
    fontSize: 11,
    color: '#E6F7F5',
    marginTop: 4,
    lineHeight: 16,
  },
  inboxShortcutBtn: {
    backgroundColor: '#00A884',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    gap: 6,
  },
  inboxShortcutText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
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
  serviceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 14,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  categoryBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#475569',
  },
  highlightBadge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  highlightBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#92400E',
  },
  serviceTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 4,
  },
  serviceDesc: {
    fontSize: 12,
    color: '#475569',
    lineHeight: 17,
    marginBottom: 12,
  },
  compensationBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F7F5',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  compensationTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#005953',
  },
  compensationSub: {
    fontSize: 10,
    color: '#005953',
    marginTop: 1,
  },
  eligibilityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 12,
  },
  eligibilityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  eligibilityText: {
    fontSize: 11,
    color: '#64748B',
  },
  applyBtn: {
    backgroundColor: '#005953',
    height: 42,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  applyBtnText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  enrolledActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  activePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  activePillText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#00A884',
  },
  configBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  configBtnText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#334155',
  },
});

export default MarketplaceCatalogScreen;
