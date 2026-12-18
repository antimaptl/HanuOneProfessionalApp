import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  ActivityIndicator,
  RefreshControl,
  Alert,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  fetchCareTeamInstructions,
  createCareTeamInstruction,
  updateInstructionStatus,
} from '../../../store/careTeam/careTeamSlice';
import { CareTeamInstructionItem } from '../../../api/mock/mockData';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, 'CareTeamInstructions'>;

const CATEGORIES = [
  { key: 'ALL', label: 'All Orders' },
  { key: 'STAT_ORDER', label: 'STAT Orders' },
  { key: 'VITALS_MONITORING', label: 'Vitals Monitoring' },
  { key: 'DIET', label: 'Dietary' },
  { key: 'NURSING_CARE', label: 'Nursing Care' },
];

export const InstructionsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const { instructions, isLoading, isSaving } = useAppSelector((state) => state.careTeam);
  const admissionId = route.params?.admissionId || 'ADM-2026-001';
  const patientId = route.params?.patientId || 'PAT-001245';

  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [refreshing, setRefreshing] = useState(false);

  // Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [orderTitle, setOrderTitle] = useState('');
  const [orderCategory, setOrderCategory] = useState<'STAT_ORDER' | 'VITALS_MONITORING' | 'DIET' | 'NURSING_CARE' | 'MEDICATION_ADMIN'>('NURSING_CARE');
  const [orderPriority, setOrderPriority] = useState<'HIGH' | 'MEDIUM' | 'ROUTINE'>('ROUTINE');
  const [assignedRole, setAssignedRole] = useState('Duty Ward Nurse');
  const [instructionText, setInstructionText] = useState('');

  useEffect(() => {
    dispatch(fetchCareTeamInstructions({ admissionId, category: selectedCategory }));
  }, [dispatch, admissionId, selectedCategory]);

  const onRefresh = async () => {
    setRefreshing(true);
    await dispatch(fetchCareTeamInstructions({ admissionId, category: selectedCategory }));
    setRefreshing(false);
  };

  const handleMarkExecuted = async (item: CareTeamInstructionItem) => {
    try {
      await dispatch(
        updateInstructionStatus({
          id: item.id,
          status: 'EXECUTED',
        })
      ).unwrap();

      Alert.alert('Order Executed', `Order "${item.title}" marked as completed.`);
    } catch (err: any) {
      Alert.alert('Action Failed', err?.message || 'Could not update order status.');
    }
  };

  const handleCreateOrder = async () => {
    if (!orderTitle.trim() || !instructionText.trim()) {
      Alert.alert('Missing Fields', 'Please enter an order title and detailed instruction text.');
      return;
    }

    try {
      await dispatch(
        createCareTeamInstruction({
          admission_id: admissionId,
          patient_id: patientId,
          title: orderTitle.trim(),
          category: orderCategory,
          priority: orderPriority,
          assigned_to_role: assignedRole.trim(),
          instruction_text: instructionText.trim(),
        })
      ).unwrap();

      setShowAddModal(false);
      setOrderTitle('');
      setInstructionText('');
      Alert.alert('Order Created', 'Clinical care-team instruction dispatched.');
    } catch (err: any) {
      Alert.alert('Create Failed', err?.message || 'Could not add instruction.');
    }
  };

  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'HIGH':
        return { bg: '#FEE2E2', text: '#DC2626', label: 'STAT / HIGH' };
      case 'MEDIUM':
        return { bg: '#FEF3C7', text: '#D97706', label: 'Medium' };
      default:
        return { bg: '#E6F7F5', text: '#005953', label: 'Routine' };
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
          <Text style={styles.headerTitle}>Care-Team Orders</Text>
          <Text style={styles.headerSubtitle}>Priya Sharma • Ward 402-A</Text>
        </View>
        <TouchableOpacity style={styles.addOrderBtn} onPress={() => setShowAddModal(true)}>
          <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#005953']} />}
      >
        {/* Category Filter Pills */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.key;
            return (
              <TouchableOpacity
                key={cat.key}
                style={[styles.categoryPill, active && styles.categoryPillActive]}
                onPress={() => setSelectedCategory(cat.key)}
              >
                <Text style={[styles.categoryPillText, active && styles.categoryPillTextActive]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Standing Orders & Instructions ({instructions.length})</Text>
          <Text style={styles.sectionSub}>Audited clinical execution log</Text>
        </View>

        {isLoading && !refreshing ? (
          <View style={styles.loadingWrap}>
            <ActivityIndicator size="large" color="#005953" />
            <Text style={styles.loadingText}>Fetching care-team instructions...</Text>
          </View>
        ) : instructions.length === 0 ? (
          <View style={styles.emptyWrap}>
            <MaterialCommunityIcons name="clipboard-text-outline" size={54} color="#CBD5E1" />
            <Text style={styles.emptyTitle}>No Orders in this Category</Text>
            <Text style={styles.emptySub}>Tap '+' to prescribe new instructions for nursing or specialists</Text>
          </View>
        ) : (
          instructions.map((item) => {
            const pr = getPriorityStyle(item.priority);
            const isExecuted = item.status === 'EXECUTED';

            return (
              <View key={item.id} style={styles.orderCard}>
                {/* Top Strip */}
                <View style={styles.orderCardHeader}>
                  <View style={styles.headerLeft}>
                    <View style={[styles.priorityBadge, { backgroundColor: pr.bg }]}>
                      <Text style={[styles.priorityText, { color: pr.text }]}>{pr.label}</Text>
                    </View>
                    <Text style={styles.categoryTag}>{item.category.replace('_', ' ')}</Text>
                  </View>
                  <View style={[styles.statusTag, isExecuted ? styles.statusExecuted : styles.statusPending]}>
                    <MaterialCommunityIcons
                      name={isExecuted ? 'check-circle' : 'clock-outline'}
                      size={12}
                      color={isExecuted ? '#005953' : '#D97706'}
                    />
                    <Text style={[styles.statusTagText, { color: isExecuted ? '#005953' : '#D97706' }]}>
                      {isExecuted ? 'Executed' : 'Pending'}
                    </Text>
                  </View>
                </View>

                {/* Title & Body */}
                <Text style={styles.orderTitle}>{item.title}</Text>
                <Text style={styles.orderBody}>{item.instruction_text}</Text>

                {/* Assigned To Meta */}
                <View style={styles.assignedBox}>
                  <MaterialCommunityIcons name="account-arrow-right-outline" size={16} color="#005953" />
                  <Text style={styles.assignedText}>Assigned: {item.assigned_to_role}</Text>
                </View>

                {/* Footer Strip */}
                <View style={styles.orderFooter}>
                  <Text style={styles.dateStamp}>
                    By {item.created_by_doctor} • {new Date(item.created_at).toLocaleDateString()}
                  </Text>
                  {!isExecuted && (
                    <TouchableOpacity
                      style={styles.markDoneBtn}
                      onPress={() => handleMarkExecuted(item)}
                    >
                      <MaterialCommunityIcons name="check" size={14} color="#FFFFFF" />
                      <Text style={styles.markDoneText}>Mark Executed</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            );
          })
        )}
      </ScrollView>

      {/* Add Order Modal */}
      <Modal visible={showAddModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <ScrollView contentContainerStyle={styles.modalScroll}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>New Care-Team Order</Text>
                <TouchableOpacity onPress={() => setShowAddModal(false)}>
                  <MaterialCommunityIcons name="close" size={22} color="#64748B" />
                </TouchableOpacity>
              </View>

              <Text style={styles.inputLabel}>Order Title *</Text>
              <TextInput
                style={styles.inputField}
                placeholder="e.g. Peak flow spirometry, Low-salt diet..."
                placeholderTextColor="#94A3B8"
                value={orderTitle}
                onChangeText={setOrderTitle}
              />

              <Text style={styles.inputLabel}>Category</Text>
              <View style={styles.pillRow}>
                {(['STAT_ORDER', 'VITALS_MONITORING', 'DIET', 'NURSING_CARE'] as const).map((cat) => {
                  const active = orderCategory === cat;
                  return (
                    <TouchableOpacity
                      key={cat}
                      style={[styles.smallPill, active && styles.smallPillActive]}
                      onPress={() => setOrderCategory(cat)}
                    >
                      <Text style={[styles.smallPillText, active && styles.smallPillTextActive]}>
                        {cat.replace('_', ' ')}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text style={styles.inputLabel}>Priority Level</Text>
              <View style={styles.pillRow}>
                {(['HIGH', 'MEDIUM', 'ROUTINE'] as const).map((pr) => {
                  const active = orderPriority === pr;
                  return (
                    <TouchableOpacity
                      key={pr}
                      style={[styles.smallPill, active && styles.smallPillActive]}
                      onPress={() => setOrderPriority(pr)}
                    >
                      <Text style={[styles.smallPillText, active && styles.smallPillTextActive]}>{pr}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text style={styles.inputLabel}>Assign to Role / Professional</Text>
              <TextInput
                style={styles.inputField}
                placeholder="e.g. Sister Priya Singh, Duty Nurse, Dietitian..."
                placeholderTextColor="#94A3B8"
                value={assignedRole}
                onChangeText={setAssignedRole}
              />

              <Text style={styles.inputLabel}>Detailed Instruction Text *</Text>
              <TextInput
                style={[styles.inputField, { minHeight: 80, textAlignVertical: 'top' }]}
                multiline
                numberOfLines={3}
                placeholder="Specific dosage, frequency, administration precautions, or observation criteria..."
                placeholderTextColor="#94A3B8"
                value={instructionText}
                onChangeText={setInstructionText}
              />

              <View style={styles.modalActions}>
                <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowAddModal(false)}>
                  <Text style={styles.cancelBtnText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.submitBtn}
                  onPress={handleCreateOrder}
                  disabled={isSaving}
                >
                  {isSaving ? (
                    <ActivityIndicator size="small" color="#FFFFFF" />
                  ) : (
                    <Text style={styles.submitBtnText}>Post Order</Text>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </View>
      </Modal>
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
  addOrderBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#005953',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  categoryScroll: {
    marginBottom: 14,
  },
  categoryPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginRight: 8,
  },
  categoryPillActive: {
    backgroundColor: '#005953',
    borderColor: '#005953',
  },
  categoryPillText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
  categoryPillTextActive: {
    color: '#FFFFFF',
  },
  sectionHeader: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  sectionSub: {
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
    textAlign: 'center',
  },
  orderCard: {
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
  orderCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginRight: 8,
  },
  priorityText: {
    fontSize: 11,
    fontWeight: '700',
  },
  categoryTag: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  statusTag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  statusExecuted: {
    backgroundColor: '#E6F7F5',
  },
  statusPending: {
    backgroundColor: '#FEF3C7',
  },
  statusTagText: {
    fontSize: 11,
    fontWeight: '700',
    marginLeft: 4,
  },
  orderTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },
  orderBody: {
    fontSize: 13,
    color: '#334155',
    lineHeight: 19,
    marginBottom: 10,
  },
  assignedBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    marginBottom: 10,
  },
  assignedText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#005953',
    marginLeft: 6,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  dateStamp: {
    fontSize: 11,
    color: '#64748B',
  },
  markDoneBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#005953',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  markDoneText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
    marginLeft: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  modalScroll: {
    width: '100%',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    width: '100%',
    maxWidth: 420,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 6,
    marginTop: 8,
  },
  inputField: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0F172A',
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 6,
  },
  smallPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
    marginRight: 6,
    marginBottom: 6,
  },
  smallPillActive: {
    backgroundColor: '#005953',
  },
  smallPillText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#475569',
  },
  smallPillTextActive: {
    color: '#FFFFFF',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 16,
  },
  cancelBtn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginRight: 8,
  },
  cancelBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  submitBtn: {
    backgroundColor: '#005953',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
  },
  submitBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

export default InstructionsScreen;
