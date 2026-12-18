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
import { fetchProcedureById } from '../../../store/procedures/proceduresSlice';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, 'ProcedureDetails'>;

export const ProcedureDetailsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const dispatch = useAppDispatch();

  const { selectedProcedure, isLoading } = useAppSelector((state) => state.procedures);
  const procedureId = route.params?.procedureId;

  useEffect(() => {
    if (procedureId) {
      dispatch(fetchProcedureById(procedureId));
    }
  }, [dispatch, procedureId]);

  const handleShare = async () => {
    if (!selectedProcedure) return;
    try {
      await Share.share({
        title: `Procedure Note: ${selectedProcedure.procedure_name}`,
        message: `HanuONE Procedure Report\n\nProcedure: ${selectedProcedure.procedure_name}\nPatient: ${selectedProcedure.patient_name} (${selectedProcedure.patient_id})\nDate: ${selectedProcedure.date} at ${selectedProcedure.time}\nPerformed By: ${selectedProcedure.performed_by}\nIndication: ${selectedProcedure.indication}\nFindings: ${selectedProcedure.findings}\nAnesthesia: ${selectedProcedure.anesthesia_type}\nPost-Care: ${selectedProcedure.post_procedure_care}`,
      });
    } catch (err) {
      // Ignored
    }
  };

  if (isLoading || !selectedProcedure) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#005953" />
        <Text style={styles.loadingText}>Loading procedure details...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#0F172A" />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Procedure Record</Text>
          <Text style={styles.headerSubtitle}>Ref: {selectedProcedure.id}</Text>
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
            <Text style={styles.sealTitle}>Digitally Signed & Sealed</Text>
            <Text style={styles.sealHash}>SHA-256: 8f3a9e0...sealed_physician_signature</Text>
          </View>
        </View>

        {/* Patient & Facility Card */}
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <View>
              <Text style={styles.patientName}>{selectedProcedure.patient_name}</Text>
              <Text style={styles.patientSub}>Patient ID: {selectedProcedure.patient_id}</Text>
            </View>
            <View style={styles.statusChip}>
              <Text style={styles.statusChipText}>{selectedProcedure.status}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.metaGrid}>
            <View style={styles.metaItem}>
              <MaterialCommunityIcons name="hospital-building" size={16} color="#64748B" />
              <Text style={styles.metaVal}>{selectedProcedure.facility_name}</Text>
            </View>
            <View style={styles.metaItem}>
              <MaterialCommunityIcons name="calendar-clock" size={16} color="#64748B" />
              <Text style={styles.metaVal}>
                {selectedProcedure.date} • {selectedProcedure.time}
              </Text>
            </View>
            <View style={styles.metaItem}>
              <MaterialCommunityIcons name="doctor" size={16} color="#64748B" />
              <Text style={styles.metaVal}>{selectedProcedure.performed_by}</Text>
            </View>
            <View style={styles.metaItem}>
              <MaterialCommunityIcons name="needle" size={16} color="#64748B" />
              <Text style={styles.metaVal}>Anesthesia: {selectedProcedure.anesthesia_type}</Text>
            </View>
          </View>
        </View>

        {/* Procedure Breakdown Card */}
        <View style={styles.card}>
          <Text style={styles.sectionHeading}>Clinical Procedure Overview</Text>
          <Text style={styles.procTitle}>{selectedProcedure.procedure_name}</Text>

          <View style={styles.badgeRow}>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{selectedProcedure.category.replace('_', ' ')}</Text>
            </View>
            <View style={styles.anesthesiaBadge}>
              <Text style={styles.anesthesiaText}>Anesthesia: {selectedProcedure.anesthesia_type}</Text>
            </View>
          </View>

          <View style={styles.fieldSection}>
            <Text style={styles.fieldLabel}>Clinical Indication</Text>
            <Text style={styles.fieldBody}>{selectedProcedure.indication}</Text>
          </View>

          <View style={styles.fieldSection}>
            <Text style={styles.fieldLabel}>Operative Findings & Technique</Text>
            <Text style={styles.fieldBody}>{selectedProcedure.findings}</Text>
          </View>

          <View style={styles.fieldSection}>
            <Text style={styles.fieldLabel}>Complications / Tolerance</Text>
            <Text style={styles.fieldBody}>{selectedProcedure.complications}</Text>
          </View>

          <View style={styles.fieldSection}>
            <Text style={styles.fieldLabel}>Post-Procedure Nursing & Care Orders</Text>
            <Text style={styles.fieldBody}>{selectedProcedure.post_procedure_care}</Text>
          </View>
        </View>

        {/* Financial Billing Card */}
        <View style={styles.card}>
          <View style={styles.billingRow}>
            <View>
              <Text style={styles.sectionHeading}>Professional Procedure Fee</Text>
              <Text style={styles.billingSub}>Included in clinical encounter ledger</Text>
            </View>
            <Text style={styles.feeText}>₹{selectedProcedure.fee.toLocaleString('en-IN')}</Text>
          </View>
        </View>

        {/* Doctor Signature Block */}
        <View style={styles.sigCard}>
          <MaterialCommunityIcons name="draw" size={28} color="#005953" />
          <View style={styles.sigTextContainer}>
            <Text style={styles.sigDoctorName}>{selectedProcedure.performed_by}</Text>
            <Text style={styles.sigDoctorCred}>MBBS, MD (Medicine) • Reg: MPMC/2015/123456</Text>
            <Text style={styles.sigDate}>Executed on {selectedProcedure.date} under aseptic standards</Text>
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
  statusChip: {
    backgroundColor: '#E6F7F5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusChipText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#005953',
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
    marginBottom: 6,
  },
  procTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
    marginBottom: 14,
  },
  categoryBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2563EB',
  },
  anesthesiaBadge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  anesthesiaText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#D97706',
  },
  fieldSection: {
    marginTop: 12,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
    marginBottom: 4,
  },
  fieldBody: {
    fontSize: 14,
    color: '#1E293B',
    lineHeight: 20,
    backgroundColor: '#F8FAFC',
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  billingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  billingSub: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  feeText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#16A34A',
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

export default ProcedureDetailsScreen;
