import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../theme/colors';
import theme from '../../../theme/theme';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { addPatient, Patient } from '../../../store/patient/patientSlice';
import { apiClient } from '../../../api/client/apiClient';
import { patientsApi } from '../../../api/physician/patientsApi';
import { styles } from './AddPatient.styles';

interface AddPatientScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
}

type ModeType = 'Invite Existing' | 'Create New';
type GenderType = 'Male' | 'Female' | 'Other';
type RelationshipType = 'Self' | 'Guardian / Parent' | 'Spouse' | 'Child' | 'Other Relative';

const RELATIONSHIP_OPTIONS: RelationshipType[] = [
  'Self',
  'Guardian / Parent',
  'Spouse',
  'Child',
  'Other Relative',
];

export const AddPatientScreen: React.FC<AddPatientScreenProps> = ({
  navigation,
}) => {
  const dispatch = useAppDispatch();
  const doctor = useAppSelector((state) => state.auth.doctor);
  const doctorName = doctor?.fullName || 'Dr. Mohammed Kaif';

  const [mode, setMode] = useState<ModeType>('Invite Existing');
  const [mobile, setMobile] = useState('98245 67231');
  const [fullName, setFullName] = useState('Priya Sharma');
  const [dob, setDob] = useState('14 Mar 1994');
  const [gender, setGender] = useState<GenderType>('Female');
  const [sendSms, setSendSms] = useState(true);
  const [relationship, setRelationship] = useState<RelationshipType>('Self');
  const [showRelPicker, setShowRelPicker] = useState(false);
  const [loading, setLoading] = useState(false);

  const inviteMessage = `You are invited to join HanuONE to access your medical records and communicate with ${doctorName}.`;

  const handleSubmit = async () => {
    if (!mobile.trim() || !fullName.trim()) {
      Alert.alert('Required Fields', 'Please enter both the patient mobile number and full name.');
      return;
    }

    setLoading(true);

    try {
      const generatedId = `PAT-${Math.floor(100000 + Math.random() * 900000)}`;
      const cleanMobile = `+91 ${mobile.trim()}`;

      // Call API (canonical physician patients link / invite endpoint)
      const nameParts = fullName.trim().split(' ');
      const firstName = nameParts[0] || '';
      const lastName = nameParts.slice(1).join(' ') || '';

      await patientsApi.linkOrInvitePatient({
        invite: {
          first_name: firstName,
          last_name: lastName,
          mobile: mobile.trim(),
          gender: gender.toUpperCase() as any,
          consent_captured: true,
        },
      });

      const newPatient: Patient = {
        id: generatedId,
        fullName: fullName.trim(),
        age: 32,
        gender,
        mobile: cleanMobile,
        email: `${fullName.trim().toLowerCase().replace(/\s+/g, '.')}@email.com`,
        dob,
        bloodGroup: 'B+',
        status: 'Follow-up Due',
        hasConsent: false,
        primaryDoctor: doctorName,
        lastVisit: 'Today',
        relationshipType: relationship,
        invitedViaSms: sendSms,
      };

      // Add to Redux store
      dispatch(addPatient(newPatient));

      // Navigate to Patient Profile with created record
      navigation.navigate('PatientProfile', {
        patientId: newPatient.id,
        patientName: newPatient.fullName,
      });
    } catch (err) {
      console.warn('[AddPatient] Submission error:', err);
      Alert.alert('Error', 'Unable to complete invitation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTopRow}>
          <Pressable
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
            accessibilityRole="button"
            accessibilityLabel="Back">
            <MaterialCommunityIcons
              name="arrow-left"
              size={20}
              color="#0F172A"
            />
          </Pressable>
          <Text style={styles.headerTitle}>Add / Invite Patient</Text>
        </View>
        <Text style={styles.headerSubtitle}>
          Search first to avoid duplicate records.
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Segmented Mode Switcher */}
        <View style={styles.modeSwitcher}>
          <Pressable
            style={[
              styles.modeTab,
              mode === 'Invite Existing' && styles.modeTabActive,
            ]}
            onPress={() => setMode('Invite Existing')}
            accessibilityRole="button">
            <Text
              style={[
                styles.modeTabText,
                mode === 'Invite Existing' && styles.modeTabTextActive,
              ]}>
              Invite Existing
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.modeTab,
              mode === 'Create New' && styles.modeTabActive,
            ]}
            onPress={() => setMode('Create New')}
            accessibilityRole="button">
            <Text
              style={[
                styles.modeTabText,
                mode === 'Create New' && styles.modeTabTextActive,
              ]}>
              Create New
            </Text>
          </Pressable>
        </View>

        {/* Patient Mobile Number Field */}
        <View style={styles.fieldGroup}>
          <View style={styles.fieldLabelRow}>
            <Text style={styles.fieldLabel}>Patient's Mobile Number</Text>
            <Text style={styles.requiredAsterisk}> *</Text>
          </View>

          <View style={styles.phoneInputRow}>
            <View style={styles.countryCodeBox}>
              <Text style={styles.countryCodeText}>+91</Text>
              <MaterialCommunityIcons
                name="chevron-down"
                size={16}
                color="#64748B"
              />
            </View>

            <View style={styles.phoneInputBox}>
              <TextInput
                style={styles.phoneInput}
                placeholder="Enter 10-digit mobile number"
                placeholderTextColor="#94A3B8"
                keyboardType="phone-pad"
                value={mobile}
                onChangeText={setMobile}
              />
              <MaterialCommunityIcons
                name="magnify"
                size={20}
                color={colors.primary}
              />
            </View>
          </View>
        </View>

        {/* Full Name Field */}
        <View style={styles.fieldGroup}>
          <View style={styles.fieldLabelRow}>
            <Text style={styles.fieldLabel}>Full Name</Text>
            <Text style={styles.requiredAsterisk}> *</Text>
          </View>

          <View style={styles.textInputBox}>
            <TextInput
              style={styles.textInput}
              placeholder="e.g. Priya Sharma"
              placeholderTextColor="#94A3B8"
              value={fullName}
              onChangeText={setFullName}
            />
          </View>
        </View>

        {/* Date of Birth Field */}
        <View style={styles.fieldGroup}>
          <View style={styles.fieldLabelRow}>
            <Text style={styles.fieldLabel}>Date of Birth</Text>
          </View>

          <View style={styles.textInputBox}>
            <TextInput
              style={styles.textInput}
              placeholder="DD MMM YYYY (e.g. 14 Mar 1994)"
              placeholderTextColor="#94A3B8"
              value={dob}
              onChangeText={setDob}
            />
            <MaterialCommunityIcons
              name="calendar-blank-outline"
              size={20}
              color={colors.primary}
            />
          </View>
        </View>

        {/* Gender Segmented Chips */}
        <View style={styles.fieldGroup}>
          <View style={styles.fieldLabelRow}>
            <Text style={styles.fieldLabel}>Gender</Text>
            <Text style={styles.requiredAsterisk}> *</Text>
          </View>

          <View style={styles.genderRow}>
            {(['Male', 'Female', 'Other'] as GenderType[]).map((g) => {
              const isSelected = gender === g;
              return (
                <Pressable
                  key={g}
                  style={[
                    styles.genderChip,
                    isSelected && styles.genderChipActive,
                  ]}
                  onPress={() => setGender(g)}
                  accessibilityRole="button">
                  <Text
                    style={[
                      styles.genderChipText,
                      isSelected && styles.genderChipTextActive,
                    ]}>
                    {g}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Send Invitation Section */}
        <View style={styles.fieldGroup}>
          <Pressable
            style={styles.checkboxRow}
            onPress={() => setSendSms((prev) => !prev)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: sendSms }}>
            <View style={styles.checkboxSquare}>
              {sendSms && (
                <MaterialCommunityIcons
                  name="check"
                  size={16}
                  color={colors.white}
                />
              )}
            </View>
            <Text style={styles.checkboxText}>
              Send SMS invitation to patient
            </Text>
          </Pressable>

          {sendSms && (
            <View style={styles.smsPreviewCard}>
              <Text style={styles.smsPreviewText}>{inviteMessage}</Text>
              <Text style={styles.charCount}>
                {inviteMessage.length}/160
              </Text>
            </View>
          )}
        </View>

        {/* Relationship Type Dropdown */}
        <View style={styles.fieldGroup}>
          <View style={styles.fieldLabelRow}>
            <Text style={styles.fieldLabel}>Relationship Type</Text>
          </View>

          <Pressable
            style={styles.dropdownBox}
            onPress={() => setShowRelPicker((prev) => !prev)}
            accessibilityRole="button">
            <Text style={styles.dropdownText}>{relationship}</Text>
            <MaterialCommunityIcons
              name={showRelPicker ? 'chevron-up' : 'chevron-down'}
              size={20}
              color="#64748B"
            />
          </Pressable>

          {showRelPicker && (
            <View
              style={{
                backgroundColor: colors.white,
                borderRadius: 12,
                marginTop: 6,
                borderWidth: 1,
                borderColor: '#E2E8F0',
                overflow: 'hidden',
              }}>
              {RELATIONSHIP_OPTIONS.map((opt) => (
                <Pressable
                  key={opt}
                  style={{
                    paddingVertical: 10,
                    paddingHorizontal: 14,
                    backgroundColor:
                      relationship === opt ? '#F0FDFA' : colors.white,
                  }}
                  onPress={() => {
                    setRelationship(opt);
                    setShowRelPicker(false);
                  }}>
                  <Text
                    style={{
                      fontFamily: theme.fonts.family.medium,
                      fontSize: 13,
                      color:
                        relationship === opt ? colors.primary : '#0F172A',
                    }}>
                    {opt}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>

        {/* Blue Consent Callout Notice */}
        <View style={styles.consentCallout}>
          <View style={styles.consentIconCircle}>
            <MaterialCommunityIcons
              name="information"
              size={16}
              color="#2563EB"
            />
          </View>
          <Text style={styles.consentText}>
            An invitation does not grant access to the patient's complete
            medical history. Access is based on patient consent.
          </Text>
        </View>

        {/* Primary Action Button */}
        <Pressable
          style={[styles.submitBtn, loading && styles.submitBtnDisabled]}
          onPress={handleSubmit}
          disabled={loading}
          accessibilityRole="button">
          {loading ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <>
              <Text style={styles.submitBtnText}>
                {mode === 'Invite Existing'
                  ? 'Send Invitation'
                  : 'Create Patient Record'}
              </Text>
              <MaterialCommunityIcons
                name="arrow-right"
                size={18}
                color={colors.white}
              />
            </>
          )}
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AddPatientScreen;
