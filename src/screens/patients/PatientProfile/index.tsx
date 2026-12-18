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
import { useAppSelector } from '../../../store/hooks';
import { patientsApi } from '../../../api/physician/patientsApi';
import { colors } from '../../../theme/colors';
import { styles } from './PatientProfile.styles';

const DOCTOR_AVATAR = require('../../../assets/images/doctors/doctor_welcome.png');

interface PatientProfileScreenProps {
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

type TabKey = 'Overview' | 'Timeline' | 'Documents' | 'Consent';

export const PatientProfileScreen: React.FC<PatientProfileScreenProps> = ({
  navigation,
  route,
}) => {
  const patientId = route?.params?.patientId || 'PAT-001245';
  const patientName = route?.params?.patientName || 'Priya Sharma';

  const [activeTab, setActiveTab] = useState<TabKey>('Overview');
  const [serverPatient, setServerPatient] = useState<any>(null);

  // Redux state
  const patients = useAppSelector((state) => state.patient.patients);
  const localPatient = patients.find((p) => p.id === patientId) || {
    id: patientId,
    fullName: patientName,
    age: 32,
    gender: 'Female',
    mobile: '+91 98245 67231',
    email: 'priya.sharma@email.com',
    dob: '14 Mar 1994',
    bloodGroup: 'B+',
    allergies: 'Penicillin',
    primaryDoctor: 'Dr. Mohammed Kaif',
    firstVisit: '12 Aug 2025',
    lastVisit: '15 Oct 2026',
    status: 'Follow-up Due',
    hasConsent: true,
    activeProblems: 'Hypertension, Regular follow-up',
  };

  React.useEffect(() => {
    let isMounted = true;
    const fetchPatientDetails = async () => {
      try {
        const response = await patientsApi.getPatientDetails(patientId);
        if (response.data && isMounted) {
          setServerPatient(response.data);
        }
      } catch (err) {
        // Fallback to local
      }
    };
    fetchPatientDetails();
    return () => {
      isMounted = false;
    };
  }, [patientId]);

  const matchedPatient = serverPatient
    ? {
        ...localPatient,
        fullName: serverPatient.full_name || localPatient.fullName,
        age: serverPatient.age || localPatient.age,
        gender: serverPatient.gender || localPatient.gender,
        mobile: serverPatient.mobile || localPatient.mobile,
        email: serverPatient.email || localPatient.email,
        dob: serverPatient.date_of_birth || localPatient.dob,
        bloodGroup: serverPatient.blood_group || localPatient.bloodGroup,
        allergies: Array.isArray(serverPatient.allergies)
          ? serverPatient.allergies.join(', ')
          : localPatient.allergies,
        primaryDoctor: serverPatient.primary_doctor || localPatient.primaryDoctor,
        lastVisit: serverPatient.last_visit_at || localPatient.lastVisit,
        status: serverPatient.active_care?.status || localPatient.status,
        activeProblems: serverPatient.active_care?.ongoing_issues || localPatient.activeProblems,
      }
    : localPatient;

  const timelineEvents =
    useAppSelector((state) => state.patient.timelineEvents[patientId]) || [];

  const handleStartNewVisit = () => {
    navigation.navigate('StartConsultation', {
      patientId: matchedPatient.id,
      patientName: matchedPatient.fullName,
    });
  };

  const handleViewFullHistory = () => {
    navigation.navigate('PatientClinicalSummary', {
      patientId: matchedPatient.id,
      patientName: matchedPatient.fullName,
    });
  };

  const handleMoreMenu = () => {
    Alert.alert(
      `${matchedPatient.fullName} - Options`,
      'Select an action for this patient:',
      [
        {
          text: 'Start Clinical Episode (D24)',
          onPress: () =>
            navigation.navigate('StartConsultation', {
              patientId: matchedPatient.id,
              patientName: matchedPatient.fullName,
            }),
        },
        {
          text: 'Clinical Notes (D32)',
          onPress: () =>
            navigation.navigate('ClinicalNotes', {
              patientId: matchedPatient.id,
              patientName: matchedPatient.fullName,
            }),
        },
        {
          text: 'Documents Vault (D34)',
          onPress: () =>
            navigation.navigate('Documents', {
              patientId: matchedPatient.id,
              patientName: matchedPatient.fullName,
            }),
        },
        {
          text: 'Telehealth Waiting Room (D31)',
          onPress: () => navigation.navigate('OnlineConsultQueue'),
        },
        {
          text: 'Inpatient Admissions & Rounds (D36)',
          onPress: () => navigation.navigate('ActivePatient'),
        },
        {
          text: 'Procedures & Minor OT (D43)',
          onPress: () =>
            navigation.navigate('Procedures', {
              patientId: matchedPatient.id,
              patientName: matchedPatient.fullName,
            }),
        },
        {
          text: 'Surgical Operations (D44)',
          onPress: () =>
            navigation.navigate('Surgeries', {
              patientId: matchedPatient.id,
            }),
        },
        {
          text: 'Discharge Summary (D45)',
          onPress: () =>
            navigation.navigate('DischargeSummary', {
              admissionId: 'ADM-2026-003',
            }),
        },
        {
          text: 'Simulate Patient Consent (P01/P02)',
          onPress: () => navigation.navigate('PatientConsentInbox'),
        },
        {
          text: 'View Invitations / Claim Status',
          onPress: () => navigation.navigate('PatientInvitations'),
        },
        {
          text: 'View Treatment Timeline',
          onPress: () =>
            navigation.navigate('PatientTimeline', {
              patientId: matchedPatient.id,
              patientName: matchedPatient.fullName,
            }),
        },
        {
          text: 'Follow-ups & Reminders',
          onPress: () => navigation.navigate('FollowUpList'),
        },
        {
          text: 'Request External Record Access',
          onPress: () =>
            navigation.navigate('RequestPatientAccess', {
              patientId: matchedPatient.id,
              patientName: matchedPatient.fullName,
            }),
        },
        {
          text: 'View Access Requests History',
          onPress: () =>
            navigation.navigate('AccessHistory', {
              patientId: matchedPatient.id,
            }),
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Back">
          <MaterialCommunityIcons name="chevron-left" size={28} color="#0F172A" />
        </Pressable>

        <Pressable
          onPress={handleMoreMenu}
          style={styles.moreBtn}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="More Options">
          <MaterialCommunityIcons
            name="dots-horizontal"
            size={24}
            color="#0F172A"
          />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Patient Header Card */}
        <View style={styles.patientHeader}>
          <View style={styles.avatarWrapper}>
            <Image source={DOCTOR_AVATAR} style={styles.avatarImage} />
            <View style={styles.onlineStatusDot} />
          </View>

          <View style={styles.nameRow}>
            <Text style={styles.patientName}>{matchedPatient.fullName}</Text>
            <View style={styles.patientBadge}>
              <Text style={styles.patientBadgeText}>My Patient</Text>
            </View>
          </View>

          <Text style={styles.patientIdText}>{matchedPatient.id}</Text>
          <Text style={styles.demographicsText}>
            {matchedPatient.age} years • {matchedPatient.gender}
          </Text>
          <View style={styles.phoneRow}>
            <MaterialCommunityIcons
              name="phone-outline"
              size={14}
              color="#00594C"
            />
            <Text style={styles.phoneText}>{matchedPatient.mobile}</Text>
          </View>
        </View>

        {/* 4 Quick Action Buttons */}
        <View style={styles.quickActionsRow}>
          <Pressable
            style={styles.quickActionItem}
            onPress={handleStartNewVisit}>
            <View style={[styles.quickActionCircle, styles.quickActionCircleActive]}>
              <MaterialCommunityIcons
                name="calendar-plus"
                size={22}
                color="#00594C"
              />
            </View>
            <Text style={styles.quickActionLabel}>New Visit</Text>
          </Pressable>

          <Pressable
            style={styles.quickActionItem}
            onPress={() =>
              navigation.navigate('PatientTimeline', {
                patientId: matchedPatient.id,
                patientName: matchedPatient.fullName,
              })
            }>
            <View style={styles.quickActionCircle}>
              <MaterialCommunityIcons
                name="clock-outline"
                size={22}
                color="#00594C"
              />
            </View>
            <Text style={styles.quickActionLabel}>Timeline</Text>
          </Pressable>

          <Pressable
            style={styles.quickActionItem}
            onPress={() => setActiveTab('Documents')}>
            <View style={styles.quickActionCircle}>
              <MaterialCommunityIcons
                name="file-document-outline"
                size={22}
                color="#00594C"
              />
            </View>
            <Text style={styles.quickActionLabel}>Documents</Text>
          </Pressable>

          <Pressable
            style={styles.quickActionItem}
            onPress={handleMoreMenu}>
            <View style={styles.quickActionCircle}>
              <MaterialCommunityIcons
                name="dots-horizontal-circle-outline"
                size={22}
                color="#00594C"
              />
            </View>
            <Text style={styles.quickActionLabel}>More</Text>
          </Pressable>
        </View>

        {/* Navigation Tabs */}
        <View style={styles.tabsRow}>
          {(['Overview', 'Timeline', 'Documents', 'Consent'] as TabKey[]).map(
            (tab) => (
              <Pressable
                key={tab}
                style={[
                  styles.tabItem,
                  activeTab === tab && styles.tabItemActive,
                ]}
                onPress={() => setActiveTab(tab)}>
                <Text
                  style={[
                    styles.tabText,
                    activeTab === tab && styles.tabTextActive,
                  ]}>
                  {tab}
                </Text>
              </Pressable>
            )
          )}
        </View>

        {/* Tab 1: OVERVIEW */}
        {activeTab === 'Overview' && (
          <>
            {/* Card 1: Key Information */}
            <View style={styles.card}>
              <View style={styles.cardHeaderRow}>
                <Text style={styles.cardTitle}>Key Information</Text>
                <Pressable
                  hitSlop={6}
                  onPress={() =>
                    Alert.alert('Edit Information', 'Opening profile editor...')
                  }>
                  <Text style={styles.editLinkText}>Edit</Text>
                </Pressable>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Mobile Number</Text>
                <Text style={styles.infoValue}>{matchedPatient.mobile}</Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Email</Text>
                <Text style={styles.infoValue}>{matchedPatient.email}</Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Date of Birth</Text>
                <Text style={styles.infoValue}>
                  {matchedPatient.dob} ({matchedPatient.age} years)
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Gender</Text>
                <Text style={styles.infoValue}>{matchedPatient.gender}</Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Blood Group</Text>
                <Text style={styles.infoValue}>{matchedPatient.bloodGroup}</Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Allergies</Text>
                <Text style={[styles.infoValue, styles.allergyValue]}>
                  {matchedPatient.allergies || 'Penicillin'}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Primary Doctor</Text>
                <Text style={styles.infoValue}>
                  {matchedPatient.primaryDoctor || 'Dr. Mohammed Kaif'}
                </Text>
              </View>

              <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
                <Text style={styles.infoLabel}>First Visit</Text>
                <Text style={styles.infoValue}>
                  {matchedPatient.firstVisit || '12 Aug 2025'}
                </Text>
              </View>
            </View>

            {/* Card 2: Consent & Access */}
            <View style={styles.consentCard}>
              <View style={styles.consentIconWrapper}>
                <MaterialCommunityIcons
                  name="lock"
                  size={18}
                  color="#D97706"
                />
              </View>
              <View style={styles.consentContent}>
                <View style={styles.consentHeaderRow}>
                  <Text style={styles.consentTitle}>Consent & Access</Text>
                  <Pressable
                    hitSlop={6}
                    onPress={() =>
                      navigation.navigate('ConsentStatus', {
                        patientId: matchedPatient.id,
                        patientName: matchedPatient.fullName,
                      })
                    }>
                    <Text style={styles.consentViewLink}>View</Text>
                  </Pressable>
                </View>
                <Text style={styles.consentSubtitle}>
                  Patient has granted access to their records for treatment.
                </Text>
              </View>
            </View>

            {/* Card 3: Active Care */}
            <View style={styles.activeCareCard}>
              <View style={styles.activeCareHeaderRow}>
                <Text style={styles.cardTitle}>Active Care</Text>
                <View style={styles.followUpDueBadge}>
                  <Text style={styles.followUpDueBadgeText}>
                    {matchedPatient.status || 'Follow-up Due'}
                  </Text>
                </View>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Last Visit</Text>
                <Text style={styles.infoValue}>
                  {matchedPatient.lastVisit || '15 Oct 2026'}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Next Follow-up</Text>
                <Text style={[styles.infoValue, { color: '#B45309' }]}>
                  25 Oct 2026
                </Text>
              </View>

              <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
                <Text style={styles.infoLabel}>Ongoing Issues</Text>
                <Text style={styles.infoValue}>
                  {matchedPatient.activeProblems ||
                    'Hypertension, Regular follow-up'}
                </Text>
              </View>
            </View>

            {/* Card 4: Medical Summary */}
            <View style={styles.summaryCard}>
              <View style={styles.cardHeaderRow}>
                <Text style={styles.cardTitle}>Medical Summary</Text>
                <Pressable hitSlop={6} onPress={handleViewFullHistory}>
                  <Text style={styles.editLinkText}>View All</Text>
                </Pressable>
              </View>

              <View style={styles.summaryChipsRow}>
                <View style={styles.summaryChip}>
                  <Text style={styles.summaryChipText}>Hypertension</Text>
                </View>
                <View style={styles.summaryChip}>
                  <Text style={styles.summaryChipText}>Mild Asthma</Text>
                </View>
                <View style={[styles.summaryChip, styles.summaryChipRed]}>
                  <Text
                    style={[styles.summaryChipText, styles.summaryChipRedText]}>
                    Penicillin Allergy
                  </Text>
                </View>
                <View style={[styles.summaryChip, styles.summaryChipMint]}>
                  <Text
                    style={[
                      styles.summaryChipText,
                      styles.summaryChipMintText,
                    ]}>
                    No Diabetes
                  </Text>
                </View>
              </View>
            </View>
          </>
        )}

        {/* Tab 2: TIMELINE PREVIEW */}
        {activeTab === 'Timeline' && (
          <View style={styles.card}>
            <View style={styles.cardHeaderRow}>
              <Text style={styles.cardTitle}>Care Timeline</Text>
              <Pressable
                hitSlop={6}
                onPress={() =>
                  navigation.navigate('PatientTimeline', {
                    patientId: matchedPatient.id,
                    patientName: matchedPatient.fullName,
                  })
                }>
                <Text style={styles.editLinkText}>Full View</Text>
              </Pressable>
            </View>

            {timelineEvents.map((event, idx) => (
              <View
                key={event.id || idx}
                style={[
                  styles.infoRow,
                  {
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    paddingVertical: 10,
                  },
                ]}>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    width: '100%',
                  }}>
                  <Text style={{ fontWeight: '700', color: '#0F172A' }}>
                    {event.title}
                  </Text>
                  <Text style={{ fontSize: 11, color: '#64748B' }}>
                    {event.date}
                  </Text>
                </View>
                <Text style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>
                  {event.location} • {event.doctor}
                </Text>
                <Text style={{ fontSize: 12, color: '#334155', marginTop: 4 }}>
                  {event.details}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Tab 3: DOCUMENTS */}
        {activeTab === 'Documents' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Clinical Documents & Reports</Text>
            <View style={{ marginTop: 12, gap: 10 }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  padding: 10,
                  backgroundColor: '#F8FAFC',
                  borderRadius: 10,
                }}>
                <MaterialCommunityIcons
                  name="file-pdf-box"
                  size={32}
                  color="#DC2626"
                />
                <View style={{ marginLeft: 10, flex: 1 }}>
                  <Text style={{ fontWeight: '600', color: '#0F172A' }}>
                    Comprehensive Lipid & Metabolic Panel.pdf
                  </Text>
                  <Text style={{ fontSize: 11, color: '#64748B' }}>
                    14 Oct 2026 • 2.4 MB • City Labs
                  </Text>
                </View>
                <MaterialCommunityIcons
                  name="download"
                  size={20}
                  color="#00594C"
                />
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  padding: 10,
                  backgroundColor: '#F8FAFC',
                  borderRadius: 10,
                }}>
                <MaterialCommunityIcons
                  name="file-image"
                  size={32}
                  color="#0284C7"
                />
                <View style={{ marginLeft: 10, flex: 1 }}>
                  <Text style={{ fontWeight: '600', color: '#0F172A' }}>
                    Chest X-Ray Digital Film (PA View).png
                  </Text>
                  <Text style={{ fontSize: 11, color: '#64748B' }}>
                    28 Jul 2025 • 3.1 MB • Radiology Wing
                  </Text>
                </View>
                <MaterialCommunityIcons
                  name="download"
                  size={20}
                  color="#00594C"
                />
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  padding: 10,
                  backgroundColor: '#F8FAFC',
                  borderRadius: 10,
                }}>
                <MaterialCommunityIcons
                  name="file-document-edit"
                  size={32}
                  color="#7C3AED"
                />
                <View style={{ marginLeft: 10, flex: 1 }}>
                  <Text style={{ fontWeight: '600', color: '#0F172A' }}>
                    OPD Prescription #RX-2026-901.pdf
                  </Text>
                  <Text style={{ fontSize: 11, color: '#64748B' }}>
                    15 Oct 2026 • 1.2 MB • Dr. Mohammed Kaif
                  </Text>
                </View>
                <MaterialCommunityIcons
                  name="download"
                  size={20}
                  color="#00594C"
                />
              </View>
            </View>
          </View>
        )}

        {/* Tab 4: CONSENT */}
        {activeTab === 'Consent' && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Active Consent Authorization</Text>
            <View style={{ marginTop: 12 }}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Consent Scope</Text>
                <Text style={styles.infoValue}>Full Clinical Treatment</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Authorized Physician</Text>
                <Text style={styles.infoValue}>Dr. Mohammed Kaif</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Granted On</Text>
                <Text style={styles.infoValue}>12 Aug 2025</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Expiry Date</Text>
                <Text style={styles.infoValue}>12 Aug 2027 (Standing)</Text>
              </View>
              <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
                <Text style={styles.infoLabel}>Status</Text>
                <Text style={[styles.infoValue, { color: '#15803D' }]}>
                  Active & Verified
                </Text>
              </View>
            </View>

            {/* Quick Actions for Cross-Doctor Record Access */}
            <View style={{ marginTop: 16, paddingTop: 14, borderTopWidth: 1, borderTopColor: '#F1F5F9', gap: 10 }}>
              <Pressable
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: colors.primary,
                  paddingVertical: 12,
                  borderRadius: 10,
                  gap: 8,
                }}
                onPress={() =>
                  navigation.navigate('RequestPatientAccess', {
                    patientId: matchedPatient.id,
                    patientName: matchedPatient.fullName,
                  })
                }>
                <MaterialCommunityIcons name="send" size={16} color={colors.white} />
                <Text style={{ color: colors.white, fontWeight: '700', fontSize: 13.5 }}>
                  Request Cross-Doctor Access
                </Text>
              </Pressable>

              <Pressable
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: colors.white,
                  borderWidth: 1,
                  borderColor: colors.primary,
                  paddingVertical: 11,
                  borderRadius: 10,
                  gap: 8,
                }}
                onPress={() =>
                  navigation.navigate('AccessHistory', {
                    patientId: matchedPatient.id,
                  })
                }>
                <MaterialCommunityIcons name="history" size={16} color={colors.primary} />
                <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 13.5 }}>
                  View Patient Access History
                </Text>
              </Pressable>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Sticky Dual Bottom Footer */}
      <View style={styles.footer}>
        <Pressable
          style={styles.startNewVisitBtn}
          onPress={handleStartNewVisit}
          accessibilityRole="button"
          accessibilityLabel="Start New Visit">
          <Text style={styles.startNewVisitBtnText}>Start New Visit</Text>
        </Pressable>

        <Pressable
          style={styles.viewFullHistoryBtn}
          onPress={handleViewFullHistory}
          accessibilityRole="button"
          accessibilityLabel="View Full History">
          <Text style={styles.viewFullHistoryBtnText}>View Full History</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default PatientProfileScreen;
