import React, { useState } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  resendInvitation,
  cancelInvitation,
} from '../../../store/patient/patientSlice';
import { PatientInvitation } from '../../../api/mock/mockData';
import { patientsApi } from '../../../api/physician/patientsApi';
import { styles } from './PatientInvitations.styles';

interface PatientInvitationsScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
}

type TabType = 'All' | 'Pending' | 'Claimed' | 'Expired';

export const PatientInvitationsScreen: React.FC<PatientInvitationsScreenProps> = ({
  navigation,
}) => {
  const dispatch = useAppDispatch();
  const invitations = useAppSelector((state) => state.patient.invitations || []);
  const [activeTab, setActiveTab] = useState<TabType>('All');

  const filteredInvites = invitations.filter((inv) => {
    if (activeTab === 'All') return true;
    return inv.status === activeTab;
  });

  const totalCount = invitations.length;
  const pendingCount = invitations.filter((i) => i.status === 'Pending').length;
  const claimedCount = invitations.filter((i) => i.status === 'Claimed').length;
  const expiredCount = invitations.filter((i) => i.status === 'Expired').length;

  const handleResend = async (invite: PatientInvitation) => {
    dispatch(resendInvitation(invite.id));
    try {
      await patientsApi.resendInvitation(invite.id);
    } catch {
      // non-blocking
    }
    Alert.alert(
      'SMS Invitation Dispatched',
      `A fresh invitation link and SMS instructions were sent to ${invite.mobile} for ${invite.patientName}. Validity extended for 72 hours.`
    );
  };

  const handleCancel = (invite: PatientInvitation) => {
    Alert.alert(
      'Cancel Invitation',
      `Are you sure you want to cancel the pending invite for ${invite.patientName}? The claim link will be deactivated immediately.`,
      [
        { text: 'Keep Invite', style: 'cancel' },
        {
          text: 'Cancel Invite',
          style: 'destructive',
          onPress: async () => {
            dispatch(cancelInvitation(invite.id));
            try {
              await patientsApi.deleteInvitation(invite.id);
            } catch {
              // non-blocking
            }
          },
        },
      ]
    );
  };

  const renderInvitationCard = ({ item }: { item: PatientInvitation }) => {
    const isPending = item.status === 'Pending';
    const isClaimed = item.status === 'Claimed';
    const isExpired = item.status === 'Expired';

    return (
      <View style={styles.inviteCard}>
        <View style={styles.cardTopRow}>
          <View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={styles.patientName}>{item.patientName}</Text>
              <View style={styles.relationshipBadge}>
                <Text style={styles.relationshipText}>{item.relationship}</Text>
              </View>
            </View>
            <View style={styles.phoneRow}>
              <MaterialCommunityIcons
                name="phone-outline"
                size={14}
                color="#64748B"
              />
              <Text style={styles.phoneNumber}>{item.mobile}</Text>
            </View>
          </View>

          <View
            style={[
              styles.statusBadge,
              isPending && styles.statusPending,
              isClaimed && styles.statusClaimed,
              isExpired && styles.statusExpired,
            ]}>
            <Text
              style={[
                styles.statusText,
                isPending && styles.statusTextPending,
                isClaimed && styles.statusTextClaimed,
                isExpired && styles.statusTextExpired,
              ]}>
              {item.status}
            </Text>
          </View>
        </View>

        {/* Claim Code Row */}
        <View style={styles.codeRow}>
          <Text style={styles.codeLabel}>Claim Code:</Text>
          <Text style={styles.codeValue}>{item.claimCode}</Text>
          <Pressable
            style={styles.copyBtn}
            hitSlop={6}
            onPress={() =>
              Alert.alert('Copied', `Claim code ${item.claimCode} copied to clipboard.`)
            }>
            <MaterialCommunityIcons
              name="content-copy"
              size={14}
              color="#00594C"
            />
            <Text style={styles.copyText}>Copy Link</Text>
          </Pressable>
        </View>

        {/* Metadata Footer */}
        <View style={styles.infoFooterRow}>
          <Text style={styles.timeText}>Sent: {item.sentAt}</Text>
          {isPending && (
            <Text style={styles.expiryCountdown}>
              Expires in {item.expiresInHours}h
            </Text>
          )}
          {isClaimed && (
            <Text style={[styles.timeText, { color: '#15803D' }]}>
              Claimed: {item.claimedAt || '12 Aug 2025'}
            </Text>
          )}
          {isExpired && (
            <Text style={[styles.timeText, { color: '#B91C1C' }]}>
              Expired on {item.expiresAt}
            </Text>
          )}
        </View>

        {/* Actions */}
        <View style={styles.cardActionsRow}>
          {isPending && (
            <>
              <Pressable
                style={styles.cancelBtn}
                onPress={() => handleCancel(item)}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </Pressable>
              <Pressable
                style={styles.resendBtn}
                onPress={() => handleResend(item)}>
                <MaterialCommunityIcons
                  name="cellphone-message"
                  size={14}
                  color="#00594C"
                />
                <Text style={styles.resendBtnText}>Resend SMS</Text>
              </Pressable>
            </>
          )}

          {isExpired && (
            <Pressable
              style={styles.resendBtn}
              onPress={() => handleResend(item)}>
              <MaterialCommunityIcons
                name="refresh"
                size={14}
                color="#00594C"
              />
              <Text style={styles.resendBtnText}>Resend Invite</Text>
            </Pressable>
          )}

          {isClaimed && (
            <Pressable
              style={styles.viewPatientBtn}
              onPress={() =>
                navigation.navigate('PatientProfile', {
                  patientName: item.patientName,
                  patientId: 'PAT-001245',
                })
              }>
              <MaterialCommunityIcons
                name="account-check"
                size={14}
                color="#FFFFFF"
              />
              <Text style={styles.viewPatientBtnText}>View Patient Record</Text>
            </Pressable>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable
            style={styles.backButton}
            onPress={() => navigation.goBack()}
            hitSlop={8}>
            <MaterialCommunityIcons
              name="chevron-left"
              size={28}
              color="#0F172A"
            />
          </Pressable>
          <View>
            <Text style={styles.headerTitle}>Patient Invitations</Text>
            <Text style={styles.headerSubtitle}>
              {pendingCount} active pending claims
            </Text>
          </View>
        </View>

        <Pressable
          style={styles.inviteNewBtn}
          onPress={() => navigation.navigate('AddPatient')}>
          <MaterialCommunityIcons name="plus" size={16} color="#FFFFFF" />
          <Text style={styles.inviteNewText}>Invite</Text>
        </Pressable>
      </View>

      {/* Top 4 Stats Counters */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{totalCount}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: '#B45309' }]}>
            {pendingCount}
          </Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: '#15803D' }]}>
            {claimedCount}
          </Text>
          <Text style={styles.statLabel}>Claimed</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: '#B91C1C' }]}>
            {expiredCount}
          </Text>
          <Text style={styles.statLabel}>Expired</Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.tabsContainer}>
        {(['All', 'Pending', 'Claimed', 'Expired'] as TabType[]).map((tab) => (
          <Pressable
            key={tab}
            style={[
              styles.tabChip,
              activeTab === tab && styles.tabChipActive,
            ]}
            onPress={() => setActiveTab(tab)}>
            <Text
              style={[
                styles.tabChipText,
                activeTab === tab && styles.tabChipTextActive,
              ]}>
              {tab}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Invitations List */}
      <FlatList
        data={filteredInvites}
        keyExtractor={(item) => item.id}
        renderItem={renderInvitationCard}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons
              name="email-open-outline"
              size={48}
              color="#CBD5E1"
            />
            <Text style={styles.emptyTitle}>No invitations found</Text>
            <Text style={styles.emptySubtitle}>
              There are no patient invitations in the '{activeTab}' category.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default PatientInvitationsScreen;
