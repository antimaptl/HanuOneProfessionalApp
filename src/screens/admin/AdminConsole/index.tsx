import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const AdminConsoleScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  const [activeConsoleTab, setActiveConsoleTab] = useState<
    'VERIFICATION' | 'CRM_PLANS' | 'MARKETPLACE' | 'RECONCILIATION' | 'AUDIT_LOGS'
  >('VERIFICATION');

  const auditEvents = [
    {
      id: 'AUD-891',
      actor: 'Dr. Mohammed Kaif (MCI-2018-8472)',
      action: 'RECORD_VIEWED',
      target: 'PAT-001245 (Priya Sharma)',
      timestamp: 'Today 10:15 AM',
      ip: '106.51.78.22',
      status: 'AUTHORIZED',
    },
    {
      id: 'AUD-890',
      actor: 'Dr. Mohammed Kaif',
      action: 'CROSS_DOCTOR_ACCESS_GRANTED',
      target: 'Dr. Sunita Rao (Cardiology)',
      timestamp: 'Today 09:30 AM',
      ip: '106.51.78.22',
      status: 'CONSENT_VERIFIED',
    },
    {
      id: 'AUD-889',
      actor: 'HanuONE AI Core',
      action: 'AI_OCR_EXTRACTION_PERFORMED',
      target: 'DOC-LAB-102 (Discharge Summary)',
      timestamp: 'Today 08:30 AM',
      ip: 'Internal Worker Node 04',
      status: 'VERIFIED_BY_PHYSICIAN',
    },
    {
      id: 'AUD-888',
      actor: 'Finance Gateway IMPS',
      action: 'SETTLEMENT_BATCH_DISBURSED',
      target: 'SET-2026-101 (₹39,950)',
      timestamp: 'Yesterday 04:00 PM',
      ip: 'HDFC Node',
      status: 'CONFIRMED',
    },
  ];

  const pendingDoctors = [
    {
      id: 'DOC-VER-01',
      name: 'Dr. Mohammed Kaif',
      council: 'Karnataka Medical Council (KMC-84729)',
      degree: 'MBBS, MD (Medicine), DM (Cardiology)',
      docs: 'Aadhaar, Degree Certificate, Council Registration',
      status: 'VERIFIED',
    },
    {
      id: 'DOC-VER-02',
      name: 'Dr. Meera Nambiar',
      council: 'Maharashtra Medical Council (MMC-55120)',
      degree: 'MBBS, DNB (Pediatrics)',
      docs: 'Medical Registration, Degree',
      status: 'PENDING_REVIEW',
    },
  ];

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>HanuONE Admin Operations</Text>
          <Text style={styles.headerSubtitle}>Governance, Verification & Audit Console (A01–A06)</Text>
        </View>
        <View style={styles.adminBadge}>
          <MaterialCommunityIcons name="security" size={14} color="#FFFFFF" />
          <Text style={styles.adminBadgeText}>Super Admin</Text>
        </View>
      </View>

      {/* Console Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsStrip}>
        {[
          { key: 'VERIFICATION', label: 'A01 Doctor KYC' },
          { key: 'CRM_PLANS', label: 'A02 CRM Quotas' },
          { key: 'MARKETPLACE', label: 'A03/04 Marketplace' },
          { key: 'RECONCILIATION', label: 'A05 Finance Recon' },
          { key: 'AUDIT_LOGS', label: 'A06 Security Audit' },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tabBtn, activeConsoleTab === tab.key && styles.tabBtnActive]}
            onPress={() => setActiveConsoleTab(tab.key as any)}
          >
            <Text style={[styles.tabText, activeConsoleTab === tab.key && styles.tabTextActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* A01: Doctor Professional Verification */}
        {activeConsoleTab === 'VERIFICATION' && (
          <View>
            <Text style={styles.sectionHeader}>A01 | Professional Verification Queue</Text>
            {pendingDoctors.map((doc) => (
              <View key={doc.id} style={styles.card}>
                <View style={styles.cardTopRow}>
                  <Text style={styles.docName}>{doc.name}</Text>
                  <View
                    style={[
                      styles.statusPill,
                      doc.status === 'VERIFIED' ? styles.pillVerified : styles.pillPending,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusPillText,
                        doc.status === 'VERIFIED' ? styles.textVerified : styles.textPending,
                      ]}
                    >
                      {doc.status}
                    </Text>
                  </View>
                </View>
                <Text style={styles.docSub}>{doc.degree}</Text>
                <Text style={styles.docSub}>{doc.council}</Text>
                <Text style={styles.docDocs}>Attached: {doc.docs}</Text>

                <View style={styles.actionRow}>
                  <TouchableOpacity
                    style={styles.actionBtnOutline}
                    onPress={() => Alert.alert('Documents Viewer', `Viewing KYC attachments for ${doc.name}`)}
                  >
                    <Text style={styles.actionBtnOutlineText}>Inspect Documents</Text>
                  </TouchableOpacity>
                  {doc.status !== 'VERIFIED' && (
                    <TouchableOpacity
                      style={styles.actionBtnSolid}
                      onPress={() => Alert.alert('KYC Verified', `${doc.name} approved and doctor badge issued.`)}
                    >
                      <Text style={styles.actionBtnSolidText}>Approve KYC</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}
          </View>
        )}

        {/* A02: CRM Plans & Quotas */}
        {activeConsoleTab === 'CRM_PLANS' && (
          <View>
            <Text style={styles.sectionHeader}>A02 | CRM Plan & Entitlement Management</Text>
            <View style={styles.card}>
              <Text style={styles.docName}>Active Professional Tier</Text>
              <Text style={styles.docSub}>Subscription plan assigned to Dr. Mohammed Kaif</Text>
              <View style={styles.quotaRow}>
                <Text style={styles.quotaLabel}>EHR Storage Quota:</Text>
                <Text style={styles.quotaVal}>2.4 GB / 50 GB (5%)</Text>
              </View>
              <View style={styles.quotaRow}>
                <Text style={styles.quotaLabel}>Active Inpatients Cap:</Text>
                <Text style={styles.quotaVal}>12 / 100 Beds</Text>
              </View>
              <View style={styles.quotaRow}>
                <Text style={styles.quotaLabel}>AI Document Processing:</Text>
                <Text style={styles.quotaVal}>Unlimited (Enterprise Gated)</Text>
              </View>

              <TouchableOpacity
                style={[styles.actionBtnSolid, { marginTop: 12 }]}
                onPress={() => Alert.alert('Entitlement', 'Custom physician quota updated.')}
              >
                <Text style={styles.actionBtnSolidText}>Grant Storage Extension</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* A03 & A04: Marketplace Operations */}
        {activeConsoleTab === 'MARKETPLACE' && (
          <View>
            <Text style={styles.sectionHeader}>A03 & A04 | Marketplace Operations Console</Text>
            <View style={styles.card}>
              <Text style={styles.docName}>Live Dispatch Triage Queue</Text>
              <Text style={styles.docSub}>4 on-demand teleconsults and 2 emergency cases dispatched.</Text>
              <View style={styles.statsGrid}>
                <View style={styles.statBox}>
                  <Text style={styles.statNumber}>98.4%</Text>
                  <Text style={styles.statCaption}>SLA Met</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statNumber}>1.8 min</Text>
                  <Text style={styles.statCaption}>Avg Response</Text>
                </View>
              </View>
              <TouchableOpacity
                style={[styles.actionBtnSolid, { marginTop: 12 }]}
                onPress={() => navigation.navigate('AssignmentInbox' as any)}
              >
                <Text style={styles.actionBtnSolidText}>Open Real-Time Job Inbox</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* A05: Reconciliation Console */}
        {activeConsoleTab === 'RECONCILIATION' && (
          <View>
            <Text style={styles.sectionHeader}>A05 | Financial Settlement Reconciliation</Text>
            <View style={styles.card}>
              <Text style={styles.docName}>Weekly Payout Batch: SET-2026-101</Text>
              <Text style={styles.docSub}>Disbursed via HDFC Instant IMPS Payout API</Text>
              <View style={styles.quotaRow}>
                <Text style={styles.quotaLabel}>Gross Consultations:</Text>
                <Text style={styles.quotaVal}>₹47,000</Text>
              </View>
              <View style={styles.quotaRow}>
                <Text style={styles.quotaLabel}>TDS Deduction (10% Sec 194J):</Text>
                <Text style={styles.quotaVal}>-₹4,700</Text>
              </View>
              <View style={styles.quotaRow}>
                <Text style={styles.quotaLabel}>Platform Fee (5%):</Text>
                <Text style={styles.quotaVal}>-₹2,350</Text>
              </View>
              <View style={[styles.quotaRow, { borderTopWidth: 1, borderTopColor: '#E2E8F0', paddingTop: 6 }]}>
                <Text style={[styles.quotaLabel, { fontWeight: 'bold' }]}>Net Credited:</Text>
                <Text style={[styles.quotaVal, { color: '#005953', fontWeight: 'bold' }]}>₹39,950</Text>
              </View>

              <TouchableOpacity
                style={[styles.actionBtnOutline, { marginTop: 12 }]}
                onPress={() => Alert.alert('Reconciliation Checked', 'Zero gateway variance detected. Bank UTR matched.')}
              >
                <Text style={styles.actionBtnOutlineText}>Run Gateway Audit Verification</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* A06: Security & Access Audit Viewer */}
        {activeConsoleTab === 'AUDIT_LOGS' && (
          <View>
            <Text style={styles.sectionHeader}>A06 | Immutable Security & Access Audit Log</Text>
            {auditEvents.map((ev) => (
              <View key={ev.id} style={styles.auditCard}>
                <View style={styles.cardTopRow}>
                  <Text style={styles.auditAction}>{ev.action}</Text>
                  <Text style={styles.auditTime}>{ev.timestamp}</Text>
                </View>
                <Text style={styles.auditActor}>Actor: {ev.actor}</Text>
                <Text style={styles.auditTarget}>Target: {ev.target}</Text>
                <View style={styles.auditFooter}>
                  <Text style={styles.auditIp}>IP: {ev.ip}</Text>
                  <View style={styles.auditStatusBadge}>
                    <Text style={styles.auditStatusText}>{ev.status}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 48,
    paddingBottom: 16,
    backgroundColor: '#1E293B',
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  backBtn: {
    padding: 6,
  },
  headerTitleWrap: {
    flex: 1,
    marginLeft: 10,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
  },
  adminBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DC2626',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  adminBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  tabsStrip: {
    backgroundColor: '#1E293B',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  tabBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    marginRight: 6,
    backgroundColor: '#334155',
  },
  tabBtnActive: {
    backgroundColor: '#00A884',
  },
  tabText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#94A3B8',
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 50,
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#F8FAFC',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 12,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  docName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  docSub: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  docDocs: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 4,
  },
  statusPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  pillVerified: {
    backgroundColor: '#064E3B',
  },
  pillPending: {
    backgroundColor: '#78350F',
  },
  statusPillText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  textVerified: {
    color: '#6EE7B7',
  },
  textPending: {
    color: '#FCD34D',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  actionBtnOutline: {
    flex: 1,
    height: 38,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#475569',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionBtnOutlineText: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '600',
  },
  actionBtnSolid: {
    flex: 1,
    height: 38,
    borderRadius: 6,
    backgroundColor: '#00A884',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionBtnSolidText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  quotaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  quotaLabel: {
    fontSize: 12,
    color: '#94A3B8',
  },
  quotaVal: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#0F172A',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00A884',
  },
  statCaption: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 2,
  },
  auditCard: {
    backgroundColor: '#1E293B',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#00A884',
  },
  auditAction: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#38BDF8',
  },
  auditTime: {
    fontSize: 10,
    color: '#64748B',
  },
  auditActor: {
    fontSize: 11,
    color: '#E2E8F0',
    marginTop: 4,
  },
  auditTarget: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
  },
  auditFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: '#334155',
  },
  auditIp: {
    fontSize: 10,
    color: '#64748B',
  },
  auditStatusBadge: {
    backgroundColor: '#0F172A',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  auditStatusText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#4ADE80',
  },
});

export default AdminConsoleScreen;
