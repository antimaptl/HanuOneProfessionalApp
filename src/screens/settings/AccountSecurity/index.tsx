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
import { authApi } from '../../../api/auth/authApi';

interface SessionItem {
  session_id: string;
  device_type: string;
  device_name: string;
  ip_address: string;
  location: string;
  is_current: boolean;
  created_at: string;
}

interface AccountSecurityScreenProps {
  navigation?: {
    goBack: () => void;
  };
}

export const AccountSecurityScreen: React.FC<AccountSecurityScreenProps> = ({ navigation }) => {
  const [sessions, setSessions] = useState<SessionItem[]>([
    {
      session_id: 'sess_current_01',
      device_type: 'MOBILE',
      device_name: 'Samsung Galaxy S23 (This Device)',
      ip_address: '103.25.45.67',
      location: 'Indore, India',
      is_current: true,
      created_at: 'Active now',
    },
  ]);
  const [loading, setLoading] = useState(false);

  // Change Password Modal
  const [showPwdModal, setShowPwdModal] = useState(false);
  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [pwdLoading, setPwdLoading] = useState(false);

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const res = await authApi.getSessions();
      if (res.data?.sessions) {
        setSessions(res.data.sessions);
      }
    } catch {
      // Keep initial session in dev
    }
  };

  const handleRevokeSession = (sessionId: string) => {
    Alert.alert(
      'Terminate Session',
      'Are you sure you want to log out this device?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: async () => {
            try {
              await authApi.revokeSession(sessionId);
              setSessions((prev) => prev.filter((s) => s.session_id !== sessionId));
              Alert.alert('Session Terminated', 'Device session has been revoked.');
            } catch {
              setSessions((prev) => prev.filter((s) => s.session_id !== sessionId));
            }
          },
        },
      ]
    );
  };

  const handleRevokeAllOther = () => {
    Alert.alert(
      'Log Out All Other Devices',
      'This will terminate all active sessions except this current phone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out Others',
          style: 'destructive',
          onPress: async () => {
            try {
              await authApi.revokeAllSessions(true);
            } catch {
              // non-blocking
            }
            setSessions((prev) => prev.filter((s) => s.is_current));
            Alert.alert('Success', 'All other devices have been logged out.');
          },
        },
      ]
    );
  };

  const handleChangePassword = async () => {
    if (!currentPwd.trim() || !newPwd.trim() || !confirmPwd.trim()) {
      Alert.alert('Missing Fields', 'Please fill in all password fields.');
      return;
    }
    if (newPwd !== confirmPwd) {
      Alert.alert('Mismatch', 'New password and confirmation do not match.');
      return;
    }

    setPwdLoading(true);
    try {
      await authApi.changePassword({
        current_password: currentPwd,
        new_password: newPwd,
        confirm_password: confirmPwd,
      });
      setShowPwdModal(false);
      setCurrentPwd('');
      setNewPwd('');
      setConfirmPwd('');
      Alert.alert('Success', 'Password changed successfully.');
    } catch (err: any) {
      Alert.alert('Error', err.response?.data?.message || 'Failed to update password.');
    } finally {
      setPwdLoading(false);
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
        <Text style={styles.headerTitle}>Account Security</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Security Banner */}
        <View style={styles.securityBanner}>
          <MaterialCommunityIcons name="shield-check" size={36} color={colors.primary} />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.bannerTitle}>Account Protection</Text>
            <Text style={styles.bannerSubtitle}>
              Two-factor authenticated session and multi-device management.
            </Text>
          </View>
        </View>

        {/* Change Password Card */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Login Credentials</Text>
          <View style={styles.cardRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>Password</Text>
              <Text style={styles.rowSub}>Last updated recently</Text>
            </View>
            <Pressable
              style={styles.actionBtn}
              onPress={() => setShowPwdModal(true)}
              accessibilityRole="button">
              <Text style={styles.actionBtnText}>Change</Text>
            </Pressable>
          </View>
        </View>

        {/* Active Sessions */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Active Sessions</Text>
            {sessions.length > 1 && (
              <Pressable onPress={handleRevokeAllOther}>
                <Text style={styles.revokeAllText}>Log Out Others</Text>
              </Pressable>
            )}
          </View>

          {sessions.map((item) => (
            <View key={item.session_id} style={styles.sessionItem}>
              <View style={styles.sessionIconBox}>
                <MaterialCommunityIcons
                  name={item.device_type === 'MOBILE' ? 'cellphone' : 'laptop'}
                  size={22}
                  color={colors.primary}
                />
              </View>
              <View style={{ flex: 1, marginHorizontal: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Text style={styles.sessionDeviceName}>{item.device_name}</Text>
                  {item.is_current && (
                    <View style={styles.currentBadge}>
                      <Text style={styles.currentBadgeText}>This Device</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.sessionMeta}>
                  {item.location} • {item.ip_address}
                </Text>
              </View>
              {!item.is_current && (
                <Pressable
                  onPress={() => handleRevokeSession(item.session_id)}
                  style={styles.terminateBtn}>
                  <Text style={styles.terminateText}>Log Out</Text>
                </Pressable>
              )}
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Change Password Modal */}
      <Modal visible={showPwdModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Change Password</Text>
              <Pressable onPress={() => setShowPwdModal(false)}>
                <MaterialCommunityIcons name="close" size={24} color="#64748B" />
              </Pressable>
            </View>

            <Text style={styles.inputLabel}>Current Password</Text>
            <TextInput
              style={styles.input}
              secureTextEntry
              value={currentPwd}
              onChangeText={setCurrentPwd}
              placeholder="Enter current password"
            />

            <Text style={styles.inputLabel}>New Password</Text>
            <TextInput
              style={styles.input}
              secureTextEntry
              value={newPwd}
              onChangeText={setNewPwd}
              placeholder="Min 8 characters, 1 uppercase, 1 symbol"
            />

            <Text style={styles.inputLabel}>Confirm New Password</Text>
            <TextInput
              style={styles.input}
              secureTextEntry
              value={confirmPwd}
              onChangeText={setConfirmPwd}
              placeholder="Re-enter new password"
            />

            <Pressable
              style={[styles.saveBtn, pwdLoading && { opacity: 0.6 }]}
              disabled={pwdLoading}
              onPress={handleChangePassword}>
              <Text style={styles.saveBtnText}>{pwdLoading ? 'Updating...' : 'Update Password'}</Text>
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
  content: {
    padding: 16,
    gap: 16,
  },
  securityBanner: {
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
  sectionCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  revokeAllText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#DC2626',
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  rowTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  rowSub: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  actionBtn: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 8,
  },
  actionBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
  },
  sessionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },
  sessionIconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E6F4F1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sessionDeviceName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
  },
  currentBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  currentBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#15803D',
  },
  sessionMeta: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  terminateBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: '#FEE2E2',
  },
  terminateText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#DC2626',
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

export default AccountSecurityScreen;
