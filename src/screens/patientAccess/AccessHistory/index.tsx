import React, { useEffect, useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  RefreshControl,
  Alert,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  fetchAccessRequests,
  cancelAccessRequestAction,
  setActiveFilter,
  setSearchQuery,
  AccessFilterType,
} from '../../../store/accessRequest/accessRequestSlice';
import { AccessRequestItem } from '../../../api/mock/mockData';
import { colors } from '../../../theme/colors';
import { styles } from './AccessHistory.styles';

interface AccessHistoryScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
  route?: {
    params?: {
      filter?: AccessFilterType;
      patientId?: string;
    };
  };
}

export const AccessHistoryScreen: React.FC<AccessHistoryScreenProps> = ({
  navigation,
  route,
}) => {
  const dispatch = useAppDispatch();
  const {
    requests,
    summary,
    activeFilter,
    searchQuery,
    loading,
    cancelling,
  } = useAppSelector((state) => state.accessRequest);

  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (route?.params?.filter) {
      dispatch(setActiveFilter(route.params.filter));
    }
    dispatch(fetchAccessRequests());
  }, [dispatch, route?.params?.filter]);

  const onRefresh = async () => {
    setRefreshing(true);
    await dispatch(fetchAccessRequests());
    setRefreshing(false);
  };

  // Filtered requests
  const filteredRequests = useMemo(() => {
    return requests.filter((item) => {
      // Status filter
      if (activeFilter === 'PENDING' && item.status !== 'PENDING') return false;
      if (activeFilter === 'APPROVED' && item.status !== 'APPROVED') return false;
      if (
        activeFilter === 'HISTORY' &&
        !['DENIED', 'EXPIRED', 'CANCELLED', 'REVOKED'].includes(item.status)
      ) {
        return false;
      }

      // Search filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesPatient = item.patientName.toLowerCase().includes(query);
        const matchesId = item.id.toLowerCase().includes(query) || item.patientId.toLowerCase().includes(query);
        const matchesDoctor = item.sourceDoctorName.toLowerCase().includes(query);
        if (!matchesPatient && !matchesId && !matchesDoctor) {
          return false;
        }
      }

      // Patient filter param if supplied
      if (route?.params?.patientId && item.patientId !== route.params.patientId) {
        return false;
      }

      return true;
    });
  }, [requests, activeFilter, searchQuery, route?.params?.patientId]);

  const handleCancelRequest = (item: AccessRequestItem) => {
    Alert.alert(
      'Cancel Access Request',
      `Are you sure you want to cancel the pending access request for ${item.patientName}? The patient and Dr. ${item.sourceDoctorName} will be notified.`,
      [
        { text: 'Keep Request', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: async () => {
            const resultAction = await dispatch(cancelAccessRequestAction(item.id));
            if (cancelAccessRequestAction.fulfilled.match(resultAction)) {
              Alert.alert('Request Cancelled', 'The access request has been cancelled.');
            } else {
              Alert.alert('Cancellation Failed', (resultAction.payload as string) || 'Could not cancel request.');
            }
          },
        },
      ]
    );
  };

  const renderStatusBadge = (status: AccessRequestItem['status']) => {
    switch (status) {
      case 'PENDING':
        return (
          <View style={[styles.statusBadge, styles.statusBadgePending]}>
            <MaterialCommunityIcons name="clock-outline" size={13} color="#B45309" />
            <Text style={[styles.statusText, styles.statusTextPending]}>Pending Consent</Text>
          </View>
        );
      case 'APPROVED':
        return (
          <View style={[styles.statusBadge, styles.statusBadgeApproved]}>
            <MaterialCommunityIcons name="check-circle-outline" size={13} color="#047857" />
            <Text style={[styles.statusText, styles.statusTextApproved]}>Access Active</Text>
          </View>
        );
      case 'DENIED':
        return (
          <View style={[styles.statusBadge, styles.statusBadgeDenied]}>
            <MaterialCommunityIcons name="close-circle-outline" size={13} color="#B91C1C" />
            <Text style={[styles.statusText, styles.statusTextDenied]}>Consent Denied</Text>
          </View>
        );
      case 'EXPIRED':
        return (
          <View style={[styles.statusBadge, styles.statusBadgeExpired]}>
            <MaterialCommunityIcons name="timer-sand-empty" size={13} color="#64748B" />
            <Text style={[styles.statusText, styles.statusTextExpired]}>Expired</Text>
          </View>
        );
      case 'CANCELLED':
        return (
          <View style={[styles.statusBadge, styles.statusBadgeCancelled]}>
            <MaterialCommunityIcons name="minus-circle-outline" size={13} color="#64748B" />
            <Text style={[styles.statusText, styles.statusTextCancelled]}>Cancelled</Text>
          </View>
        );
      default:
        return null;
    }
  };

  const renderCard = ({ item }: { item: AccessRequestItem }) => {
    return (
      <View style={styles.card}>
        {/* Header: Patient Info & Status Badge */}
        <View style={styles.cardHeader}>
          <View style={styles.patientInfoCol}>
            <View style={styles.patientNameRow}>
              <Text style={styles.patientName}>{item.patientName}</Text>
              <Text style={styles.patientDemo}>
                {item.patientAge}y, {item.patientGender}
              </Text>
            </View>
            <Text style={styles.patientId}>
              {item.patientId} • Req ID: {item.id}
            </Text>
          </View>
          {renderStatusBadge(item.status)}
        </View>

        {/* Source Doctor & Facility */}
        <View style={styles.doctorRow}>
          <View style={styles.doctorIconWrapper}>
            <MaterialCommunityIcons name="doctor" size={18} color={colors.primary} />
          </View>
          <View style={styles.doctorTextCol}>
            <Text style={styles.doctorName}>
              {item.sourceDoctorName}{' '}
              {item.sourceDoctorSpecialty ? `• ${item.sourceDoctorSpecialty}` : ''}
            </Text>
            <Text style={styles.doctorClinic}>{item.sourceDoctorClinic}</Text>
          </View>
        </View>

        {/* Requested Record Categories */}
        <View style={styles.categoriesRow}>
          {item.recordCategories.map((cat, idx) => (
            <View key={idx} style={styles.categoryChip}>
              <Text style={styles.categoryChipText}>{cat}</Text>
            </View>
          ))}
        </View>

        {/* Meta / Date & Expiry Row */}
        <View style={styles.metaRow}>
          <View style={styles.dateInfoCol}>
            <MaterialCommunityIcons name="calendar-range" size={14} color={colors.textSecondary} />
            <Text style={styles.dateText}>
              {item.dateFrom} - {item.dateTo}
            </Text>
          </View>
          <View style={styles.expiryPill}>
            <MaterialCommunityIcons
              name="timer-outline"
              size={13}
              color={
                item.status === 'PENDING'
                  ? '#D97706'
                  : item.status === 'APPROVED'
                  ? '#059669'
                  : '#64748B'
              }
            />
            <Text
              style={[
                styles.expiryText,
                item.status === 'PENDING' && styles.expiryTextPending,
                item.status === 'APPROVED' && styles.expiryTextApproved,
              ]}>
              {item.expiresInText}
            </Text>
          </View>
        </View>

        {/* Actions Footer */}
        <View style={styles.cardActions}>
          {item.status === 'PENDING' && (
            <Pressable
              style={styles.btnDanger}
              disabled={cancelling}
              onPress={() => handleCancelRequest(item)}
              accessibilityRole="button"
              accessibilityLabel="Cancel Request">
              <Text style={styles.btnDangerText}>Cancel</Text>
            </Pressable>
          )}

          {item.status === 'APPROVED' && (
            <Pressable
              style={styles.btnPrimary}
              onPress={() =>
                navigation.navigate('PatientClinicalSummary', {
                  patientId: item.patientId,
                  patientName: item.patientName,
                })
              }
              accessibilityRole="button"
              accessibilityLabel="View Records">
              <MaterialCommunityIcons name="folder-eye-outline" size={15} color={colors.white} />
              <Text style={styles.btnPrimaryText}>View Records</Text>
            </Pressable>
          )}

          {['DENIED', 'EXPIRED', 'CANCELLED'].includes(item.status) && (
            <Pressable
              style={styles.btnOutline}
              onPress={() =>
                navigation.navigate('RequestPatientAccess', {
                  patientId: item.patientId,
                  patientName: item.patientName,
                })
              }
              accessibilityRole="button"
              accessibilityLabel="Request Again">
              <Text style={styles.btnOutlineText}>Request Again</Text>
            </Pressable>
          )}

          <Pressable
            style={styles.btnOutline}
            onPress={() =>
              navigation.navigate('AccessRequestDetails', {
                requestId: item.id,
                patientId: item.patientId,
                patientName: item.patientName,
              })
            }
            accessibilityRole="button"
            accessibilityLabel="View Details">
            <Text style={styles.btnOutlineText}>Details</Text>
          </Pressable>
        </View>
      </View>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <View style={styles.emptyIconCircle}>
        <MaterialCommunityIcons name="shield-account-outline" size={36} color={colors.primary} />
      </View>
      <Text style={styles.emptyTitle}>
        {searchQuery.trim()
          ? 'No matching access requests'
          : activeFilter === 'PENDING'
          ? 'No pending requests'
          : activeFilter === 'APPROVED'
          ? 'No active authorizations'
          : 'No access requests found'}
      </Text>
      <Text style={styles.emptySubtitle}>
        {searchQuery.trim()
          ? 'Try adjusting your search terms or filter selection.'
          : 'Request access to medical history from another doctor on HanuONE for comprehensive patient care.'}
      </Text>
      <Pressable
        style={styles.emptyActionBtn}
        onPress={() => navigation.navigate('RequestPatientAccess')}
        accessibilityRole="button"
        accessibilityLabel="Request Cross-Doctor Access">
        <MaterialCommunityIcons name="plus" size={18} color={colors.white} />
        <Text style={styles.emptyActionBtnText}>New Access Request</Text>
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable
            onPress={() => navigation.goBack()}
            style={styles.backBtn}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Go back">
            <MaterialCommunityIcons name="chevron-left" size={28} color={colors.textBrandHigh} />
          </Pressable>
          <View>
            <Text style={styles.headerTitle}>Access Requests</Text>
            <Text style={styles.headerSubtitle}>Cross-doctor record sharing</Text>
          </View>
        </View>

        <Pressable
          style={styles.newRequestBtn}
          onPress={() => navigation.navigate('RequestPatientAccess')}
          accessibilityRole="button"
          accessibilityLabel="New Access Request">
          <MaterialCommunityIcons name="plus" size={16} color={colors.white} />
          <Text style={styles.newRequestBtnText}>New Request</Text>
        </Pressable>
      </View>

      {/* Summary Metrics */}
      <View style={styles.statsContainer}>
        <Pressable
          style={[styles.statCard, activeFilter === 'ALL' && styles.statCardActive]}
          onPress={() => dispatch(setActiveFilter('ALL'))}>
          <Text style={styles.statCount}>{summary.total}</Text>
          <Text style={styles.statLabel}>All Requests</Text>
        </Pressable>

        <Pressable
          style={[styles.statCard, activeFilter === 'PENDING' && styles.statCardActive]}
          onPress={() => dispatch(setActiveFilter('PENDING'))}>
          <Text style={[styles.statCount, styles.statCountPending]}>{summary.pending}</Text>
          <Text style={styles.statLabel}>Pending</Text>
        </Pressable>

        <Pressable
          style={[styles.statCard, activeFilter === 'APPROVED' && styles.statCardActive]}
          onPress={() => dispatch(setActiveFilter('APPROVED'))}>
          <Text style={[styles.statCount, styles.statCountApproved]}>{summary.approved}</Text>
          <Text style={styles.statLabel}>Approved</Text>
        </Pressable>

        <Pressable
          style={[styles.statCard, activeFilter === 'HISTORY' && styles.statCardActive]}
          onPress={() => dispatch(setActiveFilter('HISTORY'))}>
          <Text style={[styles.statCount, styles.statCountHistory]}>{summary.history}</Text>
          <Text style={styles.statLabel}>History</Text>
        </Pressable>
      </View>

      {/* Search Bar */}
      <View style={styles.searchWrapper}>
        <View style={styles.searchBar}>
          <MaterialCommunityIcons name="magnify" size={20} color={colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by patient, doctor or ID..."
            placeholderTextColor={colors.textMuted}
            value={searchQuery}
            onChangeText={(text) => dispatch(setSearchQuery(text))}
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <Pressable
              style={styles.clearSearchBtn}
              onPress={() => dispatch(setSearchQuery(''))}>
              <MaterialCommunityIcons name="close-circle" size={18} color={colors.textMuted} />
            </Pressable>
          )}
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.tabsWrapper}>
        {(['ALL', 'PENDING', 'APPROVED', 'HISTORY'] as AccessFilterType[]).map((tab) => (
          <Pressable
            key={tab}
            style={[styles.filterPill, activeFilter === tab && styles.filterPillActive]}
            onPress={() => dispatch(setActiveFilter(tab))}>
            <Text
              style={[
                styles.filterPillText,
                activeFilter === tab && styles.filterPillTextActive,
              ]}>
              {tab === 'ALL'
                ? 'All'
                : tab === 'PENDING'
                ? 'Pending'
                : tab === 'APPROVED'
                ? 'Approved'
                : 'History'}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Requests List */}
      <FlatList
        data={filteredRequests}
        keyExtractor={(item) => item.id}
        renderItem={renderCard}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing || loading}
            onRefresh={onRefresh}
            colors={[colors.primary]}
          />
        }
        ListEmptyComponent={renderEmptyState}
      />
    </SafeAreaView>
  );
};

export default AccessHistoryScreen;
