import React, { useState } from 'react';
import {
  Image,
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
import AppHeader from '../../../components/ui/Header/AppHeader';
import { styles } from './AdmitPatient.styles';

const PATIENT_AVATAR = require('../../../assets/images/patients/patient_rahul.jpg');

interface AdmitPatientScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
  route?: {
    params?: {
      patientId?: string;
      patientName?: string;
    };
  };
}

type TabType = 'Admission' | 'Medical History' | 'Reports' | 'Timeline';
type LocationType = 'Clinic' | 'Hospital' | 'Visiting Location';

export const AdmitPatientScreen: React.FC<AdmitPatientScreenProps> = ({
  navigation,
  route,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('Admission');
  const [locationType, setLocationType] = useState<LocationType>('Hospital');
  const [admissionDate, setAdmissionDate] = useState('02 Oct 2026');
  const [admissionTime, setAdmissionTime] = useState('10:30 AM');
  const [department, setDepartment] = useState('General Medicine');
  const [ward, setWard] = useState('General Ward');
  const [room, setRoom] = useState('304');
  const [bed, setBed] = useState('12');
  const [primaryDiagnosis, setPrimaryDiagnosis] = useState(
    'Acute respiratory infection',
  );
  const [admissionNote, setAdmissionNote] = useState(
    'Patient admitted for observation and IV antibiotics. Monitor vitals regularly.',
  );
  const [secondaryNote, setSecondaryNote] = useState(
    'IV fluids, and symptomatic treatment.',
  );

  const tabs: TabType[] = ['Admission', 'Medical History', 'Reports', 'Timeline'];

  const handleAdmit = () => {
    // Navigate to PatientRounds or show confirmation
    navigation.navigate('PatientRounds');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <AppHeader
        title="Admit Patient"
        showBack={true}
        onBackPress={() => navigation.goBack()}
        rightActions={
          <Pressable
            hitSlop={8}
            onPress={() => {}}
            accessibilityRole="button"
            accessibilityLabel="Admission history">
            <MaterialCommunityIcons
              name="clock-outline"
              size={22}
              color={colors.black}
            />
          </Pressable>
        }
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Patient Header Card */}
        <View style={styles.patientCard}>
          <Image source={PATIENT_AVATAR} style={styles.patientAvatar} />
          <View style={styles.patientInfoCol}>
            <Text style={styles.cardTitle}>Admit Patient</Text>
            <Text style={styles.patientName}>Rahul Sharma</Text>
            <Text style={styles.patientMeta}>34 Years • Male • HNU-92831</Text>
          </View>
          <Pressable
            style={styles.viewProfileBtn}
            onPress={() => navigation.navigate('PatientProfile', { patientId: 'HNU-92831' })}
            accessibilityRole="button">
            <Text style={styles.viewProfileText}>View Profile</Text>
          </Pressable>
        </View>

        {/* Sub-tabs Row */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tabsScrollView}
          contentContainerStyle={styles.tabsContent}>
          {tabs.map(tab => (
            <Pressable
              key={tab}
              style={[
                styles.tabPill,
                activeTab === tab && styles.tabPillActive,
              ]}
              onPress={() => setActiveTab(tab)}
              accessibilityRole="button">
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.tabTextActive,
                ]}>
                {tab}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Section 1: Location & Hospital */}
        <View style={styles.formCard}>
          <View style={styles.cardHeaderRow}>
            <View style={styles.cardIconBox}>
              <MaterialCommunityIcons
                name="hospital-building"
                size={18}
                color={colors.primary}
              />
            </View>
            <Text style={styles.cardHeaderTitle}>Location & Hospital</Text>
          </View>

          {/* Radio Row */}
          <View style={styles.radioRow}>
            {(['Clinic', 'Hospital', 'Visiting Location'] as LocationType[]).map(
              loc => (
                <Pressable
                  key={loc}
                  style={[
                    styles.radioOption,
                    locationType === loc && styles.radioOptionActive,
                  ]}
                  onPress={() => setLocationType(loc)}>
                  {locationType !== loc && <View style={styles.radioCircle} />}
                  <Text
                    style={[
                      styles.radioText,
                      locationType === loc && styles.radioTextActive,
                    ]}>
                    {loc}
                  </Text>
                </Pressable>
              ),
            )}
          </View>

          {/* Hospital Select Box */}
          <View style={styles.dropdownBox}>
            <View>
              <Text style={styles.dropdownTitle}>City Care Hospital</Text>
              <Text style={styles.dropdownSubtitle}>
                123, MG Road, Indore, Madhya Pradesh 452001
              </Text>
            </View>
            <MaterialCommunityIcons
              name="chevron-down"
              size={20}
              color={colors.textMuted}
            />
          </View>
        </View>

        {/* Section 2: Admission Details */}
        <View style={styles.formCard}>
          <View style={styles.cardHeaderRow}>
            <View style={styles.cardIconBox}>
              <MaterialCommunityIcons
                name="calendar-clock-outline"
                size={18}
                color={colors.primary}
              />
            </View>
            <Text style={styles.cardHeaderTitle}>Admission Details</Text>
          </View>

          {/* Admission Date & Time */}
          <Text style={styles.fieldLabel}>Admission Date & Time *</Text>
          <View style={styles.fieldRow}>
            <View style={[styles.inputBox, styles.halfField]}>
              <Text style={styles.inputText}>{admissionDate}</Text>
              <MaterialCommunityIcons
                name="calendar-outline"
                size={18}
                color={colors.textMuted}
              />
            </View>
            <View style={[styles.inputBox, styles.halfField]}>
              <Text style={styles.inputText}>{admissionTime}</Text>
              <MaterialCommunityIcons
                name="clock-outline"
                size={18}
                color={colors.textMuted}
              />
            </View>
          </View>

          {/* Department & Ward */}
          <View style={styles.fieldRow}>
            <View style={styles.halfField}>
              <Text style={styles.fieldLabel}>Department *</Text>
              <View style={styles.inputBox}>
                <Text style={styles.inputText}>{department}</Text>
                <MaterialCommunityIcons
                  name="chevron-down"
                  size={18}
                  color={colors.textMuted}
                />
              </View>
            </View>

            <View style={styles.halfField}>
              <Text style={styles.fieldLabel}>Ward *</Text>
              <View style={styles.inputBox}>
                <Text style={styles.inputText}>{ward}</Text>
                <MaterialCommunityIcons
                  name="chevron-down"
                  size={18}
                  color={colors.textMuted}
                />
              </View>
            </View>
          </View>

          {/* Room & Bed */}
          <View style={styles.fieldRow}>
            <View style={styles.halfField}>
              <Text style={styles.fieldLabel}>Room *</Text>
              <View style={styles.inputBox}>
                <TextInput
                  value={room}
                  onChangeText={setRoom}
                  style={styles.textInput}
                  placeholder="Room No"
                />
              </View>
            </View>

            <View style={styles.halfField}>
              <Text style={styles.fieldLabel}>Bed *</Text>
              <View style={styles.inputBox}>
                <TextInput
                  value={bed}
                  onChangeText={setBed}
                  style={styles.textInput}
                  placeholder="Bed No"
                />
              </View>
            </View>
          </View>
        </View>

        {/* Section 3: Clinical Information */}
        <View style={styles.formCard}>
          <View style={styles.cardHeaderRow}>
            <View style={styles.cardIconBox}>
              <MaterialCommunityIcons
                name="stethoscope"
                size={18}
                color={colors.primary}
              />
            </View>
            <Text style={styles.cardHeaderTitle}>Clinical Information</Text>
          </View>

          {/* Primary Diagnosis */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Primary Diagnosis *</Text>
            <View style={styles.inputBox}>
              <TextInput
                value={primaryDiagnosis}
                onChangeText={setPrimaryDiagnosis}
                style={styles.textInput}
                placeholder="Enter primary diagnosis"
              />
            </View>
          </View>

          {/* Admission Note */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Admission Note *</Text>
            <View style={styles.textAreaContainer}>
              <TextInput
                value={admissionNote}
                onChangeText={setAdmissionNote}
                multiline
                numberOfLines={3}
                style={styles.textArea}
                placeholder="Enter admission note"
              />
              <Text style={styles.counterText}>
                {admissionNote.length}/500
              </Text>
            </View>
          </View>

          {/* Secondary Note */}
          <View style={styles.fieldGroup}>
            <View style={styles.textAreaContainer}>
              <TextInput
                value={secondaryNote}
                onChangeText={setSecondaryNote}
                multiline
                numberOfLines={2}
                style={styles.textArea}
                placeholder="Additional notes"
              />
              <Text style={styles.counterText}>
                {secondaryNote.length}/500
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom CTA Button */}
      <View style={styles.bottomCtaContainer}>
        <Pressable
          style={styles.submitBtn}
          onPress={handleAdmit}
          accessibilityRole="button"
          accessibilityLabel="Admit Patient">
          <Text style={styles.submitBtnText}>Admit Patient</Text>
          <MaterialCommunityIcons
            name="arrow-right"
            size={18}
            color={colors.white}
          />
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default AdmitPatientScreen;
