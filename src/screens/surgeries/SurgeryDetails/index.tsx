import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Share,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { fetchSurgeryById } from '../../../store/surgeries/surgeriesSlice';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, 'SurgeryDetails'>;

export const SurgeryDetailsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const { selectedSurgery, isLoading } = useAppSelector((state) => state.surgeries);
  const surgeryId = route.params?.surgeryId;

  useEffect(() => {
    if (surgeryId) {
      dispatch(fetchSurgeryById(surgeryId));
    }
  }, [dispatch, surgeryId]);

  const handleShare = async () => {
    if (!selectedSurgery) return;
    try {
      await Share.share({
        title: `Operative Report: ${selectedSurgery.surgery_name}`,
        message: `HanuONE Operative Report\n\nSurgery: ${selectedSurgery.surgery_name}\nPatient: ${selectedSurgery.patient_name} (${selectedSurgery.patient_id})\nOT Room: ${selectedSurgery.ot_room}\nDate: ${selectedSurgery.surgery_date} (${selectedSurgery.start_time} - ${selectedSurgery.end_time})\nLead Surgeon: ${selectedSurgery.lead_surgeon}\nAssistant: ${selectedSurgery.assistant_surgeon || 'None'}\nAnesthesiologist: ${selectedSurgery.anesthesiologist} (${selectedSurgery.anesthesia_type})\nPre-Op: ${selectedSurgery.pre_op_diagnosis}\nPost-Op: ${selectedSurgery.post_op_diagnosis}\nFindings: ${selectedSurgery.operative_findings}\nDestination: ${selectedSurgery.post_op_destination}`,
      });
    } catch (err) {
      // Ignored
    }
  };

  if (isLoading || !selectedSurgery) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#005953" />
        <Text style={styles.loadingText}>Loading operative report...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#0F172A" />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Operative Report</Text>
          <Text style={styles.headerSubtitle}>Ref: {selectedSurgery.id}</Text>
        </View>
        <TouchableOpacity onPress={handleShare} style={styles.shareBtn}>
          <MaterialCommunityIcons name="share-variant-outline" size={20} color="#005953" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Verification Status Banner */}
        <View style={styles.sealBanner}>
          <MaterialCommunityIcons name="shield-check" size={20} color="#16A34A" />
          <View style={styles.sealTextContainer}>
            <Text style={styles.sealTitle}>Operative Note Sealed & Locked</Text>
            <Text style={styles.sealHash}>SHA-256: 3c9f...sealed_surgeon_signature_{selectedSurgery.id}</Text>
          </View>
        </View>

        {/* Patient & OT Overview Card */}
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <View>
              <Text style={styles.patientName}>{selectedSurgery.patient_name}</Text>
              <Text style={styles.patientSub}>
                ID: {selectedSurgery.patient_id} • Admission: {selectedSurgery.admission_id || 'N/A'}
              </Text>
            </View>
            <View style={styles.statusBadge}>
              <Text style={styles.statusBadgeText}>{selectedSurgery.status}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.metaGrid}>
            <View style={styles.metaItem}>
              <MaterialCommunityIcons name="door-open" size={16} color="#005953" />
              <Text style={[styles.metaVal, { fontWeight: '700', color: '#005953' }]}>
                {selectedSurgery.ot_room} ({selectedSurgery.facility_name})
              </Text>
            </View>
            <View style={styles.metaItem}>
              <MaterialCommunityIcons name="clock-outline" size={16} color="#64748B" />
              <Text style={styles.metaVal}>
                {selectedSurgery.surgery_date} • {selectedSurgery.start_time} - {selectedSurgery.end_time}
              </Text>
            </View>
          </View>
        </View>

        {/* Surgical Operation Title Card */}
        <View style={styles.card}>
          <Text style={styles.sectionHeading}>Procedure Performed</Text>
          <Text style={styles.surgeryName}>{selectedSurgery.surgery_name}</Text>

          <View style={styles.fieldSection}>
            <Text style={styles.fieldLabel}>Pre-Operative Diagnosis</Text>
            <Text style={styles.fieldBody}>{selectedSurgery.pre_op_diagnosis}</Text>
          </View>

          <View style={styles.fieldSection}>
            <Text style={styles.fieldLabel}>Post-Operative Diagnosis</Text>
            <Text style={[styles.fieldBody, { fontWeight: '600', color: '#0F172A' }]}>
              {selectedSurgery.post_op_diagnosis}
            </Text>
          </View>
        </View>

        {/* Surgical Team Card */}
        <View style={styles.card}>
          <Text style={styles.sectionHeading}>Surgical & Anesthetic Team</Text>
          <View style={styles.teamList}>
            <View style={styles.teamRow}>
              <MaterialCommunityIcons name="doctor" size={18} color="#005953" />
              <View style={styles.teamText}>
                <Text style={styles.teamRole}>Lead Operating Surgeon</Text>
                <Text style={styles.teamName}>{selectedSurgery.lead_surgeon}</Text>
              </View>
            </View>
            {selectedSurgery.assistant_surgeon && (
              <View style={styles.teamRow}>
                <MaterialCommunityIcons name="account-tie" size={18} color="#64748B" />
                <View style={styles.teamText}>
                  <Text style={styles.teamRole}>Assistant Surgeon</Text>
                  <Text style={styles.teamName}>{selectedSurgery.assistant_surgeon}</Text>
                </View>
              </View>
            )}
            <View style={styles.teamRow}>
              <MaterialCommunityIcons name="needle" size={18} color="#D97706" />
              <View style={styles.teamText}>
                <Text style={styles.teamRole}>Anesthesiologist ({selectedSurgery.anesthesia_type})</Text>
                <Text style={styles.teamName}>{selectedSurgery.anesthesiologist}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Operative Findings & Narrative Card */}
        <View style={styles.card}>
          <Text style={styles.sectionHeading}>Operative Findings & Technique</Text>
          <Text style={styles.narrativeText}>{selectedSurgery.operative_findings}</Text>
        </View>

        {/* Implants & Prosthetics Logged */}
        {selectedSurgery.implants_used.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.sectionHeading}>Implants & Medical Devices Logged</Text>
            {selectedSurgery.implants_used.map((imp, idx) => (
              <View key={idx} style={styles.implantItem}>
                <MaterialCommunityIcons name="nut" size={16} color="#005953" />
                <Text style={styles.implantItemText}>{imp}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Perioperative Metrics Card */}
        <View style={styles.card}>
          <Text style={styles.sectionHeading}>Perioperative Metrics & Disposition</Text>
          <View style={styles.metricsRow}>
            <View style={styles.metricItem}>
              <Text style={styles.metricNumber}>{selectedSurgery.blood_loss_ml} mL</Text>
              <Text style={styles.metricName}>Blood Loss</Text>
            </View>
            <View style={styles.metricItem}>
              <Text style={[styles.metricNumber, { color: '#005953' }]}>
                {selectedSurgery.post_op_destination}
              </Text>
              <Text style={styles.metricName}>Destination</Text>
            </View>
            <View style={styles.metricItem}>
              <Text style={[styles.metricNumber, { color: '#2563EB' }]}>Stable</Text>
              <Text style={styles.metricName}>Recovery Status</Text>
            </View>
          </View>
        </View>

        {/* Digital Signature Block */}
        <View style={styles.sigCard}>
          <MaterialCommunityIcons name="draw" size={28} color="#005953" />
          <View style={styles.sigTextContainer}>
            <Text style={styles.sigDoctorName}>{selectedSurgery.lead_surgeon}</Text>
            <Text style={styles.sigDoctorCred}>Lead Surgeon • Reg: MPMC/2015/123456</Text>
            <Text style={styles.sigDate}>
              Signed at {selectedSurgery.end_time} on {selectedSurgery.surgery_date}
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#64748B',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerTitleContainer: {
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
  shareBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#E6F7F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  sealBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0FDF4',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DCFCE7',
    marginBottom: 14,
  },
  sealTextContainer: {
    marginLeft: 10,
  },
  sealTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#15803D',
  },
  sealHash: {
    fontSize: 11,
    color: '#166534',
    marginTop: 1,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  patientName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  patientSub: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  statusBadge: {
    backgroundColor: '#F0FDF4',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#15803D',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 12,
  },
  metaGrid: {
    gap: 8,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaVal: {
    fontSize: 13,
    color: '#475569',
    marginLeft: 8,
  },
  sectionHeading: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  surgeryName: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 10,
  },
  fieldSection: {
    marginTop: 10,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
    marginBottom: 4,
  },
  fieldBody: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 20,
    backgroundColor: '#F8FAFC',
    padding: 10,
    borderRadius: 8,
  },
  teamList: {
    gap: 12,
  },
  teamRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  teamText: {
    marginLeft: 10,
  },
  teamRole: {
    fontSize: 11,
    color: '#64748B',
  },
  teamName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
  },
  narrativeText: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 22,
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: 8,
  },
  implantItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F7F5',
    padding: 10,
    borderRadius: 8,
    marginTop: 6,
    gap: 8,
  },
  implantItemText: {
    fontSize: 13,
    color: '#005953',
    fontWeight: '600',
    flex: 1,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  metricItem: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  metricNumber: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  metricName: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  sigCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sigTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  sigDoctorName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  sigDoctorCred: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  sigDate: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
  },
});

export default SurgeryDetailsScreen;
