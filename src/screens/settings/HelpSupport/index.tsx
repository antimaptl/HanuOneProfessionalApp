import React, { useEffect, useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../theme/colors';
import { supportApi } from '../../../api/support/supportApi';

interface TicketItem {
  ticket_id: string;
  ticket_number: string;
  category: string;
  priority: string;
  subject: string;
  status: string;
  created_at: string;
}

interface HelpSupportScreenProps {
  navigation?: {
    goBack: () => void;
  };
}

export const HelpSupportScreen: React.FC<HelpSupportScreenProps> = ({ navigation }) => {
  const [tickets, setTickets] = useState<TicketItem[]>([
    {
      ticket_id: 'tkt_sample_101',
      ticket_number: 'HNU-2026-1001',
      category: 'technical',
      priority: 'medium',
      subject: 'Inpatient rounds schedule sync question',
      status: 'open',
      created_at: 'Yesterday',
    },
  ]);
  const [loading, setLoading] = useState(false);

  // New Ticket Modal
  const [showModal, setShowModal] = useState(false);
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState<'technical' | 'billing' | 'booking' | 'other'>('technical');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      const res = await supportApi.getTickets();
      if (res.data?.tickets) {
        setTickets(res.data.tickets);
      }
    } catch {
      // Keep sample in dev
    }
  };

  const handleCreateTicket = async () => {
    if (!subject.trim() || !description.trim()) {
      Alert.alert('Required Fields', 'Please enter a ticket subject and description.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await supportApi.createTicket({
        subject: subject.trim(),
        description: description.trim(),
        category,
        priority: 'medium',
      });

      const newTicket: TicketItem = {
        ticket_id: res.data?.ticket_id || 'tkt_' + Date.now(),
        ticket_number: res.data?.ticket_number || 'HNU-2026-' + Math.floor(1000 + Math.random() * 9000),
        category,
        priority: 'medium',
        subject: subject.trim(),
        status: 'open',
        created_at: 'Just now',
      };

      setTickets((prev) => [newTicket, ...prev]);
      setShowModal(false);
      setSubject('');
      setDescription('');
      Alert.alert('Ticket Submitted', 'Our physician support specialist will respond within 24 hours.');
    } catch (err: any) {
      Alert.alert('Error', err.response?.data?.message || 'Failed to submit ticket.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <Pressable
          style={styles.backBtn}
          onPress={() => navigation?.goBack?.()}
          accessibilityRole="button"
          accessibilityLabel="Back">
          <MaterialCommunityIcons name="arrow-left" size={20} color="#0F172A" />
        </Pressable>
        <Text style={styles.headerTitle}>Help & Support</Text>
        <Pressable
          style={styles.addBtn}
          onPress={() => setShowModal(true)}
          accessibilityRole="button">
          <MaterialCommunityIcons name="plus" size={16} color={colors.white} />
          <Text style={styles.addBtnText}>New</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Support Banner */}
        <View style={styles.helpBanner}>
          <MaterialCommunityIcons name="headset" size={32} color={colors.primary} />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.bannerTitle}>Physician Desk 24/7</Text>
            <Text style={styles.bannerSubtitle}>
              Dedicated technical & billing support for HanuONE healthcare practitioners.
            </Text>
          </View>
        </View>

        {/* Existing Tickets */}
        <Text style={styles.sectionTitle}>Your Support Tickets</Text>

        {tickets.map((t) => (
          <View key={t.ticket_id} style={styles.ticketCard}>
            <View style={styles.ticketTopRow}>
              <View style={styles.numberBadge}>
                <Text style={styles.numberBadgeText}>{t.ticket_number}</Text>
              </View>
              <View
                style={[
                  styles.statusBadge,
                  t.status === 'open' ? styles.statusOpen : styles.statusClosed,
                ]}>
                <Text
                  style={[
                    styles.statusBadgeText,
                    t.status === 'open' ? styles.statusOpenText : styles.statusClosedText,
                  ]}>
                  {t.status.toUpperCase()}
                </Text>
              </View>
            </View>

            <Text style={styles.ticketSubject}>{t.subject}</Text>
            <Text style={styles.ticketMeta}>
              Category: {t.category} • Created {t.created_at}
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* New Ticket Modal */}
      <Modal visible={showModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>New Support Ticket</Text>
              <Pressable onPress={() => setShowModal(false)}>
                <MaterialCommunityIcons name="close" size={24} color="#64748B" />
              </Pressable>
            </View>

            <Text style={styles.inputLabel}>Subject</Text>
            <TextInput
              style={styles.input}
              value={subject}
              onChangeText={setSubject}
              placeholder="Brief summary of query"
            />

            <Text style={styles.inputLabel}>Category</Text>
            <View style={styles.categoryRow}>
              {(['technical', 'billing', 'booking', 'other'] as const).map((cat) => (
                <Pressable
                  key={cat}
                  onPress={() => setCategory(cat)}
                  style={[
                    styles.catChip,
                    category === cat && styles.catChipActive,
                  ]}>
                  <Text
                    style={[
                      styles.catChipText,
                      category === cat && styles.catChipTextActive,
                    ]}>
                    {cat}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.inputLabel}>Description</Text>
            <TextInput
              style={[styles.input, { height: 90, textAlignVertical: 'top' }]}
              multiline
              value={description}
              onChangeText={setDescription}
              placeholder="Provide details about the issue..."
            />

            <Pressable
              style={[styles.saveBtn, submitting && { opacity: 0.6 }]}
              disabled={submitting}
              onPress={handleCreateTicket}>
              <Text style={styles.saveBtnText}>{submitting ? 'Submitting...' : 'Submit Ticket'}</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  addBtnText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '700',
  },
  content: {
    padding: 16,
    gap: 16,
  },
  helpBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0FDFA',
    borderWidth: 1,
    borderColor: '#CCFBF1',
    borderRadius: 12,
    padding: 16,
  },
  bannerTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F766E',
  },
  bannerSubtitle: {
    fontSize: 13,
    color: '#115E59',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  ticketCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  ticketTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  numberBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  numberBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#334155',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  statusOpen: {
    backgroundColor: '#DCFCE7',
  },
  statusClosed: {
    backgroundColor: '#F1F5F9',
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  statusOpenText: {
    color: '#15803D',
  },
  statusClosedText: {
    color: '#64748B',
  },
  ticketSubject: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
    marginBottom: 4,
  },
  ticketMeta: {
    fontSize: 12,
    color: '#64748B',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0F172A',
  },
  categoryRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  catChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#F8FAFC',
  },
  catChipActive: {
    borderColor: colors.primary,
    backgroundColor: '#E6F4F1',
  },
  catChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
    textTransform: 'capitalize',
  },
  catChipTextActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  saveBtn: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  saveBtnText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 15,
  },
});

export default HelpSupportScreen;
