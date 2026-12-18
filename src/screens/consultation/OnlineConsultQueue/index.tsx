import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  Alert,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  fetchTeleconsultQueue,
  startTeleconsultCall,
  endTeleconsultCall,
} from '../../../store/prescription/prescriptionSlice';
import { TeleconsultQueueItem } from '../../../api/physician/teleconsultApi';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'OnlineConsultQueue'>;

export const OnlineConsultQueueScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();

  const { teleconsultQueue, isLoadingQueue } = useAppSelector((state) => state.prescription);

  const [activeTab, setActiveTab] = useState<'WAITING' | 'IN_CALL' | 'COMPLETED'>('WAITING');
  const [selectedSession, setSelectedSession] = useState<TeleconsultQueueItem | null>(null);
  const [isRoomVisible, setIsRoomVisible] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoDisabled, setIsVideoDisabled] = useState(false);
  const [callTimer, setCallTimer] = useState(0);
  const [inCallNotes, setInCallNotes] = useState('');

  useEffect(() => {
    dispatch(fetchTeleconsultQueue());
  }, [dispatch]);

  useEffect(() => {
    let interval: any = null;
    if (isRoomVisible) {
      interval = setInterval(() => {
        setCallTimer((prev) => prev + 1);
      }, 1000);
    } else {
      setCallTimer(0);
    }
    return () => clearInterval(interval);
  }, [isRoomVisible]);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartCall = async (session: TeleconsultQueueItem) => {
    try {
      setSelectedSession(session);
      await dispatch(startTeleconsultCall(session.session_id)).unwrap();
      setIsRoomVisible(true);
    } catch (err: any) {
      Alert.alert('Connection Error', err || 'Unable to establish secure WebRTC bridge.');
    }
  };

  const handleEndCall = async () => {
    if (!selectedSession) return;
    try {
      await dispatch(
        endTeleconsultCall({
          sessionId: selectedSession.session_id,
          notes: inCallNotes,
        })
      ).unwrap();
      setIsRoomVisible(false);
      Alert.alert('Call Concluded', 'Virtual consultation ended. Would you like to create an e-Prescription now?', [
        { text: 'Later', style: 'cancel' },
        {
          text: 'Open Prescription Builder',
          onPress: () =>
            navigation.navigate('PrescriptionScreen', {
              episodeId: 'EP-2026-8801',
              patientId: selectedSession.patient_id,
              patientName: selectedSession.patient_name,
            }),
        },
      ]);
    } catch (err: any) {
      setIsRoomVisible(false);
    }
  };

  const filteredQueue = teleconsultQueue.filter((item) => {
    if (activeTab === 'WAITING') return item.status === 'WAITING';
    if (activeTab === 'IN_CALL') return item.status === 'IN_CALL';
    return item.status === 'COMPLETED';
  });

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerBadge}>SCREEN D31 • TELEHEALTH</Text>
          <Text style={styles.headerTitle}>Online Consultations</Text>
        </View>
        <TouchableOpacity style={styles.refreshBtn} onPress={() => dispatch(fetchTeleconsultQueue())}>
          <Text style={styles.refreshIcon}>↻</Text>
        </TouchableOpacity>
      </View>

      {/* Segmented Queue Tabs */}
      <View style={styles.tabsRow}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'WAITING' && styles.tabButtonActive]}
          onPress={() => setActiveTab('WAITING')}>
          <Text style={[styles.tabText, activeTab === 'WAITING' && styles.tabTextActive]}>
            Waiting ({teleconsultQueue.filter((q) => q.status === 'WAITING').length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'IN_CALL' && styles.tabButtonActive]}
          onPress={() => setActiveTab('IN_CALL')}>
          <Text style={[styles.tabText, activeTab === 'IN_CALL' && styles.tabTextActive]}>
            In Call ({teleconsultQueue.filter((q) => q.status === 'IN_CALL').length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'COMPLETED' && styles.tabButtonActive]}
          onPress={() => setActiveTab('COMPLETED')}>
          <Text style={[styles.tabText, activeTab === 'COMPLETED' && styles.tabTextActive]}>
            Completed ({teleconsultQueue.filter((q) => q.status === 'COMPLETED').length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Queue List */}
      <ScrollView style={styles.scrollArea} showsVerticalScrollIndicator={false}>
        {isLoadingQueue ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#005953" />
            <Text style={styles.loadingText}>Syncing Telehealth Room...</Text>
          </View>
        ) : filteredQueue.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>🩺</Text>
            <Text style={styles.emptyTitle}>No patients in this queue</Text>
            <Text style={styles.emptySubtitle}>Patients waiting for virtual consultations will show up here in real time.</Text>
          </View>
        ) : (
          filteredQueue.map((item) => (
            <View key={item.session_id} style={styles.patientCard}>
              <View style={styles.patientCardTop}>
                <View style={styles.avatarWrap}>
                  <Text style={styles.avatarLetter}>{item.patient_name.charAt(0)}</Text>
                </View>
                <View style={styles.patientDetails}>
                  <Text style={styles.patientCardName}>{item.patient_name}</Text>
                  <Text style={styles.patientCardMeta}>
                    {item.patient_age} Y • {item.patient_gender} • Slot: {item.scheduled_time}
                  </Text>
                </View>
                <View style={styles.feeBadge}>
                  <Text style={styles.feeText}>₹{item.consultation_fee} PAID</Text>
                </View>
              </View>

              {/* Chief complaint & waiting timer */}
              <View style={styles.complaintBox}>
                <Text style={styles.complaintLabel}>Reason for Consult:</Text>
                <Text style={styles.complaintText}>{item.chief_complaint}</Text>
              </View>

              <View style={styles.cardFooter}>
                <View style={styles.waitingTimerBox}>
                  <Text style={styles.waitingDot}>●</Text>
                  <Text style={styles.waitingText}>
                    {item.status === 'WAITING' ? `Waiting for ${item.waiting_minutes}m` : item.status}
                  </Text>
                </View>

                {item.status === 'WAITING' && (
                  <TouchableOpacity
                    style={styles.launchCallBtn}
                    onPress={() => handleStartCall(item)}>
                    <Text style={styles.launchCallBtnText}>📹 Launch Video Call</Text>
                  </TouchableOpacity>
                )}

                {item.status === 'COMPLETED' && (
                  <TouchableOpacity
                    style={styles.viewRxBtn}
                    onPress={() =>
                      navigation.navigate('PrescriptionScreen', {
                        episodeId: 'EP-2026-8801',
                        patientId: item.patient_id,
                        patientName: item.patient_name,
                      })
                    }>
                    <Text style={styles.viewRxBtnText}>View / Refill Rx</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ))
        )}
      </ScrollView>

      {/* Simulated Virtual Video Consultation Room Modal */}
      <Modal visible={isRoomVisible} animationType="slide">
        <View style={styles.roomContainer}>
          {/* Room Top Header */}
          <View style={styles.roomHeader}>
            <View>
              <Text style={styles.roomPatientName}>{selectedSession?.patient_name}</Text>
              <Text style={styles.roomMeta}>Encrypted Telehealth Session • {selectedSession?.chief_complaint}</Text>
            </View>
            <View style={styles.liveTimerBadge}>
              <Text style={styles.liveTimerDot}>●</Text>
              <Text style={styles.liveTimerText}>{formatTimer(callTimer)}</Text>
            </View>
          </View>

          {/* Video Frames Layout */}
          <View style={styles.videoStage}>
            {/* Patient Video (Main View) */}
            <View style={styles.patientVideoTile}>
              <View style={styles.patientVideoPlaceholder}>
                <Text style={styles.placeholderAvatar}>{selectedSession?.patient_name.charAt(0)}</Text>
                <Text style={styles.placeholderName}>{selectedSession?.patient_name} (Patient)</Text>
                <Text style={styles.hdTag}>HD Video • WebRTC Active</Text>
              </View>
            </View>

            {/* Doctor Self Video (Picture-in-Picture) */}
            <View style={styles.doctorPipTile}>
              <Text style={styles.pipLabel}>You (Dr. Kaif)</Text>
              {isVideoDisabled ? (
                <Text style={styles.pipOffText}>Camera Off</Text>
              ) : (
                <Text style={styles.pipOnText}>📹 Camera On</Text>
              )}
            </View>
          </View>

          {/* In-Call Clinical Notes Drawer */}
          <View style={styles.inCallNotesBox}>
            <Text style={styles.inCallNotesTitle}>In-Call Clinical Observations</Text>
            <TextInput
              style={styles.inCallInput}
              multiline
              placeholder="Jot down symptoms, examination notes, and drug ideas while consulting..."
              placeholderTextColor="#8FA3A1"
              value={inCallNotes}
              onChangeText={setInCallNotes}
            />
          </View>

          {/* Call Control Toolbar */}
          <View style={styles.callToolbar}>
            <TouchableOpacity
              style={[styles.toolBtn, isMuted && styles.toolBtnActive]}
              onPress={() => setIsMuted(!isMuted)}>
              <Text style={styles.toolIcon}>{isMuted ? '🔇' : '🎙️'}</Text>
              <Text style={styles.toolText}>{isMuted ? 'Unmute' : 'Mute'}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.toolBtn, isVideoDisabled && styles.toolBtnActive]}
              onPress={() => setIsVideoDisabled(!isVideoDisabled)}>
              <Text style={styles.toolIcon}>{isVideoDisabled ? '🚫' : '📹'}</Text>
              <Text style={styles.toolText}>{isVideoDisabled ? 'Enable Video' : 'Stop Video'}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.toolBtn}
              onPress={() =>
                navigation.navigate('PrescriptionScreen', {
                  episodeId: 'EP-2026-8801',
                  patientId: selectedSession?.patient_id,
                  patientName: selectedSession?.patient_name,
                })
              }>
              <Text style={styles.toolIcon}>💊</Text>
              <Text style={styles.toolText}>Build Rx</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.endCallBtn} onPress={handleEndCall}>
              <Text style={styles.endCallIcon}>📞</Text>
              <Text style={styles.endCallText}>End Call</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7F6',
  },
  header: {
    backgroundColor: '#005953',
    paddingTop: 48,
    paddingBottom: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerTitleWrap: {
    flex: 1,
    marginLeft: 12,
  },
  headerBadge: {
    color: '#80CBC4',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  refreshBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  refreshIcon: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  tabsRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E2EBE9',
  },
  tabButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 8,
  },
  tabButtonActive: {
    backgroundColor: '#E6F7F5',
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#637D7A',
  },
  tabTextActive: {
    color: '#005953',
    fontWeight: 'bold',
  },
  scrollArea: {
    flex: 1,
    padding: 16,
  },
  loadingBox: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 13,
    color: '#637D7A',
  },
  emptyCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    marginTop: 20,
  },
  emptyIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1A2E2C',
  },
  emptySubtitle: {
    fontSize: 12,
    color: '#8FA3A1',
    textAlign: 'center',
    marginTop: 4,
    lineHeight: 18,
  },
  patientCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  patientCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#E0F2F1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarLetter: {
    color: '#005953',
    fontSize: 16,
    fontWeight: 'bold',
  },
  patientDetails: {
    flex: 1,
    marginLeft: 10,
  },
  patientCardName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1A2E2C',
  },
  patientCardMeta: {
    fontSize: 11,
    color: '#637D7A',
    marginTop: 2,
  },
  feeBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  feeText: {
    color: '#2E7D32',
    fontSize: 11,
    fontWeight: 'bold',
  },
  complaintBox: {
    marginTop: 10,
    backgroundColor: '#F4F7F6',
    borderRadius: 8,
    padding: 10,
  },
  complaintLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#637D7A',
    textTransform: 'uppercase',
  },
  complaintText: {
    fontSize: 12,
    color: '#1A2E2C',
    marginTop: 2,
    fontWeight: '500',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F4F7F6',
  },
  waitingTimerBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  waitingDot: {
    fontSize: 10,
    color: '#FF9800',
    marginRight: 6,
  },
  waitingText: {
    fontSize: 11,
    color: '#637D7A',
    fontWeight: '600',
  },
  launchCallBtn: {
    backgroundColor: '#005953',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  launchCallBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  viewRxBtn: {
    backgroundColor: '#E0F2F1',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  viewRxBtnText: {
    color: '#005953',
    fontSize: 12,
    fontWeight: 'bold',
  },
  roomContainer: {
    flex: 1,
    backgroundColor: '#111B1A',
  },
  roomHeader: {
    paddingTop: 48,
    paddingHorizontal: 16,
    paddingBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 89, 83, 0.9)',
  },
  roomPatientName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  roomMeta: {
    color: '#A0D8D3',
    fontSize: 11,
    marginTop: 2,
  },
  liveTimerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  liveTimerDot: {
    color: '#E53935',
    fontSize: 10,
    marginRight: 6,
  },
  liveTimerText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
  },
  videoStage: {
    flex: 1,
    position: 'relative',
    margin: 12,
    borderRadius: 16,
    overflow: 'hidden',
  },
  patientVideoTile: {
    flex: 1,
    backgroundColor: '#1E2C2A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  patientVideoPlaceholder: {
    alignItems: 'center',
  },
  placeholderAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#005953',
    textAlign: 'center',
    lineHeight: 80,
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
  },
  placeholderName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 12,
  },
  hdTag: {
    color: '#00A884',
    fontSize: 11,
    marginTop: 4,
  },
  doctorPipTile: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 110,
    height: 140,
    backgroundColor: '#2D3F3D',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#00A884',
    padding: 8,
    justifyContent: 'space-between',
  },
  pipLabel: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  pipOffText: {
    color: '#E53935',
    fontSize: 11,
    textAlign: 'center',
  },
  pipOnText: {
    color: '#A0D8D3',
    fontSize: 11,
    textAlign: 'center',
  },
  inCallNotesBox: {
    marginHorizontal: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
    padding: 10,
    marginBottom: 8,
  },
  inCallNotesTitle: {
    color: '#A0D8D3',
    fontSize: 11,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  inCallInput: {
    color: '#fff',
    fontSize: 12,
    minHeight: 48,
    textAlignVertical: 'top',
  },
  callToolbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 10,
    backgroundColor: '#1E2C2A',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  toolBtn: {
    alignItems: 'center',
    padding: 8,
  },
  toolBtnActive: {
    backgroundColor: 'rgba(229, 57, 53, 0.2)',
    borderRadius: 8,
  },
  toolIcon: {
    fontSize: 20,
    marginBottom: 2,
  },
  toolText: {
    color: '#A0D8D3',
    fontSize: 10,
  },
  endCallBtn: {
    backgroundColor: '#E53935',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  endCallIcon: {
    color: '#fff',
    fontSize: 16,
    marginRight: 6,
  },
  endCallText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
  },
});

export default OnlineConsultQueueScreen;
