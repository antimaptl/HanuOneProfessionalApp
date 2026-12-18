import React, { useState } from 'react';
import {
  Alert,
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
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { setSelectedPlan as setReduxPlan, setBillingCycle as setReduxBillingCycle } from '../../../store/practice/practiceSlice';
import { apiClient } from '../../../api/client/apiClient';
import { subscriptionApi } from '../../../api/physician/subscriptionApi';
import { storageService } from '../../../services/storage/storageService';
import { styles } from './CRMPlanSelection.styles';

const DOCTOR_HERO = require('../../../assets/images/doctors/doctor_welcome.png');

interface CRMPlanSelectionScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
}

type PlanType = 'essential' | 'professional' | 'enterprise';
type BillingCycle = 'monthly' | 'yearly';

export const CRMPlanSelectionScreen: React.FC<CRMPlanSelectionScreenProps> = ({
  navigation,
}) => {
  const dispatch = useAppDispatch();
  const reduxPlanId = useAppSelector((state) => state.practice.selectedPlanId);
  const reduxCycle = useAppSelector((state) => state.practice.billingCycle);

  const [selectedPlan, setSelectedPlan] = useState<PlanType>(
    (reduxPlanId.replace('plan_', '') as PlanType) || 'professional'
  );
  const [billingCycle, setBillingCycle] = useState<BillingCycle>(reduxCycle || 'monthly');
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    setLoading(true);
    try {
      const planId = `plan_${selectedPlan}`;
      dispatch(setReduxPlan(planId));
      dispatch(setReduxBillingCycle(billingCycle));

      await subscriptionApi.subscribe({
        plan_code: selectedPlan.toUpperCase(),
        billing_cycle: billingCycle.toUpperCase() as 'MONTHLY' | 'YEARLY',
      });

      const currentState = (await storageService.getOnboardingState()) || {
        isCompleted: false,
        currentStep: 2,
      };
      await storageService.setOnboardingState({
        ...currentState,
        selectedPlanId: planId,
        currentStep: 3,
      });

      navigation.navigate('AddPracticeLocation');
    } catch (e: any) {
      console.warn('[CRMPlanSelection] Subscription error:', e);
      const msg = e.response?.data?.message || e.message || 'Failed to select subscription plan.';
      Alert.alert('Subscription Error', msg);
    } finally {
      setLoading(false);
    }
  };

  const handleSkip = () => {
    navigation.navigate('AddPracticeLocation');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />

      {/* Top Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Back">
          <MaterialCommunityIcons
            name="chevron-left"
            size={28}
            color={colors.textBrandHigh}
          />
        </Pressable>

        <Pressable
          onPress={handleSkip}
          style={styles.skipButton}
          accessibilityRole="button"
          accessibilityLabel="Skip">
          <Text style={styles.skipText}>Skip</Text>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroContainer}>
          <View style={styles.heroTextContainer}>
            <Text style={styles.title}>Choose Your{'\n'}CRM Plan</Text>
            <Text style={styles.subtitle}>
              Get powerful tools to manage your patients, consultations, and
              practice in one place.
            </Text>
          </View>

          <View style={styles.heroImageWrapper}>
            <Image source={DOCTOR_HERO} style={styles.heroImage} />
            <View style={styles.shieldBadge}>
              <MaterialCommunityIcons
                name="shield-check"
                size={18}
                color={colors.white}
              />
            </View>
            <View style={styles.crownBadge}>
              <MaterialCommunityIcons
                name="crown"
                size={16}
                color={colors.goldCrown}
              />
            </View>
          </View>
        </View>

        {/* Monthly / Yearly Toggle */}
        <View style={styles.billingToggleContainer}>
          <Pressable
            style={[
              styles.billingTab,
              billingCycle === 'monthly' && styles.billingTabActive,
            ]}
            onPress={() => setBillingCycle('monthly')}>
            <Text
              style={[
                styles.billingTabText,
                billingCycle === 'monthly' && styles.billingTabTextActive,
              ]}>
              Monthly
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.billingTab,
              billingCycle === 'yearly' && styles.billingTabActive,
            ]}
            onPress={() => setBillingCycle('yearly')}>
            <Text
              style={[
                styles.billingTabText,
                billingCycle === 'yearly' && styles.billingTabTextActive,
              ]}>
              Yearly
            </Text>
            <View style={styles.discountBadge}>
              <Text style={styles.discountBadgeText}>Save 20%</Text>
            </View>
          </Pressable>
        </View>

        {/* Plans List */}
        <View style={styles.plansList}>
          {/* 1. Essential Plan */}
          <Pressable
            style={[
              styles.planCard,
              selectedPlan === 'essential' && styles.planCardSelected,
            ]}
            onPress={() => setSelectedPlan('essential')}>
            <View style={styles.planHeader}>
              <View style={styles.planHeaderLeft}>
                <View
                  style={[
                    styles.planIconContainer,
                    { backgroundColor: colors.addGreenBg },
                  ]}>
                  <MaterialCommunityIcons
                    name="leaf"
                    size={22}
                    color={colors.leafGreen}
                  />
                </View>
                <View>
                  <Text style={styles.planTitle}>Essential</Text>
                  <Text style={styles.planSubtitle}>
                    Perfect for independent practitioners
                  </Text>
                </View>
              </View>

              <View style={styles.planHeaderRight}>
                <View style={styles.priceContainer}>
                  <Text style={styles.priceText}>
                    {billingCycle === 'monthly' ? '₹999' : '₹799'}
                  </Text>
                  <Text style={styles.priceUnit}>/month</Text>
                </View>
                {selectedPlan === 'essential' ? (
                  <View style={styles.radioSelected}>
                    <MaterialCommunityIcons
                      name="check"
                      size={14}
                      color={colors.white}
                    />
                  </View>
                ) : (
                  <View style={styles.radioUnselected} />
                )}
              </View>
            </View>

            <View style={styles.featureDivider} />

            <View style={styles.featuresList}>
              {[
                'Patient Management',
                'OPD Consultation',
                'Basic Clinical Notes',
                'Document Upload (1 GB)',
                '1 Practice Location',
              ].map(feat => (
                <View key={feat} style={styles.featureItem}>
                  <MaterialCommunityIcons
                    name="check"
                    size={15}
                    color={colors.primaryLight}
                    style={styles.featureIcon}
                  />
                  <Text style={styles.featureText}>{feat}</Text>
                </View>
              ))}
            </View>
          </Pressable>

          {/* 2. Professional Plan (Selected by default) */}
          <Pressable
            style={[
              styles.planCard,
              selectedPlan === 'professional' && styles.planCardSelected,
            ]}
            onPress={() => setSelectedPlan('professional')}>
            <View style={styles.planHeader}>
              <View style={styles.planHeaderLeft}>
                <View
                  style={[
                    styles.planIconContainer,
                    { backgroundColor: colors.warningLight },
                  ]}>
                  <MaterialCommunityIcons
                    name="crown"
                    size={22}
                    color={colors.goldCrown}
                  />
                </View>
                <View>
                  <View style={styles.planTitleRow}>
                    <Text style={styles.planTitle}>Professional</Text>
                    <View style={styles.popularBadge}>
                      <Text style={styles.popularBadgeText}>Most Popular</Text>
                    </View>
                  </View>
                  <Text style={styles.planSubtitle}>
                    For growing practices
                  </Text>
                </View>
              </View>

              <View style={styles.planHeaderRight}>
                <View style={styles.priceContainer}>
                  <Text style={styles.priceText}>
                    {billingCycle === 'monthly' ? '₹1,999' : '₹1,599'}
                  </Text>
                  <Text style={styles.priceUnit}>/month</Text>
                </View>
                {selectedPlan === 'professional' ? (
                  <View style={styles.radioSelected}>
                    <MaterialCommunityIcons
                      name="check"
                      size={14}
                      color={colors.white}
                    />
                  </View>
                ) : (
                  <View style={styles.radioUnselected} />
                )}
              </View>
            </View>

            <View style={styles.featureDivider} />

            <View style={styles.featuresList}>
              {[
                'Everything in Essential',
                'Admissions & Rounds',
                'Care Team Management',
                'AI Document Assistance',
                'Multiple Practice Locations',
                'Priority Support',
              ].map(feat => (
                <View key={feat} style={styles.featureItem}>
                  <MaterialCommunityIcons
                    name="check"
                    size={15}
                    color={colors.primaryLight}
                    style={styles.featureIcon}
                  />
                  <Text style={styles.featureText}>{feat}</Text>
                </View>
              ))}
            </View>
          </Pressable>

          {/* 3. Enterprise Plan */}
          <Pressable
            style={[
              styles.planCard,
              selectedPlan === 'enterprise' && styles.planCardSelected,
            ]}
            onPress={() => setSelectedPlan('enterprise')}>
            <View style={styles.planHeader}>
              <View style={styles.planHeaderLeft}>
                <View
                  style={[
                    styles.planIconContainer,
                    { backgroundColor: colors.infoLight },
                  ]}>
                  <MaterialCommunityIcons
                    name="domain"
                    size={22}
                    color={colors.blueBuilding}
                  />
                </View>
                <View>
                  <Text style={styles.planTitle}>Enterprise</Text>
                  <Text style={styles.planSubtitle}>
                    For multi-location practices
                  </Text>
                </View>
              </View>

              <View style={styles.planHeaderRight}>
                <View style={styles.priceContainer}>
                  <Text style={styles.priceText}>
                    {billingCycle === 'monthly' ? '₹3,999' : '₹3,199'}
                  </Text>
                  <Text style={styles.priceUnit}>/month</Text>
                </View>
                {selectedPlan === 'enterprise' ? (
                  <View style={styles.radioSelected}>
                    <MaterialCommunityIcons
                      name="check"
                      size={14}
                      color={colors.white}
                    />
                  </View>
                ) : (
                  <View style={styles.radioUnselected} />
                )}
              </View>
            </View>

            <View style={styles.featureDivider} />

            <View style={styles.featuresList}>
              {[
                'Everything in Professional',
                'Advanced Analytics',
                'Custom Workflows',
                'Dedicated Support Manager',
              ].map(feat => (
                <View key={feat} style={styles.featureItem}>
                  <MaterialCommunityIcons
                    name="check"
                    size={15}
                    color={colors.primaryLight}
                    style={styles.featureIcon}
                  />
                  <Text style={styles.featureText}>{feat}</Text>
                </View>
              ))}
            </View>
          </Pressable>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Pressable
          style={styles.continueButton}
          onPress={handleContinue}
          accessibilityRole="button"
          accessibilityLabel="Continue">
          <Text style={styles.continueButtonText}>Continue</Text>
          <MaterialCommunityIcons
            name="arrow-right"
            size={20}
            color={colors.white}
          />
        </Pressable>

        <View style={styles.trustBadge}>
          <MaterialCommunityIcons
            name="lock-outline"
            size={13}
            color={colors.textMuted}
          />
          <Text style={styles.trustBadgeText}>
            Secure payment & easy upgrade anytime
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CRMPlanSelectionScreen;
