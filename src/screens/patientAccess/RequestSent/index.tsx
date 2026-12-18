import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Alert,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  fetchAccessRequestDetails,
  cancelAccessRequestAction,
} from '../../../store/accessRequest/accessRequestSlice';
import { colors } from '../../../theme/colors';
import { styles } from './RequestSent.styles';

interface RequestSentScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
  route?: {
    params?: {
      requestId?: string;
      patientName?: string;
      patientId?: string;
    };
  };
}

export const RequestSentScreen: React.FC<RequestSentScreenProps> = ({
  navigation,
  route,
}) => {
  const dispatch = useAppDispatch();
  const requestId = route?.params?.requestId || 'REQ-2026-001';

  const {
    requests,
    selectedRequest,
    loading,
    cancelling,
  } = useAppSelector((state) => state.accessRequest);

  useEffect(() => {
    dispatch(fetchAccessRequestDetails(requestId));
  }, [dispatch, requestId]);

  // Find local fallback if selectedRequest is still loading
  const localItem = requests.find((r) => r.id === requestId);

  // Normalize request data
  const status = selectedRequest?.status || localItem?.status || 'PENDING';
  const patient = selectedRequest?.patient || {
    name: localItem?.patientName || route?.params?.patientName || 'Priya Sharma',
    patient_id: localItem?.patientId || route?.params?.patientId || 'PAT-001245',
    age: localItem?.patientAge || 32,
    gender: localItem?.patientGender || 'Female',
  };
  const sourceDoc = selectedRequest?.source_doctor || {
    name: localItem?.sourceDoctorName || 'Dr. Rohit Verma',
    specialty: localItem?.sourceDoctorSpecialty || 'Cardiologist',
    clinic: localItem?.sourceDoctorClinic || 'Sharma Heart Care Clinic',
  };
  const requestingDoc = selectedRequest?.requesting_doctor || {
    name: localItem?.requestingDoctorName || 'Dr. Mohammed Kaif',
    clinic: 'Sharma Heart Care Clinic',
  };
  const scope = selectedRequest?.scope || {
    requested_categories: localItem?.recordCategories || [
      'Consultations & Clinical Notes',
      'Prescriptions',
      'Investigations & Reports',
    ],
    approved_categories:
      localItem?.authorizedScope?.categories ||
      (status === 'APPROVED' ? localItem?.recordCategories || [] : []),
    date_from: localItem?.dateFrom || '12 Aug 2025',
    date_to: localItem?.dateTo || '12 Sep 2026',
    purpose: localItem?.purpose || 'Clinical Treatment',
    expiry_days: localItem?.expiryDays || 7,
    valid_until: localItem?.expiresAt || '25 Oct 2026',
  };

  const timeline = selectedRequest?.timeline || localItem?.timeline || [
    {
      step: 'REQUEST_DISPATCHED',
      title: 'Access Request Sent',
      timestamp: localItem?.requestedAt || '18 Oct 2026, 10:24 AM',
      status: 'COMPLETED' as const,
      description: 'Dispatched to patient and source physician.',
    },
    {
      step: 'AWAITING_CONSENT',
      title: 'Awaiting Patient Consent',
      timestamp: null,
      status: status === 'APPROVED' ? ('COMPLETED' as const) : ('ACTIVE' as const),
      description: 'Valid for 7 days via patient mobile app notification.',
    },
    {
      step: 'DECISION_RECORDED',
      title: status === 'APPROVED' ? 'Approved by Doctor' : 'Clinical Decision Pending',
      timestamp: localItem?.decidedAt || null,
      status: status === 'APPROVED' ? ('COMPLETED' as const) : ('PENDING' as const),
    },
    {
      step: 'RECORD_ACCESS',
      title: status === 'APPROVED' ? 'Records Access Active' : 'Start Viewing Records',
      timestamp: null,
      status: status === 'APPROVED' ? ('ACTIVE' as const) : ('PENDING' as const),
    },
  ];

  const handleCancelRequest = () => {
    Alert.alert(
      'Cancel Access Request',
      'Are you sure you want to cancel this pending access request? The patient and source physician will be informed.',
      [
        { text: 'Keep Request', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: async () => {
            const res = await dispatch(cancelAccessRequestAction(requestId));
            if (cancelAccessRequestAction.fulfilled.match(res)) {
              Alert.alert('Request Cancelled', 'The access request has been cancelled.');
            } else {
              Alert.alert('Error', (res.payload as string) || 'Cancellation failed.');
            }
          },
        },
      ]
    );
  };

  const renderHeroBanner = () => {
    switch (status) {
      case 'PENDING':
        return (
          <View style={[styles.heroCard, styles.heroPending]}>
            <View style={styles.heroHeader}>
              <View style={[styles.heroStatusPill, styles.heroStatusPillPending]}>
                <MaterialCommunityIcons name="clock-outline" size={14} color="#B45309" />
                <Text style={[styles.heroStatusText, { color: '#B45309' }]}>
                  Pending Consent
                </Text>
              </View>
              <Text style={styles.heroValidityText}>Expires in {scope.expiry_days} days</Text>
            </View>
            <Text style={styles.heroTitle}>Awaiting Patient Consent</Text>
            <Text style={styles.heroDesc}>
              A secure authorization notification has been sent to {patient.name}
              's HanuONE app. Once accepted, cross-doctor records will be
              unlocked.
            </Text>
          </View>
        );
      case 'APPROVED':
        return (
          <View style={[styles.heroCard, styles.heroApproved]}>
            <View style={styles.heroHeader}>
              <View style={[styles.heroStatusPill, styles.heroStatusPillApproved]}>
                <MaterialCommunityIcons name="check-circle" size={14} color="#047857" />
                <Text style={[styles.heroStatusText, { color: '#047857' }]}>
                  Access Active
                </Text>
              </View>
              <Text style={[styles.heroValidityText, { color: '#047857' }]}>
                Valid until {scope.valid_until}
              </Text>
            </View>
            <Text style={styles.heroTitle}>Access Granted & Active</Text>
            <Text style={styles.heroDesc}>
              Patient consent and clinical permission have been confirmed. You
              can view external consultations, prescriptions, and lab reports.
            </Text>
          </View>
        );
      case 'DENIED':
        return (
          <View style={[styles.heroCard, styles.heroDenied]}>
            <View style={styles.heroHeader}>
              <View style={[styles.heroStatusPill, styles.heroStatusPillDenied]}>
                <MaterialCommunityIcons name="close-circle" size={14} color="#B91C1C" />
                <Text style={[styles.heroStatusText, { color: '#B91C1C' }]}>
                  Consent Declined
                </Text>
              </View>
            </View>
            <Text style={styles.heroTitle}>Request Declined</Text>
            <Text style={styles.heroDesc}>
              The patient chose not to grant record sharing permissions. You
              can discuss this during your next consultation and submit a new
              request if required.
            </Text>
          </View>
        );
      default:
        return (
          <View style={[styles.heroCard, styles.heroExpired]}>
            <View style={styles.heroHeader}>
              <View style={[styles.heroStatusPill, styles.heroStatusPillExpired]}>
                <MaterialCommunityIcons name="timer-sand-empty" size={14} color="#64748B" />
                <Text style={[styles.heroStatusText, { color: '#64748B' }]}>
                  {status}
                </Text>
              </View>
            </View>
            <Text style={styles.heroTitle}>Request {status}</Text>
            <Text style={styles.heroDesc}>
              This request window has concluded and is no longer active.
            </Text>
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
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
          <Text style={styles.headerTitle}>Request Details</Text>
        </View>

        <View style={styles.reqIdBadge}>
          <Text style={styles.reqIdText}>{requestId}</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {loading && !selectedRequest && !localItem ? (
          <ActivityIndicator
            size="large"
            color={colors.primary}
            style={{ marginVertical: 40 }}
          />
        ) : (
          <>
            {/* Status Hero Banner */}
            {renderHeroBanner()}

            {/* Participants Card */}
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Participants</Text>

              {/* Patient */}
              <View style={styles.participantRow}>
                <View style={styles.avatarCircle}>
                  <MaterialCommunityIcons
                    name="account-outline"
                    size={20}
                    color={colors.primary}
                  />
                </View>
                <View style={styles.participantCol}>
                  <Text style={styles.participantRole}>Patient</Text>
                  <Text style={styles.participantName}>{patient.name}</Text>
                  <Text style={styles.participantSub}>
                    {patient.patient_id} • {patient.age}y, {patient.gender}
                  </Text>
                </View>
              </View>

              {/* Source Doctor */}
              <View style={styles.participantRow}>
                <View style={styles.avatarCircle}>
                  <MaterialCommunityIcons
                    name="doctor"
                    size={20}
                    color={colors.primary}
                  />
                </View>
                <View style={styles.participantCol}>
                  <Text style={styles.participantRole}>Source Physician</Text>
                  <Text style={styles.participantName}>
                    {sourceDoc.name}
                    {sourceDoc.specialty ? ` (${sourceDoc.specialty})` : ''}
                  </Text>
                  <Text style={styles.participantSub}>{sourceDoc.clinic}</Text>
                </View>
              </View>

              {/* Requesting Doctor */}
              <View style={[styles.participantRow, styles.participantRowLast]}>
                <View style={styles.avatarCircle}>
                  <MaterialCommunityIcons
                    name="hospital-box-outline"
                    size={20}
                    color={colors.primary}
                  />
                </View>
                <View style={styles.participantCol}>
                  <Text style={styles.participantRole}>Requesting Doctor</Text>
                  <Text style={styles.participantName}>
                    {requestingDoc.name} (You)
                  </Text>
                  <Text style={styles.participantSub}>{requestingDoc.clinic}</Text>
                </View>
              </View>
            </View>

            {/* Authorized & Requested Scope Card */}
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Scope & Parameters</Text>

              <View style={styles.scopeField}>
                <Text style={styles.scopeLabel}>Requested Categories</Text>
                <View style={styles.scopeCategories}>
                  {scope.requested_categories.map((cat, idx) => (
                    <View key={idx} style={styles.scopeChip}>
                      <Text style={styles.scopeChipText}>{cat}</Text>
                    </View>
                  ))}
                </View>
              </View>

              {scope.approved_categories.length > 0 && (
                <View style={styles.scopeField}>
                  <Text style={[styles.scopeLabel, { color: '#047857' }]}>
                    Approved Scope
                  </Text>
                  <View style={styles.scopeCategories}>
                    {scope.approved_categories.map((cat, idx) => (
                      <View
                        key={idx}
                        style={[
                          styles.scopeChip,
                          {
                            backgroundColor: '#D1FAE5',
                            borderColor: '#A7F3D0',
                          },
                        ]}>
                        <Text style={[styles.scopeChipText, { color: '#047857' }]}>
                          ✓ {cat}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>
              )}

              <View style={styles.scopeField}>
                <Text style={styles.scopeLabel}>Date Range</Text>
                <View style={styles.scopeValueRow}>
                  <MaterialCommunityIcons
                    name="calendar-range"
                    size={16}
                    color={colors.textSecondary}
                  />
                  <Text style={styles.scopeValueText}>
                    {scope.date_from} — {scope.date_to}
                  </Text>
                </View>
              </View>

              <View style={styles.scopeField}>
                <Text style={styles.scopeLabel}>Purpose of Access</Text>
                <View style={styles.scopeValueRow}>
                  <MaterialCommunityIcons
                    name="bullseye-arrow"
                    size={16}
                    color={colors.textSecondary}
                  />
                  <Text style={styles.scopeValueText}>{scope.purpose}</Text>
                </View>
              </View>

              {localItem?.decisionNotes && (
                <View style={styles.notesCallout}>
                  <Text style={styles.notesTitle}>Decision Notes</Text>
                  <Text style={styles.notesText}>{localItem.decisionNotes}</Text>
                </View>
              )}
            </View>

            {/* Lifecycle & Audit Timeline */}
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Audit & Lifecycle Timeline</Text>
              <View style={styles.timelineList}>
                {timeline.map((step, idx) => {
                  const isLast = idx === timeline.length - 1;
                  const isCompleted = step.status === 'COMPLETED';
                  const isActive = step.status === 'ACTIVE';
                  const isRejected = step.status === 'REJECTED';

                  return (
                    <View key={idx} style={styles.timelineItem}>
                      <View style={styles.markerCol}>
                        <View
                          style={[
                            styles.circleMarker,
                            isCompleted && styles.circleCompleted,
                            isActive && styles.circleActive,
                            isRejected && styles.circleRejected,
                          ]}>
                          {isCompleted && (
                            <MaterialCommunityIcons
                              name="check"
                              size={12}
                              color={colors.white}
                            />
                          )}
                          {isRejected && (
                            <MaterialCommunityIcons
                              name="close"
                              size={12}
                              color={colors.white}
                            />
                          )}
                          {isActive && (
                            <View
                              style={{
                                width: 8,
                                height: 8,
                                borderRadius: 4,
                                backgroundColor: colors.info,
                              }}
                            />
                          )}
                        </View>
                        {!isLast && (
                          <View
                            style={[
                              styles.connectingLine,
                              isCompleted && styles.lineCompleted,
                            ]}
                          />
                        )}
                      </View>
                      <View style={styles.timelineContent}>
                        <Text
                          style={[
                            styles.stepTitle,
                            step.status === 'PENDING' && styles.stepPendingTitle,
                          ]}>
                          {step.title}
                        </Text>
                        {step.timestamp && (
                          <Text style={styles.stepTimestamp}>{step.timestamp}</Text>
                        )}
                        {step.description && (
                          <Text style={styles.stepDescription}>
                            {step.description}
                          </Text>
                        )}
                      </View>
                    </View>
                  );
                })}
              </View>
            </View>
          </>
        )}
      </ScrollView>

      {/* Footer Actions */}
      <View style={styles.footer}>
        {status === 'PENDING' && (
          <>
            <Pressable
              style={[styles.primaryBtn, { backgroundColor: '#005953' }]}
              onPress={() => navigation.navigate('PatientConsentInbox')}
              accessibilityRole="button"
              accessibilityLabel="Simulate Patient Consent">
              <MaterialCommunityIcons name="cellphone-check" size={18} color={colors.white} />
              <Text style={styles.primaryBtnText}>Simulate Patient Approval (P01/P02)</Text>
            </Pressable>

            <Pressable
              style={styles.cancelBtn}
              disabled={cancelling}
              onPress={handleCancelRequest}
              accessibilityRole="button"
              accessibilityLabel="Cancel Access Request">
              <MaterialCommunityIcons name="close-circle-outline" size={18} color="#DC2626" />
              <Text style={styles.cancelBtnText}>
                {cancelling ? 'Cancelling...' : 'Cancel Request'}
              </Text>
            </Pressable>
          </>
        )}

        {status === 'APPROVED' && (
          <Pressable
            style={styles.primaryBtn}
            onPress={() =>
              navigation.navigate('PatientClinicalSummary', {
                patientId: patient.patient_id,
                patientName: patient.name,
              })
            }
            accessibilityRole="button"
            accessibilityLabel="Open Clinical Records">
            <MaterialCommunityIcons name="folder-eye-outline" size={18} color={colors.white} />
            <Text style={styles.primaryBtnText}>Open Clinical Records</Text>
          </Pressable>
        )}

        {['DENIED', 'EXPIRED', 'CANCELLED'].includes(status) && (
          <Pressable
            style={styles.primaryBtn}
            onPress={() =>
              navigation.navigate('RequestPatientAccess', {
                patientId: patient.patient_id,
                patientName: patient.name,
                sourceDoctorName: sourceDoc.name,
              })
            }
            accessibilityRole="button"
            accessibilityLabel="Request New Access">
            <MaterialCommunityIcons name="refresh" size={18} color={colors.white} />
            <Text style={styles.primaryBtnText}>Request New Access</Text>
          </Pressable>
        )}

        <Pressable
          style={styles.secondaryBtn}
          onPress={() => navigation.navigate('AccessHistory')}
          accessibilityRole="button"
          accessibilityLabel="Back to All Requests">
          <Text style={styles.secondaryBtnText}>All Requests</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default RequestSentScreen;
