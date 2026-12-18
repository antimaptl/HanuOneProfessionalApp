import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  RefreshControl,
  Alert,
  Linking,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  fetchCareTeam,
  removeMember,
} from '../../../store/careTeam/careTeamSlice';
import { CareTeamMemberItem } from '../../../api/mock/mockData';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, 'CareTeam'>;

const ROLE_FILTERS = ['All Members', 'Doctors', 'Nurses', 'Specialists'];

export const CareTeamScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const { members, isLoading } = useAppSelector((state) => state.careTeam);
  const admissionId = route.params?.admissionId || 'ADM-2026-001';
  const patientId = route.params?.patientId || 'PAT-001245';

  const [selectedRoleFilter, setSelectedRoleFilter] = useState('All Members');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    dispatch(fetchCareTeam(admissionId));
  }, [dispatch, admissionId]);

  const onRefresh = async () => {
    setRefreshing(true);
    await dispatch(fetchCareTeam(admissionId));
    setRefreshing(false);
  };

  const filteredMembers = members.filter((m) => {
    if (selectedRoleFilter === 'Doctors') {
      return m.role === 'DUTY_DOCTOR';
    }
    if (selectedRoleFilter === 'Nurses') {
      return m.role === 'INPATIENT_NURSE';
    }
    if (selectedRoleFilter === 'Specialists') {
      return (
        m.role === 'SPECIALIST_CONSULTANT' ||
        m.role === 'DIETITIAN' ||
        m.role === 'PHYSIOTHERAPIST'
      );
    }
    return true;
  });

  const handleCallMember = (phone: string, name: string) => {
    Alert.alert('Contact Care-Team Member', `Dial ${name} at ${phone}?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Call', onPress: () => Linking.openURL(`tel:${phone}`) },
    ]);
  };

  const handleRemoveMember = (id: string, name: string) => {
    Alert.alert(
      'Remove Team Member',
      `Are you sure you want to remove ${name} from this inpatient care team?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            await dispatch(removeMember(id));
          },
        },
      ]
    );
  };

  const getRoleStyle = (role: string) => {
    switch (role) {
      case 'DUTY_DOCTOR':
        return { bg: '#EFF6FF', text: '#2563EB', label: 'Duty Doctor' };
      case 'INPATIENT_NURSE':
        return { bg: '#F3E8FF', text: '#9333EA', label: 'Inpatient Nurse' };
      case 'SPECIALIST_CONSULTANT':
        return { bg: '#E6F7F5', text: '#005953', label: 'Specialist' };
      case 'DIETITIAN':
        return { bg: '#FEF3C7', text: '#D97706', label: 'Clinical Dietitian' };
      default:
        return { bg: '#ECFDF5', text: '#059669', label: 'Physiotherapist' };
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <MaterialCommunityIcons name="arrow-left" size={24} color="#0F172A" />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>Inpatient Care Team</Text>
          <Text style={styles.headerSubtitle}>Priya Sharma • Deluxe Ward 402-A</Text>
        </View>
        <TouchableOpacity
          style={styles.ordersIconBtn}
          onPress={() =>
            navigation.navigate('CareTeamInstructions', {
              admissionId,
              patientId,
            })
          }
        >
          <MaterialCommunityIcons name="clipboard-check-outline" size={22} color="#005953" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#005953']} />}
      >
        {/* Attending Physician Hero Banner */}
        <View style={styles.attendingBanner}>
          <View style={styles.attendingLeft}>
            <View style={styles.attendingAvatarBox}>
              <MaterialCommunityIcons name="doctor" size={26} color="#FFFFFF" />
            </View>
            <View>
              <View style={styles.primaryPill}>
                <Text style={styles.primaryPillText}>Lead Attending Physician</Text>
              </View>
              <Text style={styles.attendingName}>Dr. Mohammed Kaif</Text>
              <Text style={styles.attendingSpecialty}>Cardiology & Inpatient Care</Text>
            </View>
          </View>
        </View>

        {/* Action Buttons Row */}
        <View style={styles.quickActionRow}>
          <TouchableOpacity
            style={styles.assignMemberBtn}
            onPress={() =>
              navigation.navigate('AddTeamMember', {
                admissionId,
                patientId,
              })
            }
          >
            <MaterialCommunityIcons name="account-plus-outline" size={18} color="#FFFFFF" />
            <Text style={styles.assignMemberText}>Assign Team Member</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.viewOrdersBtn}
            onPress={() =>
              navigation.navigate('CareTeamInstructions', {
                admissionId,
                patientId,
              })
            }
          >
            <MaterialCommunityIcons name="clipboard-list-outline" size={18} color="#005953" />
            <Text style={styles.viewOrdersText}>Orders & Tasks</Text>
          </TouchableOpacity>
        </View>

        {/* Role Filters */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          {ROLE_FILTERS.map((r) => {
            const active = selectedRoleFilter === r;
            return (
              <TouchableOpacity
                key={r}
                style={[styles.filterPill, active && styles.filterPillActive]}
                onPress={() => setSelectedRoleFilter(r)}
              >
                <Text style={[styles.filterPillText, active && styles.filterPillTextActive]}>{r}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Members List Header */}
        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Assigned Professionals ({filteredMembers.length})</Text>
          <Text style={styles.listSub}>Granular EHR access granted</Text>
        </View>

        {isLoading && !refreshing ? (
          <View style={styles.loadingWrap}>
            <ActivityIndicator size="large" color="#005953" />
            <Text style={styles.loadingText}>Fetching care team...</Text>
          </View>
        ) : filteredMembers.length === 0 ? (
          <View style={styles.emptyWrap}>
            <MaterialCommunityIcons name="account-group-outline" size={54} color="#CBD5E1" />
            <Text style={styles.emptyTitle}>No Members Found</Text>
            <Text style={styles.emptySub}>Tap 'Assign Team Member' to add duty staff or specialists</Text>
          </View>
        ) : (
          filteredMembers.map((member) => {
            const rStyle = getRoleStyle(member.role);

            return (
              <View key={member.id} style={styles.memberCard}>
                {/* Header Row */}
                <View style={styles.memberCardHeader}>
                  <View style={styles.memberIdentity}>
                    {member.avatar_url ? (
                      <Image source={{ uri: member.avatar_url }} style={styles.memberAvatar} />
                    ) : (
                      <View style={styles.avatarFallback}>
                        <Text style={styles.avatarInitial}>{member.name[0]}</Text>
                      </View>
                    )}
                    <View style={styles.memberMeta}>
                      <Text style={styles.memberName}>{member.name}</Text>
                      <View style={[styles.roleBadge, { backgroundColor: rStyle.bg }]}>
                        <Text style={[styles.roleText, { color: rStyle.text }]}>{rStyle.label}</Text>
                      </View>
                    </View>
                  </View>

                  <View style={styles.cardHeaderActions}>
                    <TouchableOpacity
                      style={styles.phoneIconBtn}
                      onPress={() => handleCallMember(member.phone, member.name)}
                    >
                      <MaterialCommunityIcons name="phone" size={18} color="#005953" />
                    </TouchableOpacity>
                    {!member.is_primary && (
                      <TouchableOpacity
                        style={styles.removeIconBtn}
                        onPress={() => handleRemoveMember(member.id, member.name)}
                      >
                        <MaterialCommunityIcons name="trash-can-outline" size={18} color="#94A3B8" />
                      </TouchableOpacity>
                    )}
                  </View>
                </View>

                {/* Scope & Permissions Chips */}
                <View style={styles.permissionsRow}>
                  {member.permissions.can_view_records && (
                    <View style={styles.permChip}>
                      <MaterialCommunityIcons name="eye-outline" size={12} color="#005953" />
                      <Text style={styles.permText}>View Records</Text>
                    </View>
                  )}
                  {member.permissions.can_add_clinical_notes && (
                    <View style={styles.permChip}>
                      <MaterialCommunityIcons name="pencil-outline" size={12} color="#005953" />
                      <Text style={styles.permText}>Clinical Notes</Text>
                    </View>
                  )}
                  {member.permissions.can_record_vitals && (
                    <View style={styles.permChip}>
                      <MaterialCommunityIcons name="heart-pulse" size={12} color="#005953" />
                      <Text style={styles.permText}>Vitals</Text>
                    </View>
                  )}
                  {member.permissions.can_administer_medications && (
                    <View style={styles.permChip}>
                      <MaterialCommunityIcons name="pill" size={12} color="#005953" />
                      <Text style={styles.permText}>Medications</Text>
                    </View>
                  )}
                  {member.permissions.can_add_orders && (
                    <View style={styles.permChip}>
                      <MaterialCommunityIcons name="playlist-plus" size={12} color="#005953" />
                      <Text style={styles.permText}>Add Orders</Text>
                    </View>
                  )}
                </View>

                {/* Validity Footer */}
                <View style={styles.memberFooter}>
                  <View style={styles.validityTag}>
                    <MaterialCommunityIcons name="calendar-check-outline" size={13} color="#64748B" />
                    <Text style={styles.validityText}>{member.valid_till}</Text>
                  </View>
                  <Text style={styles.phoneText}>{member.phone}</Text>
                </View>
              </View>
            );
          })
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 14,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  backButton: {
    padding: 6,
    marginRight: 8,
  },
  headerTitleWrap: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  ordersIconBtn: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#E6F7F5',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  attendingBanner: {
    backgroundColor: '#005953',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#005953',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
  },
  attendingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  attendingAvatarBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  primaryPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginBottom: 4,
  },
  primaryPillText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  attendingName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  attendingSpecialty: {
    fontSize: 12,
    color: '#E6F7F5',
    marginTop: 2,
  },
  quickActionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  assignMemberBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#005953',
    borderRadius: 10,
    paddingVertical: 12,
    marginRight: 6,
  },
  assignMemberText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
    marginLeft: 6,
  },
  viewOrdersBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#005953',
    borderRadius: 10,
    paddingVertical: 12,
    marginLeft: 6,
  },
  viewOrdersText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#005953',
    marginLeft: 6,
  },
  filterScroll: {
    marginBottom: 14,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginRight: 8,
  },
  filterPillActive: {
    backgroundColor: '#005953',
    borderColor: '#005953',
  },
  filterPillText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
  filterPillTextActive: {
    color: '#FFFFFF',
  },
  listHeader: {
    marginBottom: 12,
  },
  listTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  listSub: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  loadingWrap: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 13,
    color: '#64748B',
  },
  emptyWrap: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#475569',
    marginTop: 12,
  },
  emptySub: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 4,
  },
  memberCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 2,
  },
  memberCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  memberIdentity: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  memberAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 10,
  },
  avatarFallback: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E6F7F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  avatarInitial: {
    fontSize: 18,
    fontWeight: '700',
    color: '#005953',
  },
  memberMeta: {
    flex: 1,
  },
  memberName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  roleBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginTop: 3,
  },
  roleText: {
    fontSize: 11,
    fontWeight: '700',
  },
  cardHeaderActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  phoneIconBtn: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#E6F7F5',
    marginLeft: 6,
  },
  removeIconBtn: {
    padding: 8,
    borderRadius: 8,
    marginLeft: 4,
  },
  permissionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  permChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 6,
    marginBottom: 6,
  },
  permText: {
    fontSize: 11,
    color: '#334155',
    marginLeft: 4,
  },
  memberFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  validityTag: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  validityText: {
    fontSize: 11,
    color: '#64748B',
    marginLeft: 4,
  },
  phoneText: {
    fontSize: 12,
    color: '#475569',
    fontWeight: '500',
  },
});

export default CareTeamScreen;
