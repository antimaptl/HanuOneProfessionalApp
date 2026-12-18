import React, { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  View,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { submitAccessRequest } from '../../../store/accessRequest/accessRequestSlice';
import { colors } from '../../../theme/colors';
import { styles } from './RequestAccess.styles';

const DOCTOR_AVATAR = require('../../../assets/images/doctors/doctor_welcome.png');

interface RequestAccessScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
  route?: {
    params?: {
      patientId?: string;
      patientName?: string;
      sourceDoctorName?: string;
    };
  };
}

interface RequestItemOption {
  id: string;
  label: string;
  checked: boolean;
}

const INITIAL_OPTIONS: RequestItemOption[] = [
  { id: '1', label: 'Consultations & Clinical Notes', checked: true },
  { id: '2', label: 'Prescriptions', checked: true },
  { id: '3', label: 'Investigations & Reports', checked: true },
  { id: '4', label: 'Admissions', checked: false },
  { id: '5', label: 'Procedures & Surgeries', checked: false },
];

const PURPOSES = [
  'Clinical Treatment',
  'Second Opinion',
  'Continuing Care',
  'Emergency Follow-up',
];

const DURATIONS = [
  { label: '24 Hours', days: 1 },
  { label: '7 Days', days: 7 },
  { label: '30 Days', days: 30 },
];

export const RequestAccessScreen: React.FC<RequestAccessScreenProps> = ({
  navigation,
  route,
}) => {
  const dispatch = useAppDispatch();
  const { submitting } = useAppSelector((state) => state.accessRequest);

  const patientName = route?.params?.patientName || 'Priya Sharma';
  const patientId = route?.params?.patientId || 'PAT-001245';

  const [sourceDoctorName, setSourceDoctorName] = useState(
    route?.params?.sourceDoctorName || 'Dr. Rohit Verma'
  );
  const [sourceDoctorClinic, setSourceDoctorClinic] = useState('Sharma Heart Care Clinic');
  const [options, setOptions] = useState<RequestItemOption[]>(INITIAL_OPTIONS);
  const [fromDate] = useState('01 Jan 2025');
  const [toDate] = useState('02 Oct 2026');
  const [selectedPurpose, setSelectedPurpose] = useState('Clinical Treatment');
  const [selectedDays, setSelectedDays] = useState(7);
  const [clinicalNotes, setClinicalNotes] = useState(
    'Patient presenting for routine hypertension and lifestyle care. Requesting previous ECG and cardiology consultation notes.'
  );
  const [complianceAccepted, setComplianceAccepted] = useState(true);

  const toggleOption = (id: string) => {
    setOptions((prev) =>
      prev.map((opt) => (opt.id === id ? { ...opt, checked: !opt.checked } : opt))
    );
  };

  const handleSendRequest = async () => {
    const selectedCategories = options.filter((o) => o.checked).map((o) => o.label);

    if (selectedCategories.length === 0) {
      Alert.alert(
        'Selection Required',
        'Please select at least one record category to request.'
      );
      return;
    }

    if (!complianceAccepted) {
      Alert.alert(
        'Compliance Confirmation Required',
        'You must acknowledge the permitted-use terms before requesting external records.'
      );
      return;
    }

    if (!sourceDoctorName.trim()) {
      Alert.alert('Source Doctor Required', 'Please provide the name of the external physician.');
      return;
    }

    const payload = {
      patient_id: patientId,
      source_doctor_name: sourceDoctorName.trim(),
      source_doctor_clinic: sourceDoctorClinic.trim(),
      record_categories: selectedCategories,
      date_from: fromDate,
      date_to: toDate,
      purpose: selectedPurpose,
      expiry_days: selectedDays,
      permitted_use_accepted: true,
      notes: clinicalNotes.trim(),
    };

    const result = await dispatch(submitAccessRequest(payload));

    if (submitAccessRequest.fulfilled.match(result)) {
      const createdId = result.payload.data.request_id;
      navigation.navigate('ConsentStatus', {
        patientName,
        patientId,
        requestId: createdId,
      });
    } else {
      Alert.alert(
        'Request Error',
        (result.payload as string) || 'Could not submit access request. Please try again.'
      );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Back">
          <MaterialCommunityIcons
            name="chevron-left"
            size={28}
            color={colors.textBrandHigh}
          />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Request Cross-Doctor Access</Text>
        <Text style={styles.subtitle}>
          Request a bounded scope of another physician's clinical records with
          patient consent.
        </Text>

        {/* Patient Mini Card */}
        <View style={styles.patientCard}>
          <View style={styles.avatarWrapper}>
            <Image source={DOCTOR_AVATAR} style={styles.avatarImage} />
          </View>
          <View>
            <Text style={styles.patientCardName}>{patientName}</Text>
            <Text style={styles.patientCardId}>{patientId}</Text>
            <Text style={styles.patientCardDemo}>32 Years • Female</Text>
          </View>
        </View>

        {/* Source Doctor & Facility Section */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>External Physician Name *</Text>
          <TextInput
            style={styles.textInput}
            value={sourceDoctorName}
            onChangeText={setSourceDoctorName}
            placeholder="e.g. Dr. Rohit Verma"
            placeholderTextColor={colors.textMuted}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Clinic / Hospital Name</Text>
          <TextInput
            style={styles.textInput}
            value={sourceDoctorClinic}
            onChangeText={setSourceDoctorClinic}
            placeholder="e.g. Sharma Heart Care Clinic"
            placeholderTextColor={colors.textMuted}
          />
        </View>

        {/* Requested Information Checklist */}
        <Text style={styles.sectionTitle}>Requested Information Scope *</Text>
        <View style={styles.checkList}>
          {options.map((item) => (
            <Pressable
              key={item.id}
              style={styles.checkItemRow}
              onPress={() => toggleOption(item.id)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: item.checked }}>
              <View
                style={[
                  styles.checkboxSquare,
                  item.checked && styles.checkboxSquareChecked,
                ]}>
                {item.checked && (
                  <MaterialCommunityIcons
                    name="check"
                    size={15}
                    color={colors.white}
                  />
                )}
              </View>
              <Text style={styles.checkItemLabel}>{item.label}</Text>
            </Pressable>
          ))}
        </View>

        {/* Time Period */}
        <Text style={styles.sectionTitle}>Time Period Range</Text>
        <View style={styles.dateRow}>
          <View style={styles.dateCol}>
            <Text style={styles.dateLabel}>From Date</Text>
            <View style={styles.datePill}>
              <Text style={styles.dateText}>{fromDate}</Text>
              <MaterialCommunityIcons
                name="calendar-blank-outline"
                size={16}
                color={colors.textMuted}
              />
            </View>
          </View>

          <View style={styles.dateCol}>
            <Text style={styles.dateLabel}>To Date</Text>
            <View style={styles.datePill}>
              <Text style={styles.dateText}>{toDate}</Text>
              <MaterialCommunityIcons
                name="calendar-blank-outline"
                size={16}
                color={colors.textMuted}
              />
            </View>
          </View>
        </View>

        {/* Access Duration / Expiry Presets */}
        <Text style={styles.sectionTitle}>Access Duration Window *</Text>
        <View style={styles.durationRow}>
          {DURATIONS.map((d) => (
            <Pressable
              key={d.days}
              style={[
                styles.durationPill,
                selectedDays === d.days && styles.durationPillActive,
              ]}
              onPress={() => setSelectedDays(d.days)}>
              <Text
                style={[
                  styles.durationPillText,
                  selectedDays === d.days && styles.durationPillTextActive,
                ]}>
                {d.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Clinical Purpose Selector */}
        <View style={styles.purposeGroup}>
          <Text style={styles.purposeLabel}>Clinical Purpose *</Text>
          <View style={styles.purposePillsRow}>
            {PURPOSES.map((p) => (
              <Pressable
                key={p}
                style={[
                  styles.purposePill,
                  selectedPurpose === p && styles.purposePillActive,
                ]}
                onPress={() => setSelectedPurpose(p)}>
                <Text
                  style={[
                    styles.purposePillText,
                    selectedPurpose === p && styles.purposePillTextActive,
                  ]}>
                  {p}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Clinical Necessity Notes */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Clinical Necessity / Justification</Text>
          <TextInput
            style={[styles.textInput, styles.textArea]}
            value={clinicalNotes}
            onChangeText={setClinicalNotes}
            multiline
            numberOfLines={3}
            placeholder="State clinical reason for requesting previous records..."
            placeholderTextColor={colors.textMuted}
          />
        </View>

        {/* Regulatory & Compliance Permitted-Use Checkbox */}
        <Pressable
          style={styles.complianceCard}
          onPress={() => setComplianceAccepted(!complianceAccepted)}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: complianceAccepted }}>
          <View
            style={[
              styles.complianceCheckbox,
              complianceAccepted && styles.complianceCheckboxChecked,
            ]}>
            {complianceAccepted && (
              <MaterialCommunityIcons name="check" size={15} color={colors.white} />
            )}
          </View>
          <Text style={styles.complianceText}>
            <Text style={styles.complianceHighlight}>Clinical Permitted-Use Acknowledgment: </Text>
            I confirm that access to these external records is strictly necessary for active clinical diagnosis and care of this patient in compliance with HanuONE Patient Consent Policies.
          </Text>
        </Pressable>

        {/* Notice Banner */}
        <View style={styles.noticeBanner}>
          <MaterialCommunityIcons
            name="shield-check-outline"
            size={18}
            color={colors.info}
          />
          <Text style={styles.noticeText}>
            This request requires two-party verification: patient consent on their HanuONE app and source physician record release.
          </Text>
        </View>
      </ScrollView>

      {/* Footer Button */}
      <View style={styles.footer}>
        <Pressable
          style={[
            styles.sendRequestButton,
            submitting && styles.sendRequestButtonDisabled,
          ]}
          disabled={submitting}
          onPress={handleSendRequest}
          accessibilityRole="button"
          accessibilityLabel="Send Access Request">
          {submitting ? (
            <ActivityIndicator size="small" color={colors.white} />
          ) : (
            <>
              <Text style={styles.sendRequestButtonText}>Dispatch Access Request</Text>
              <MaterialCommunityIcons
                name="arrow-right"
                size={20}
                color={colors.white}
              />
            </>
          )}
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default RequestAccessScreen;
