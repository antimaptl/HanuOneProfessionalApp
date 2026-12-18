import React, { useState } from 'react';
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
  TextInput,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { submitPatientConsentDecision } from '../../../store/consentSimulation/consentSimulationSlice';
import { PatientConsentRequestItem } from '../../../api/patient/patientConsentApi';
import { RootStackParamList } from '../../../navigation/NavigationTypes';

type RouteParams = {
  PatientConsentReview: {
    request: PatientConsentRequestItem;
  };
};

export const PatientConsentReviewScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RouteParams, 'PatientConsentReview'>>();
  const dispatch = useAppDispatch();
  const { submittingDecision } = useAppSelector((state) => state.consentSimulation);

  const request = route.params?.request;

  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    request?.categories || ['Consultations & Clinical Notes', 'Prescriptions', 'Investigations & Reports']
  );
  const [durationDays, setDurationDays] = useState<number>(request?.duration_days || 7);
  const [patientNotes, setPatientNotes] = useState<string>('');

  if (!request) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>No request data provided</Text>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const toggleCategory = (cat: string) => {
    if (selectedCategories.includes(cat)) {
      if (selectedCategories.length === 1) {
        Alert.alert('Scope Required', 'You must approve at least one record category or deny the request.');
        return;
      }
      setSelectedCategories(selectedCategories.filter((c) => c !== cat));
    } else {
      setSelectedCategories([...selectedCategories, cat]);
    }
  };

  const handleApprove = async () => {
    const res = await dispatch(
      submitPatientConsentDecision({
        requestId: request.id,
        payload: {
          decision: 'APPROVED',
          approved_categories: selectedCategories,
          access_duration_days: durationDays,
          notes: patientNotes.trim() || 'Approved by patient during simulation test',
          verification_mode: 'IN_APP_BIOMETRIC',
        },
      })
    );

    if (submitPatientConsentDecision.fulfilled.match(res)) {
      Alert.alert(
        'Consent Approved! ✅',
        `Access granted to ${request.requesting_doctor.name} for ${durationDays} days. The doctor's screen (D23) is now unlocked for records viewing!`,
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } else {
      Alert.alert('Error', 'Failed to record consent approval.');
    }
  };

  const handleDeny = async () => {
    Alert.alert(
      'Decline Record Access?',
      `Are you sure you want to decline ${request.requesting_doctor.name}'s request? No records will be shared.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Decline Access',
          style: 'destructive',
          onPress: async () => {
            const res = await dispatch(
              submitPatientConsentDecision({
                requestId: request.id,
                payload: {
                  decision: 'DENIED',
                  notes: 'Declined by patient',
                },
              })
            );
            if (submitPatientConsentDecision.fulfilled.match(res)) {
              Alert.alert('Access Denied', 'Request marked as denied.', [
                { text: 'OK', onPress: () => navigation.goBack() },
              ]);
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
          <Text style={styles.headerSubtitle}>SCREEN P02 • PATIENT DECISION</Text>
          <Text style={styles.headerTitle}>Review Access Request</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Doctor Summary Card */}
        <View style={styles.doctorCard}>
          <View style={styles.avatar}>
            <MaterialCommunityIcons name="doctor" size={28} color="#005953" />
          </View>
          <View style={styles.doctorDetails}>
            <Text style={styles.doctorName}>{request.requesting_doctor.name}</Text>
            <Text style={styles.doctorSpecialty}>
              {request.requesting_doctor.specialty} • {request.requesting_doctor.clinic}
            </Text>
            <View style={styles.verifiedRow}>
              <MaterialCommunityIcons name="check-decagram" size={14} color="#00A884" />
              <Text style={styles.verifiedText}>Verified HanuONE Practitioner</Text>
            </View>
          </View>
        </View>

        {/* Clinical Purpose Card */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <MaterialCommunityIcons name="clipboard-text-outline" size={20} color="#005953" />
            <Text style={styles.sectionTitle}>Stated Clinical Purpose</Text>
          </View>
          <Text style={styles.purposeText}>{request.purpose}</Text>
          <Text style={styles.sourceText}>
            Source facility: <Text style={{ fontWeight: '700', color: '#0F172A' }}>{request.source_doctor.clinic}</Text>
          </Text>
        </View>

        {/* Granular Scope Selector */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <MaterialCommunityIcons name="format-list-checks" size={20} color="#005953" />
            <Text style={styles.sectionTitle}>Granular Scope Authorization</Text>
          </View>
          <Text style={styles.helperText}>
            Patient has full regulatory right to selectively approve or exclude specific health record categories:
          </Text>

          {request.categories.map((cat, idx) => {
            const isChecked = selectedCategories.includes(cat);
            return (
              <TouchableOpacity
                key={idx}
                style={[styles.categoryRow, isChecked && styles.categoryRowChecked]}
                onPress={() => toggleCategory(cat)}
              >
                <MaterialCommunityIcons
                  name={isChecked ? 'checkbox-marked' : 'checkbox-blank-outline'}
                  size={22}
                  color={isChecked ? '#005953' : '#94A3B8'}
                />
                <View style={styles.categoryInfo}>
                  <Text style={[styles.categoryTitle, isChecked && styles.categoryTitleChecked]}>
                    {cat}
                  </Text>
                  <Text style={styles.categorySub}>
                    {cat.includes('Prescription')
                      ? 'Historical and active medication regimens'
                      : cat.includes('Investigation')
                      ? 'Lab bloodwork and radiology imaging reports'
                      : 'Clinical episode notes and examination findings'}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Access Duration Presets */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <MaterialCommunityIcons name="timer-sand" size={20} color="#005953" />
            <Text style={styles.sectionTitle}>Access Duration</Text>
          </View>
          <View style={styles.durationPresets}>
            {[
              { days: 1, label: '24 Hours' },
              { days: 7, label: '7 Days' },
              { days: 30, label: '30 Days' },
            ].map((preset) => {
              const isActive = durationDays === preset.days;
              return (
                <TouchableOpacity
                  key={preset.days}
                  style={[styles.presetBtn, isActive && styles.presetBtnActive]}
                  onPress={() => setDurationDays(preset.days)}
                >
                  <Text style={[styles.presetBtnText, isActive && styles.presetBtnTextActive]}>
                    {preset.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Optional Notes */}
        <View style={styles.sectionCard}>
          <Text style={styles.fieldLabel}>Patient Notes / Instructions (Optional)</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Add note for doctor or clinical team..."
            placeholderTextColor="#94A3B8"
            value={patientNotes}
            onChangeText={setPatientNotes}
          />
        </View>

        {/* Legal Disclaimer */}
        <View style={styles.disclaimerBox}>
          <MaterialCommunityIcons name="shield-check" size={20} color="#00A884" />
          <Text style={styles.disclaimerText}>
            Under HanuONE Digital Consent Guidelines, granting access does NOT transfer ownership of records. Access expires automatically after {durationDays} days and can be revoked at any time.
          </Text>
        </View>
      </ScrollView>

      {/* Sticky Bottom Decision Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.denyButton}
          onPress={handleDeny}
          disabled={submittingDecision}
        >
          <Text style={styles.denyButtonText}>Deny Access</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.approveButton}
          onPress={handleApprove}
          disabled={submittingDecision}
        >
          {submittingDecision ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            <>
              <MaterialCommunityIcons name="fingerprint" size={20} color="#FFFFFF" />
              <Text style={styles.approveButtonText}>Grant Access</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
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
    paddingBottom: 100,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  errorText: {
    fontSize: 16,
    color: '#EF4444',
    marginBottom: 16,
  },
  backBtn: {
    backgroundColor: '#005953',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  backBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  doctorCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#E6F7F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  doctorDetails: {
    flex: 1,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  doctorSpecialty: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  verifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 4,
  },
  verifiedText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#00A884',
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  purposeText: {
    fontSize: 14,
    color: '#1E293B',
    fontWeight: '600',
    lineHeight: 20,
  },
  sourceText: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 6,
  },
  helperText: {
    fontSize: 12,
    color: '#64748B',
    lineHeight: 18,
    marginBottom: 12,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 8,
    gap: 12,
  },
  categoryRowChecked: {
    backgroundColor: '#F0FDFA',
    borderColor: '#99F6E4',
  },
  categoryInfo: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
  },
  categoryTitleChecked: {
    color: '#005953',
    fontWeight: '700',
  },
  categorySub: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
  },
  durationPresets: {
    flexDirection: 'row',
    gap: 10,
  },
  presetBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  presetBtnActive: {
    backgroundColor: '#005953',
    borderColor: '#005953',
  },
  presetBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  presetBtnTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 6,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: '#0F172A',
    backgroundColor: '#F8FAFC',
  },
  disclaimerBox: {
    flexDirection: 'row',
    backgroundColor: '#E6F7F5',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#99F6E4',
    gap: 10,
    alignItems: 'center',
  },
  disclaimerText: {
    flex: 1,
    fontSize: 11,
    color: '#004640',
    lineHeight: 16,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderColor: '#E2E8F0',
    padding: 16,
    flexDirection: 'row',
    gap: 12,
  },
  denyButton: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8FAFC',
  },
  denyButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#64748B',
  },
  approveButton: {
    flex: 2,
    backgroundColor: '#005953',
    paddingVertical: 13,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  approveButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

export default PatientConsentReviewScreen;
