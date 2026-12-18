import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  fetchActiveConsents,
  revokeConsentAction,
} from '../../../store/consentSimulation/consentSimulationSlice';
import { RootStackParamList } from '../../../navigation/NavigationTypes';

export const PatientConsentHistoryScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useAppDispatch();
  const { activeConsents, loading, revoking } = useAppSelector(
    (state) => state.consentSimulation
  );

  const [revokedList, setRevokedList] = useState<any[]>([
    {
      consent_id: 'CNS-2026-621',
      doctor_name: 'Dr. Suresh Iyer',
      clinic: 'Metro Neuro Centre',
      categories: ['Consultations & Clinical Notes'],
      granted_on: '2026-06-10',
      revoked_on: '2026-06-18',
      reason: 'Course of treatment completed',
      status: 'REVOKED',
    },
  ]);

  useEffect(() => {
    dispatch(fetchActiveConsents());
  }, [dispatch]);

  const onRefresh = () => {
    dispatch(fetchActiveConsents());
  };

  const handleRevoke = (consentId: string, doctorName: string) => {
    Alert.alert(
      'Revoke Permission?',
      `Are you sure you want to immediately revoke ${doctorName}'s access to your medical records? They will no longer be able to view these files.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Yes, Revoke Access',
          style: 'destructive',
          onPress: async () => {
            const res = await dispatch(
              revokeConsentAction({
                consentId,
                reason: 'Patient manually revoked permission from consent history.',
              })
            );
            if (revokeConsentAction.fulfilled.match(res)) {
              setRevokedList((prev) => [
                {
                  consent_id: consentId,
                  doctor_name: doctorName,
                  clinic: 'Clinic Access Revoked',
                  categories: ['Access Terminated'],
                  granted_on: '2026-09-01',
                  revoked_on: new Date().toISOString().split('T')[0],
                  reason: 'Revoked by patient',
                  status: 'REVOKED',
                },
                ...prev,
              ]);
              Alert.alert(
                'Access Revoked ✅',
                `${doctorName}'s permissions have been terminated immediately per regulatory guidelines.`
              );
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerSubtitle}>SCREEN P03 • AUDIT TRAIL</Text>
          <Text style={styles.headerTitle}>Consent History & Revocation</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={onRefresh} colors={['#005953']} />}
      >
        {/* Compliance Note */}
        <View style={styles.infoBanner}>
          <MaterialCommunityIcons name="shield-lock" size={22} color="#005953" />
          <View style={styles.infoTextContainer}>
            <Text style={styles.infoTitle}>Patient Autonomy Guarantee</Text>
            <Text style={styles.infoDesc}>
              You have the unconditional right to revoke any medical professional’s access at any time. Revocation takes effect immediately across all platforms.
            </Text>
          </View>
        </View>

        {/* Section: Live Permissions */}
        <Text style={styles.sectionHeader}>Active Permissions ({activeConsents.length})</Text>
        {activeConsents.length === 0 ? (
          <View style={styles.emptyCard}>
            <MaterialCommunityIcons name="check-circle-outline" size={36} color="#00A884" />
            <Text style={styles.emptyCardTitle}>No Doctors Currently Have Access</Text>
            <Text style={styles.emptyCardDesc}>
              All past permissions have concluded or been revoked.
            </Text>
          </View>
        ) : (
          activeConsents.map((consent) => (
            <View key={consent.consent_id} style={styles.consentCard}>
              <View style={styles.cardTopRow}>
                <View style={styles.doctorAvatar}>
                  <MaterialCommunityIcons name="doctor" size={24} color="#005953" />
                </View>
                <View style={styles.doctorInfo}>
                  <Text style={styles.doctorName}>{consent.doctor_name}</Text>
                  <Text style={styles.doctorClinic}>{consent.clinic}</Text>
                </View>
                <View style={styles.liveBadge}>
                  <Text style={styles.liveBadgeText}>ACTIVE</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <Text style={styles.scopeLabel}>Authorized Categories:</Text>
              <View style={styles.categoriesRow}>
                {consent.categories.map((cat, i) => (
                  <View key={i} style={styles.catChip}>
                    <Text style={styles.catChipText}>{cat}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.metaRow}>
                <Text style={styles.metaText}>Granted: {consent.granted_on}</Text>
                <Text style={[styles.metaText, { color: '#005953', fontWeight: '700' }]}>
                  Valid Until: {consent.valid_until}
                </Text>
              </View>

              <TouchableOpacity
                style={styles.revokeButton}
                onPress={() => handleRevoke(consent.consent_id, consent.doctor_name)}
                disabled={revoking}
              >
                {revoking ? (
                  <ActivityIndicator size="small" color="#EF4444" />
                ) : (
                  <>
                    <MaterialCommunityIcons name="cancel" size={16} color="#EF4444" />
                    <Text style={styles.revokeButtonText}>Revoke Access Now</Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          ))
        )}

        {/* Section: Historical / Revoked Consents */}
        <Text style={[styles.sectionHeader, { marginTop: 24 }]}>
          Revoked & Expired Consents ({revokedList.length})
        </Text>
        {revokedList.map((item) => (
          <View key={item.consent_id} style={[styles.consentCard, styles.historyCard]}>
            <View style={styles.cardTopRow}>
              <View style={[styles.doctorAvatar, { backgroundColor: '#F1F5F9' }]}>
                <MaterialCommunityIcons name="history" size={24} color="#64748B" />
              </View>
              <View style={styles.doctorInfo}>
                <Text style={[styles.doctorName, { color: '#64748B' }]}>{item.doctor_name}</Text>
                <Text style={styles.doctorClinic}>{item.clinic}</Text>
              </View>
              <View style={styles.revokedBadge}>
                <Text style={styles.revokedBadgeText}>REVOKED</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.metaRow}>
              <Text style={styles.metaText}>Granted: {item.granted_on}</Text>
              <Text style={[styles.metaText, { color: '#EF4444' }]}>
                Revoked: {item.revoked_on}
              </Text>
            </View>
            {item.reason ? (
              <Text style={styles.reasonText}>Reason: {item.reason}</Text>
            ) : null}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    backgroundColor: '#004640',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    padding: 8,
    marginRight: 8,
  },
  headerTitleContainer: {
    flex: 1,
  },
  headerSubtitle: {
    fontSize: 10,
    fontWeight: '800',
    color: '#A7F3D0',
    letterSpacing: 0.5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 2,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  infoBanner: {
    flexDirection: 'row',
    backgroundColor: '#E6F7F5',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#99F6E4',
    marginBottom: 18,
    gap: 12,
    alignItems: 'center',
  },
  infoTextContainer: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#005953',
  },
  infoDesc: {
    fontSize: 11,
    color: '#334155',
    marginTop: 2,
    lineHeight: 16,
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 10,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 12,
  },
  emptyCardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
    marginTop: 10,
  },
  emptyCardDesc: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 4,
  },
  consentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  historyCard: {
    backgroundColor: '#F8FAFC',
    opacity: 0.85,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  doctorAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E6F7F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  doctorInfo: {
    flex: 1,
  },
  doctorName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  doctorClinic: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  liveBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  liveBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#16A34A',
  },
  revokedBadge: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  revokedBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#EF4444',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 12,
  },
  scopeLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 6,
  },
  categoriesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 10,
  },
  catChip: {
    backgroundColor: '#F0FDFA',
    borderWidth: 1,
    borderColor: '#CCFBF1',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  catChipText: {
    fontSize: 11,
    color: '#005953',
    fontWeight: '600',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  metaText: {
    fontSize: 11,
    color: '#64748B',
  },
  revokeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FCA5A5',
    backgroundColor: '#FEF2F2',
    paddingVertical: 9,
    borderRadius: 8,
    gap: 6,
  },
  revokeButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#EF4444',
  },
  reasonText: {
    fontSize: 11,
    color: '#94A3B8',
    fontStyle: 'italic',
    marginTop: 4,
  },
});

export default PatientConsentHistoryScreen;
