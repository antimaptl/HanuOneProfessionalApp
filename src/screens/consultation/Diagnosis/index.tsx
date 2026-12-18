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
import {
  saveDiagnosesAndPlan,
  searchICD10,
} from '../../../store/consultation/consultationSlice';
import { ICD10Item } from '../../../api/physician/episodesApi';
import { RootStackParamList } from '../../../navigation/NavigationTypes';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteParams = {
  DiagnosisTreatment: {
    episodeId: string;
  };
};

const FOLLOW_UP_OPTIONS = [
  { days: 3, label: '3 Days' },
  { days: 7, label: '7 Days' },
  { days: 14, label: '14 Days' },
  { days: 30, label: '1 Month' },
];

export const DiagnosisScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProp<RouteParams, 'DiagnosisTreatment'>>();
  const dispatch = useAppDispatch();
  const { savingDiagnoses, searchingICD, icd10Results, activeEpisode } = useAppSelector(
    (state) => state.consultation
  );

  const episodeId = route.params?.episodeId || activeEpisode?.episode_id || 'EP-2026-8801';

  // ICD-10 search state
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);

  // Selected diagnoses
  const [primaryDiag, setPrimaryDiag] = useState<{
    icd10_code: string;
    name: string;
    type: 'PROVISIONAL' | 'FINAL';
  }>({
    icd10_code: 'I10',
    name: 'Essential (primary) hypertension',
    type: 'PROVISIONAL',
  });

  const [secondaryDiags, setSecondaryDiags] = useState<
    Array<{ icd10_code: string; name: string; type: 'DIFFERENTIAL' | 'SECONDARY' }>
  >([
    { icd10_code: 'R00.2', name: 'Palpitations', type: 'DIFFERENTIAL' },
  ]);

  // Clinical plans
  const [clinicalNotes, setClinicalNotes] = useState(
    'Patient presents with sporadic palpitations and elevated baseline blood pressure (128/82 mmHg). Normal cardiovascular rhythm without murmur.'
  );
  const [treatmentPlan, setTreatmentPlan] = useState(
    'Lifestyle modification, low sodium intake, ambulatory ECG monitoring. Consider low dose ACE-inhibitor if BP persists >130/85 mmHg.'
  );
  const [lifestyleAdvice, setLifestyleAdvice] = useState(
    'Low salt dietary pattern, avoid excessive caffeine, 30 min daily brisk walking.'
  );
  const [followUpDays, setFollowUpDays] = useState(14);

  const handleSearchICD = (text: string) => {
    setSearchQuery(text);
    if (text.trim().length >= 2) {
      dispatch(searchICD10(text.trim()));
      setShowSearchResults(true);
    } else {
      setShowSearchResults(false);
    }
  };

  const handleSelectICD = (item: ICD10Item) => {
    setSecondaryDiags([
      ...secondaryDiags,
      { icd10_code: item.code, name: item.description, type: 'SECONDARY' },
    ]);
    setSearchQuery('');
    setShowSearchResults(false);
  };

  const removeSecondaryDiag = (idx: number) => {
    setSecondaryDiags(secondaryDiags.filter((_, i) => i !== idx));
  };

  const handleSaveDiagnoses = async () => {
    const res = await dispatch(
      saveDiagnosesAndPlan({
        episodeId,
        payload: {
          primary_diagnosis: primaryDiag,
          secondary_diagnoses: secondaryDiags,
          clinical_notes: clinicalNotes,
          treatment_plan: treatmentPlan,
          lifestyle_advice: lifestyleAdvice,
          follow_up_days: followUpDays,
        },
      })
    );

    if (saveDiagnosesAndPlan.fulfilled.match(res)) {
      Alert.alert(
        'Diagnosis Codified ✅',
        'Clinical diagnosis and management plan recorded successfully.',
        [
          {
            text: 'Encounter Board',
            onPress: () =>
              navigation.navigate('OPDVisitDraft' as any, {
                episodeId,
              }),
          },
          {
            text: 'Build Prescription →',
            onPress: () =>
              navigation.navigate('PrescriptionScreen' as any, {
                episodeId,
              }),
          },
        ]
      );
    } else {
      Alert.alert('Save Failed', 'Could not record diagnosis.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerSubtitle}>SCREEN D27 • CLINICAL CODIFICATION</Text>
          <Text style={styles.headerTitle}>Diagnosis & Treatment Plan</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* ICD-10 Search Bar */}
        <View style={styles.searchSection}>
          <View style={styles.searchBar}>
            <MaterialCommunityIcons name="magnify" size={20} color="#64748B" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search ICD-10 Code or Description (e.g. I10, Chest pain)..."
              placeholderTextColor="#94A3B8"
              value={searchQuery}
              onChangeText={handleSearchICD}
            />
            {searchingICD && <ActivityIndicator size="small" color="#005953" />}
          </View>

          {/* Search Results Dropdown */}
          {showSearchResults && icd10Results.length > 0 && (
            <View style={styles.searchResultsBox}>
              {icd10Results.map((item) => (
                <TouchableOpacity
                  key={item.code}
                  style={styles.searchResultItem}
                  onPress={() => handleSelectICD(item)}
                >
                  <View style={styles.codeBadge}>
                    <Text style={styles.codeBadgeText}>{item.code}</Text>
                  </View>
                  <Text style={styles.resultDesc}>{item.description}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Primary Diagnosis Card */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="check-decagram" size={20} color="#005953" />
            <Text style={styles.sectionTitle}>Primary Diagnosis (ICD-10)</Text>
          </View>

          <View style={styles.primaryDiagCard}>
            <View style={styles.diagCodePill}>
              <Text style={styles.diagCodePillText}>{primaryDiag.icd10_code}</Text>
            </View>
            <View style={styles.diagDetails}>
              <Text style={styles.diagName}>{primaryDiag.name}</Text>
              <View style={styles.typeToggleRow}>
                <TouchableOpacity
                  style={[
                    styles.typeBtn,
                    primaryDiag.type === 'PROVISIONAL' && styles.typeBtnActive,
                  ]}
                  onPress={() => setPrimaryDiag({ ...primaryDiag, type: 'PROVISIONAL' })}
                >
                  <Text
                    style={[
                      styles.typeBtnText,
                      primaryDiag.type === 'PROVISIONAL' && styles.typeBtnTextActive,
                    ]}
                  >
                    Provisional
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.typeBtn,
                    primaryDiag.type === 'FINAL' && styles.typeBtnActive,
                  ]}
                  onPress={() => setPrimaryDiag({ ...primaryDiag, type: 'FINAL' })}
                >
                  <Text
                    style={[
                      styles.typeBtnText,
                      primaryDiag.type === 'FINAL' && styles.typeBtnTextActive,
                    ]}
                  >
                    Final
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* Secondary / Differential Diagnoses */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="format-list-bulleted-square" size={20} color="#005953" />
            <Text style={styles.sectionTitle}>Differential / Secondary Diagnoses</Text>
          </View>

          {secondaryDiags.map((item, idx) => (
            <View key={idx} style={styles.secondaryItem}>
              <View style={styles.secCodeBadge}>
                <Text style={styles.secCodeText}>{item.icd10_code}</Text>
              </View>
              <Text style={styles.secName}>{item.name}</Text>
              <View style={styles.secTypeBadge}>
                <Text style={styles.secTypeText}>{item.type}</Text>
              </View>
              <TouchableOpacity onPress={() => removeSecondaryDiag(idx)} style={styles.secRemove}>
                <MaterialCommunityIcons name="close" size={16} color="#94A3B8" />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Clinical Assessment Notes */}
        <View style={styles.sectionCard}>
          <Text style={styles.inputHeading}>Clinical Findings & Assessment Notes</Text>
          <TextInput
            style={styles.textArea}
            value={clinicalNotes}
            onChangeText={setClinicalNotes}
            multiline
          />
        </View>

        {/* Management & Treatment Plan */}
        <View style={styles.sectionCard}>
          <Text style={styles.inputHeading}>Clinical Management & Treatment Plan</Text>
          <TextInput
            style={styles.textArea}
            value={treatmentPlan}
            onChangeText={setTreatmentPlan}
            multiline
          />
        </View>

        {/* Lifestyle & Dietary Advice */}
        <View style={styles.sectionCard}>
          <Text style={styles.inputHeading}>Lifestyle, Diet & Activity Advice</Text>
          <TextInput
            style={styles.textArea}
            value={lifestyleAdvice}
            onChangeText={setLifestyleAdvice}
            multiline
          />
        </View>

        {/* Follow-up Timing */}
        <View style={styles.sectionCard}>
          <Text style={styles.inputHeading}>Recommended Follow-up Schedule</Text>
          <View style={styles.followUpRow}>
            {FOLLOW_UP_OPTIONS.map((opt) => {
              const isSelected = followUpDays === opt.days;
              return (
                <TouchableOpacity
                  key={opt.days}
                  style={[styles.followUpBtn, isSelected && styles.followUpBtnActive]}
                  onPress={() => setFollowUpDays(opt.days)}
                >
                  <Text style={[styles.followUpBtnText, isSelected && styles.followUpBtnTextActive]}>
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Actions */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.saveBtn}
          onPress={handleSaveDiagnoses}
          disabled={savingDiagnoses}
        >
          {savingDiagnoses ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            <>
              <MaterialCommunityIcons name="content-save-check" size={20} color="#FFFFFF" />
              <Text style={styles.saveBtnText}>Save Diagnosis & Update Draft</Text>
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
  backBtn: {
    padding: 8,
    marginRight: 8,
  },
  headerTitleWrap: {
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
    paddingBottom: 90,
  },
  searchSection: {
    marginBottom: 14,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#0F172A',
  },
  searchResultsBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    marginTop: 6,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
  },
  searchResultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: '#F1F5F9',
    gap: 10,
  },
  codeBadge: {
    backgroundColor: '#E6F7F5',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  codeBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#005953',
  },
  resultDesc: {
    fontSize: 12,
    color: '#1E293B',
    flex: 1,
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  primaryDiagCard: {
    flexDirection: 'row',
    backgroundColor: '#F0FDFA',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1.5,
    borderColor: '#005953',
    alignItems: 'center',
    gap: 12,
  },
  diagCodePill: {
    backgroundColor: '#005953',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  diagCodePillText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  diagDetails: {
    flex: 1,
  },
  diagName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },
  typeToggleRow: {
    flexDirection: 'row',
    gap: 6,
  },
  typeBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: '#E2E8F0',
  },
  typeBtnActive: {
    backgroundColor: '#005953',
  },
  typeBtnText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748B',
  },
  typeBtnTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  secondaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 8,
  },
  secCodeBadge: {
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  secCodeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#475569',
  },
  secName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1E293B',
    flex: 1,
  },
  secTypeBadge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  secTypeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#D97706',
  },
  secRemove: {
    padding: 4,
  },
  inputHeading: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
    marginBottom: 6,
  },
  textArea: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    padding: 10,
    fontSize: 12,
    color: '#0F172A',
    minHeight: 60,
    textAlignVertical: 'top',
  },
  followUpRow: {
    flexDirection: 'row',
    gap: 8,
  },
  followUpBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  followUpBtnActive: {
    backgroundColor: '#005953',
    borderColor: '#005953',
  },
  followUpBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  followUpBtnTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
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
  },
  saveBtn: {
    backgroundColor: '#005953',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 10,
    gap: 8,
  },
  saveBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

export default DiagnosisScreen;
