import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  fetchStaffDirectory,
  assignMember,
} from '../../../store/careTeam/careTeamSlice';
import { StaffDirectoryItem } from '../../../api/mock/mockData';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, 'AddTeamMember'>;

export const AddTeamMemberScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const { staffDirectory, isSaving } = useAppSelector((state) => state.careTeam);
  const admissionId = route.params?.admissionId || 'ADM-2026-001';
  const patientId = route.params?.patientId || 'PAT-001245';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStaff, setSelectedStaff] = useState<StaffDirectoryItem | null>(null);

  // Form State
  const [role, setRole] = useState<'DUTY_DOCTOR' | 'INPATIENT_NURSE' | 'SPECIALIST_CONSULTANT' | 'DIETITIAN' | 'PHYSIOTHERAPIST'>('DUTY_DOCTOR');
  const [validTill, setValidTill] = useState('Valid till Discharge');
  const [canViewRecords, setCanViewRecords] = useState(true);
  const [canAddClinicalNotes, setCanAddClinicalNotes] = useState(true);
  const [canRecordVitals, setCanRecordVitals] = useState(true);
  const [canAdministerMedications, setCanAdministerMedications] = useState(false);
  const [canAddOrders, setCanAddOrders] = useState(false);

  useEffect(() => {
    dispatch(fetchStaffDirectory());
  }, [dispatch]);

  const filteredStaff = staffDirectory.filter((s) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return s.name.toLowerCase().includes(q) || s.department.toLowerCase().includes(q) || s.role.toLowerCase().includes(q);
  });

  const handleSelectStaff = (staff: StaffDirectoryItem) => {
    setSelectedStaff(staff);
    setRole(staff.role);
    if (staff.role === 'INPATIENT_NURSE') {
      setCanRecordVitals(true);
      setCanAdministerMedications(true);
      setCanAddClinicalNotes(false);
      setCanAddOrders(false);
    } else if (staff.role === 'SPECIALIST_CONSULTANT') {
      setCanViewRecords(true);
      setCanAddClinicalNotes(true);
      setCanAddOrders(true);
      setCanRecordVitals(false);
    } else {
      setCanViewRecords(true);
      setCanAddClinicalNotes(true);
      setCanRecordVitals(true);
    }
  };

  const handleAssignCommit = async () => {
    if (!selectedStaff) {
      Alert.alert('Select Staff Member', 'Please select a hospital staff member from the directory.');
      return;
    }

    try {
      await dispatch(
        assignMember({
          admission_id: admissionId,
          patient_id: patientId,
          staff_id: selectedStaff.id,
          name: selectedStaff.name,
          role: role,
          specialty: selectedStaff.department,
          phone: selectedStaff.phone,
          avatar_url: selectedStaff.avatar_url,
          valid_till: validTill,
          is_primary: false,
          permissions: {
            can_view_records: canViewRecords,
            can_add_clinical_notes: canAddClinicalNotes,
            can_record_vitals: canRecordVitals,
            can_administer_medications: canAdministerMedications,
            can_add_orders: canAddOrders,
          },
        })
      ).unwrap();

      Alert.alert(
        'Staff Assigned',
        `${selectedStaff.name} has been assigned to this inpatient care team with configured EHR permissions.`,
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } catch (err: any) {
      Alert.alert('Assignment Failed', err?.message || 'Could not assign team member.');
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
          <Text style={styles.headerTitle}>Assign Care-Team Member</Text>
          <Text style={styles.headerSubtitle}>Configure staff clinical scope</Text>
        </View>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Step 1: Staff Directory Search */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="badge-account-outline" size={18} color="#005953" />
            <Text style={styles.sectionTitle}>1. Select Professional from Directory *</Text>
          </View>

          <View style={styles.searchBox}>
            <MaterialCommunityIcons name="magnify" size={20} color="#64748B" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search staff by name or department..."
              placeholderTextColor="#94A3B8"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          {/* Staff Directory Pills / Cards */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.staffScroll}>
            {filteredStaff.map((staff) => {
              const selected = selectedStaff?.id === staff.id;
              return (
                <TouchableOpacity
                  key={staff.id}
                  style={[styles.staffCard, selected && styles.staffCardSelected]}
                  onPress={() => handleSelectStaff(staff)}
                >
                  {staff.avatar_url ? (
                    <Image source={{ uri: staff.avatar_url }} style={styles.staffAvatar} />
                  ) : (
                    <View style={styles.avatarFallback}>
                      <Text style={styles.avatarInitial}>{staff.name[0]}</Text>
                    </View>
                  )}
                  <Text style={styles.staffName} numberOfLines={1}>
                    {staff.name}
                  </Text>
                  <Text style={styles.staffDept} numberOfLines={1}>
                    {staff.department}
                  </Text>
                  {selected && (
                    <View style={styles.checkBadge}>
                      <MaterialCommunityIcons name="check" size={12} color="#FFFFFF" />
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {selectedStaff && (
            <View style={styles.selectedBanner}>
              <MaterialCommunityIcons name="check-circle" size={18} color="#005953" />
              <Text style={styles.selectedBannerText}>
                Selected: <Text style={{ fontWeight: '700' }}>{selectedStaff.name}</Text> ({selectedStaff.department})
              </Text>
            </View>
          )}
        </View>

        {/* Step 2: Role Selection */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="shield-account-outline" size={18} color="#005953" />
            <Text style={styles.sectionTitle}>2. Inpatient Clinical Role</Text>
          </View>

          <View style={styles.roleGrid}>
            {[
              { key: 'DUTY_DOCTOR', label: 'Duty Doctor' },
              { key: 'INPATIENT_NURSE', label: 'Ward Nurse' },
              { key: 'SPECIALIST_CONSULTANT', label: 'Specialist' },
              { key: 'DIETITIAN', label: 'Dietitian' },
              { key: 'PHYSIOTHERAPIST', label: 'Physiotherapist' },
            ].map((r) => {
              const active = role === r.key;
              return (
                <TouchableOpacity
                  key={r.key}
                  style={[styles.roleBtn, active && styles.roleBtnActive]}
                  onPress={() => setRole(r.key as any)}
                >
                  <Text style={[styles.roleBtnText, active && styles.roleBtnTextActive]}>{r.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Step 3: Granular Scope & Permissions */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="lock-open-check-outline" size={18} color="#005953" />
            <Text style={styles.sectionTitle}>3. Clinical Scope & Permissions</Text>
          </View>

          {[
            {
              label: 'View Patient EHR & History',
              val: canViewRecords,
              set: setCanViewRecords,
              icon: 'eye-outline',
            },
            {
              label: 'Add Clinical & Progress Notes',
              val: canAddClinicalNotes,
              set: setCanAddClinicalNotes,
              icon: 'pencil-box-outline',
            },
            {
              label: 'Record & Update Vital Signs',
              val: canRecordVitals,
              set: setCanRecordVitals,
              icon: 'clipboard-pulse-outline',
            },
            {
              label: 'Administer Inpatient Medications',
              val: canAdministerMedications,
              set: setCanAdministerMedications,
              icon: 'pill',
            },
            {
              label: 'Add Ward Instructions & Orders',
              val: canAddOrders,
              set: setCanAddOrders,
              icon: 'playlist-plus',
            },
          ].map((perm, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.permissionToggleRow}
              onPress={() => perm.set(!perm.val)}
            >
              <View style={styles.permRowLeft}>
                <MaterialCommunityIcons name={perm.icon as any} size={20} color="#005953" />
                <Text style={styles.permRowLabel}>{perm.label}</Text>
              </View>
              <MaterialCommunityIcons
                name={perm.val ? 'checkbox-marked' : 'checkbox-blank-outline'}
                size={22}
                color={perm.val ? '#005953' : '#94A3B8'}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Step 4: Validity Window */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="clock-time-four-outline" size={18} color="#005953" />
            <Text style={styles.sectionTitle}>4. Access Validity Duration</Text>
          </View>

          <View style={styles.validityRow}>
            {['Valid till Discharge', '24 Hours Only', '7 Days Window'].map((v) => {
              const active = validTill === v;
              return (
                <TouchableOpacity
                  key={v}
                  style={[styles.validityBtn, active && styles.validityBtnActive]}
                  onPress={() => setValidTill(v)}
                >
                  <Text style={[styles.validityText, active && styles.validityTextActive]}>{v}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          style={styles.commitBtn}
          onPress={handleAssignCommit}
          disabled={isSaving}
        >
          {isSaving ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <>
              <MaterialCommunityIcons name="account-check-outline" size={20} color="#FFFFFF" />
              <Text style={styles.commitBtnText}>Commit Team Assignment</Text>
            </>
          )}
        </TouchableOpacity>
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
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    marginLeft: 8,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 40,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 12,
  },
  searchIcon: {
    marginRight: 6,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#0F172A',
  },
  staffScroll: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  staffCard: {
    width: 120,
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    marginRight: 10,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    position: 'relative',
  },
  staffCardSelected: {
    borderColor: '#005953',
    backgroundColor: '#E6F7F5',
  },
  staffAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginBottom: 6,
  },
  avatarFallback: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E6F7F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  avatarInitial: {
    fontSize: 18,
    fontWeight: '700',
    color: '#005953',
  },
  staffName: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
    textAlign: 'center',
  },
  staffDept: {
    fontSize: 10,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 2,
  },
  checkBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#005953',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F7F5',
    padding: 10,
    borderRadius: 8,
    marginTop: 4,
  },
  selectedBannerText: {
    fontSize: 12,
    color: '#005953',
    marginLeft: 6,
  },
  roleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  roleBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
    marginRight: 8,
    marginBottom: 8,
  },
  roleBtnActive: {
    backgroundColor: '#005953',
  },
  roleBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  roleBtnTextActive: {
    color: '#FFFFFF',
  },
  permissionToggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  permRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  permRowLabel: {
    fontSize: 13,
    color: '#1E293B',
    marginLeft: 10,
    fontWeight: '500',
  },
  validityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  validityBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    marginHorizontal: 3,
  },
  validityBtnActive: {
    backgroundColor: '#005953',
  },
  validityText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748B',
  },
  validityTextActive: {
    color: '#FFFFFF',
  },
  commitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#005953',
    borderRadius: 12,
    paddingVertical: 14,
    marginTop: 8,
    shadowColor: '#005953',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },
  commitBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    marginLeft: 8,
  },
});

export default AddTeamMemberScreen;
