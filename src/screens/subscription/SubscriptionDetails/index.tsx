import React, { useEffect } from 'react';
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
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { setSubscription } from '../../../store/subscription/subscriptionSlice';
import { apiClient } from '../../../api/client/apiClient';
import { styles } from './SubscriptionDetails.styles';

interface SubscriptionDetailsScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
}

export const SubscriptionDetailsScreen: React.FC<
  SubscriptionDetailsScreenProps
> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const subscription = useAppSelector((state) => state.subscription.details);

  useEffect(() => {
    const fetchSubscription = async () => {
      try {
        const response = await apiClient.get('/doctor/subscription');
        if (response.data && response.data.subscription) {
          dispatch(setSubscription(response.data.subscription));
        }
      } catch (err) {
        console.warn('[SubscriptionDetails] Failed to load subscription:', err);
      }
    };
    fetchSubscription();
  }, [dispatch]);

  const { planName, status, renewalDate, usage, features, invoices } = subscription;

  const calculateProgress = (val: number, max: number) => {
    if (!max) return 0;
    return Math.min(Math.round((val / max) * 100), 100);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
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
        <Text style={styles.headerTitle}>My Subscription</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Active Plan Card */}
        <View style={styles.planCard}>
          <View style={styles.planHeaderRow}>
            <View style={styles.planIdentity}>
              <View style={styles.planIconBox}>
                <MaterialCommunityIcons
                  name="crown"
                  size={24}
                  color={colors.primary}
                />
              </View>
              <View>
                <Text style={styles.planName}>{planName}</Text>
                <Text style={{ color: colors.textSecondary, fontSize: 13, marginTop: 2 }}>
                  Doctor CRM Entitlement
                </Text>
              </View>
            </View>

            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>{status}</Text>
            </View>
          </View>

          <View style={styles.billingDateRow}>
            <View>
              <Text style={styles.billingLabel}>Next billing date</Text>
              <Text style={styles.billingValue}>{renewalDate}</Text>
            </View>
            <Pressable
              style={styles.managePlanButton}
              onPress={() => navigation.navigate('CRMPlanSelection')}>
              <Text style={styles.managePlanText}>Manage Plan</Text>
            </Pressable>
          </View>
        </View>

        {/* Usage Meters */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Usage (Current Cycle)</Text>

          {/* Patients */}
          <View style={styles.usageRow}>
            <View style={styles.usageLabelRow}>
              <Text style={styles.usageLabel}>Patients</Text>
              <Text style={styles.usageValue}>
                {usage.patients} / {usage.maxPatients}
              </Text>
            </View>
            <View style={styles.progressBarTrack}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${calculateProgress(usage.patients, usage.maxPatients)}%` },
                ]}
              />
            </View>
          </View>

          {/* Cloud Storage */}
          <View style={styles.usageRow}>
            <View style={styles.usageLabelRow}>
              <Text style={styles.usageLabel}>Storage</Text>
              <Text style={styles.usageValue}>
                {usage.storageGb} GB / {usage.maxStorageGb} GB
              </Text>
            </View>
            <View style={styles.progressBarTrack}>
              <View
                style={[
                  styles.progressBarFill,
                  {
                    width: `${calculateProgress(usage.storageGb, usage.maxStorageGb)}%`,
                    backgroundColor: colors.secondary,
                  },
                ]}
              />
            </View>
          </View>

          {/* Practice Locations */}
          <View style={styles.usageRow}>
            <View style={styles.usageLabelRow}>
              <Text style={styles.usageLabel}>Practice Locations</Text>
              <Text style={styles.usageValue}>
                {usage.locations} / {usage.maxLocations}
              </Text>
            </View>
            <View style={styles.progressBarTrack}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${calculateProgress(usage.locations, usage.maxLocations)}%` },
                ]}
              />
            </View>
          </View>

          {/* Team Members */}
          <View style={styles.usageRow}>
            <View style={styles.usageLabelRow}>
              <Text style={styles.usageLabel}>Team Members</Text>
              <Text style={styles.usageValue}>
                {usage.teamMembers} / {usage.maxTeamMembers}
              </Text>
            </View>
            <View style={styles.progressBarTrack}>
              <View
                style={[
                  styles.progressBarFill,
                  {
                    width: `${calculateProgress(usage.teamMembers, usage.maxTeamMembers)}%`,
                    backgroundColor: colors.secondary,
                  },
                ]}
              />
            </View>
          </View>
        </View>

        {/* Plan Features */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Plan Features</Text>
          {features.map((feat) => (
            <View key={feat} style={styles.featureItem}>
              <MaterialCommunityIcons
                name="check-circle"
                size={18}
                color={colors.primary}
              />
              <Text style={styles.featureText}>{feat}</Text>
            </View>
          ))}
        </View>

        {/* Recent Invoices */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Billing & Invoices</Text>
          {invoices.map((inv) => (
            <View key={inv.id} style={styles.invoiceCard}>
              <View style={styles.invoiceLeft}>
                <MaterialCommunityIcons
                  name="file-document-outline"
                  size={24}
                  color={colors.primary}
                />
                <View>
                  <Text style={styles.invoiceId}>{inv.id}</Text>
                  <Text style={styles.invoiceDate}>{inv.date} • {inv.planName}</Text>
                </View>
              </View>
              <View>
                <Text style={styles.invoiceAmount}>₹ {inv.amount}</Text>
                <View style={styles.invoicePaidPill}>
                  <Text style={styles.invoicePaidText}>{inv.status}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Upgrade Plan CTA */}
        <Pressable
          style={styles.upgradeButton}
          onPress={() => navigation.navigate('CRMPlanSelection')}
          accessibilityRole="button">
          <Text style={styles.upgradeButtonText}>Upgrade Plan</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SubscriptionDetailsScreen;
