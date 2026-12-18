import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../theme/colors';
import AppHeader from '../../../components/ui/Header/AppHeader';
import { useAppDispatch } from '../../../store/hooks';
import { logout } from '../../../store/auth/authSlice';
import { authApi } from '../../../api/auth/authApi';
import { storageService } from '../../../services/storage/storageService';
import { ConfirmationModal } from '../../../components/ui/Modal/ConfirmationModal';
import { styles } from './Settings.styles';

interface SettingsScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
    reset?: (state: any) => void;
  };
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const [appointmentAlerts, setAppointmentAlerts] = useState(true);
  const [patientMessages, setPatientMessages] = useState(true);
  const [settlementUpdates, setSettlementUpdates] = useState(true);
  const [marketingUpdates, setMarketingUpdates] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogoutConfirm = async () => {
    setIsLoggingOut(true);
    try {
      // 1. Call Backend Logout API (POST /api/v1/auth/logout)
      await authApi.logout(false);
    } catch (err) {
      console.warn('[SettingsScreen] Backend logout call warning:', err);
    } finally {
      try {
        // 2. Clear tokens and doctor profile from AsyncStorage
        await storageService.clearAuth();
        // 3. Clear auth state in Redux
        dispatch(logout());
      } catch (e) {
        console.error('[SettingsScreen] Local storage clear error:', e);
      }
      setIsLoggingOut(false);
      setShowLogoutModal(false);

      // 4. Reset navigation stack to Login screen
      if (navigation.reset) {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
      } else {
        navigation.navigate('Login');
      }
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <AppHeader
        title="Settings"
        showBack={true}
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Account Section */}
        <Text style={styles.sectionHeader}>Account</Text>
        <View style={styles.groupCard}>
          <Pressable style={styles.rowItem} accessibilityRole="button">
            <View style={styles.rowIconBox}>
              <MaterialCommunityIcons
                name="account-edit-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <Text style={styles.rowLabel}>Edit Profile</Text>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color={colors.textMuted}
            />
          </Pressable>

          <Pressable style={styles.rowItem} accessibilityRole="button">
            <View style={styles.rowIconBox}>
              <MaterialCommunityIcons
                name="lock-reset"
                size={20}
                color={colors.primary}
              />
            </View>
            <Text style={styles.rowLabel}>Change Password</Text>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color={colors.textMuted}
            />
          </Pressable>

          <Pressable
            style={[styles.rowItem, styles.rowItemLast]}
            accessibilityRole="button">
            <View style={styles.rowIconBox}>
              <MaterialCommunityIcons
                name="account-multiple-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <Text style={styles.rowLabel}>Linked Accounts</Text>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color={colors.textMuted}
            />
          </Pressable>
        </View>

        {/* Notifications Section */}
        <Text style={styles.sectionHeader}>Notifications</Text>
        <View style={styles.groupCard}>
          <View style={styles.rowItem}>
            <View style={styles.rowIconBox}>
              <MaterialCommunityIcons
                name="bell-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <Text style={styles.rowLabel}>Appointment Alerts</Text>
            <Switch
              value={appointmentAlerts}
              onValueChange={setAppointmentAlerts}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.white}
            />
          </View>

          <View style={styles.rowItem}>
            <View style={styles.rowIconBox}>
              <MaterialCommunityIcons
                name="chat-processing-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <Text style={styles.rowLabel}>Patient Messages</Text>
            <Switch
              value={patientMessages}
              onValueChange={setPatientMessages}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.white}
            />
          </View>

          <View style={styles.rowItem}>
            <View style={styles.rowIconBox}>
              <MaterialCommunityIcons
                name="bank-check"
                size={20}
                color={colors.primary}
              />
            </View>
            <Text style={styles.rowLabel}>Settlement Updates</Text>
            <Switch
              value={settlementUpdates}
              onValueChange={setSettlementUpdates}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.white}
            />
          </View>

          <View style={[styles.rowItem, styles.rowItemLast]}>
            <View style={styles.rowIconBox}>
              <MaterialCommunityIcons
                name="bullhorn-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <Text style={styles.rowLabel}>Marketing & Product Updates</Text>
            <Switch
              value={marketingUpdates}
              onValueChange={setMarketingUpdates}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.white}
            />
          </View>
        </View>

        {/* Preferences Section */}
        <Text style={styles.sectionHeader}>Preferences</Text>
        <View style={styles.groupCard}>
          <Pressable style={styles.rowItem} accessibilityRole="button">
            <View style={styles.rowIconBox}>
              <MaterialCommunityIcons
                name="translate"
                size={20}
                color={colors.primary}
              />
            </View>
            <Text style={styles.rowLabel}>Language</Text>
            <View style={styles.rowRightValue}>
              <Text style={styles.valueText}>English</Text>
              <MaterialCommunityIcons
                name="chevron-right"
                size={18}
                color={colors.textMuted}
              />
            </View>
          </Pressable>

          <Pressable style={styles.rowItem} accessibilityRole="button">
            <View style={styles.rowIconBox}>
              <MaterialCommunityIcons
                name="palette-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <Text style={styles.rowLabel}>Theme</Text>
            <View style={styles.rowRightValue}>
              <Text style={styles.valueText}>System</Text>
              <MaterialCommunityIcons
                name="chevron-right"
                size={18}
                color={colors.textMuted}
              />
            </View>
          </Pressable>

          <Pressable
            style={[styles.rowItem, styles.rowItemLast]}
            accessibilityRole="button">
            <View style={styles.rowIconBox}>
              <MaterialCommunityIcons
                name="calendar-range"
                size={20}
                color={colors.primary}
              />
            </View>
            <Text style={styles.rowLabel}>Date & Time Format</Text>
            <View style={styles.rowRightValue}>
              <Text style={styles.valueText}>DD/MM/YYYY</Text>
              <MaterialCommunityIcons
                name="chevron-right"
                size={18}
                color={colors.textMuted}
              />
            </View>
          </Pressable>
        </View>

        {/* Support Section */}
        <Text style={styles.sectionHeader}>Support</Text>
        <View style={styles.groupCard}>
          <Pressable style={styles.rowItem} accessibilityRole="button">
            <View style={styles.rowIconBox}>
              <MaterialCommunityIcons
                name="help-circle-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <Text style={styles.rowLabel}>Help & Support</Text>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color={colors.textMuted}
            />
          </Pressable>

          <Pressable style={styles.rowItem} accessibilityRole="button">
            <View style={styles.rowIconBox}>
              <MaterialCommunityIcons
                name="file-document-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <Text style={styles.rowLabel}>Terms & Conditions</Text>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color={colors.textMuted}
            />
          </Pressable>

          <Pressable style={styles.rowItem} accessibilityRole="button">
            <View style={styles.rowIconBox}>
              <MaterialCommunityIcons
                name="shield-account-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <Text style={styles.rowLabel}>Privacy Policy</Text>
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color={colors.textMuted}
            />
          </Pressable>

          <View style={[styles.rowItem, styles.rowItemLast]}>
            <View style={styles.rowIconBox}>
              <MaterialCommunityIcons
                name="information-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <Text style={styles.rowLabel}>App Version</Text>
            <Text style={styles.valueText}>v1.0.0</Text>
          </View>
        </View>

        {/* Log Out Button */}
        <Pressable
          style={styles.logoutButton}
          onPress={() => setShowLogoutModal(true)}
          accessibilityRole="button"
          accessibilityLabel="Log Out">
          <MaterialCommunityIcons
            name="logout"
            size={18}
            color={colors.error}
          />
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>
      </ScrollView>

      {/* Confirmation Modal */}
      <ConfirmationModal
        visible={showLogoutModal}
        title="Log Out"
        message="Are you sure you want to log out of your Doctor CRM account?"
        icon="logout"
        confirmText="Log Out"
        cancelText="Cancel"
        confirmVariant="danger"
        loading={isLoggingOut}
        onConfirm={handleLogoutConfirm}
        onCancel={() => setShowLogoutModal(false)}
      />
    </SafeAreaView>
  );
};

export default SettingsScreen;
