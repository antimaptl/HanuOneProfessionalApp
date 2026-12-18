import React from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Line, Path, Rect } from 'react-native-svg';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../theme/colors';
import { storageService } from '../../../services/storage/storageService';
import { styles } from './VerificationPending.styles';

interface VerificationPendingScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
    replace: (route: string, params?: object) => void;
  };
}

export const VerificationPendingScreen: React.FC<
  VerificationPendingScreenProps
> = ({ navigation }) => {
  const handleGoDashboard = async () => {
    const isCompleted = await storageService.isOnboardingCompleted();
    if (isCompleted) {
      navigation.replace('Main');
    } else {
      navigation.navigate('CRMPlanSelection');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />

      {/* Top Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Back">
          <MaterialCommunityIcons
            name="chevron-left"
            size={28}
            color={colors.textBrandHigh}
          />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Celebration / Clock Verification Graphic */}
        <View style={styles.illustrationContainer}>
          <View style={styles.badgeCircle}>
            <Svg width={46} height={46} viewBox="0 0 24 24" fill="none">
              {/* Clock outline with verification time */}
              <Circle
                cx="12"
                cy="12"
                r="9"
                stroke={colors.primary}
                strokeWidth="2"
              />
              <Path
                d="M12 7v5l3 2"
                stroke={colors.primary}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </View>
        </View>

        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>Application Submitted</Text>
          <Text style={styles.subtitle}>
            Your physician profile is currently under verification.
          </Text>
        </View>

        {/* Application ID Card */}
        <View style={styles.appIdCard}>
          <View style={styles.appIdIconBox}>
            <MaterialCommunityIcons
              name="card-text-outline"
              size={20}
              color={colors.primary}
            />
          </View>
          <View style={styles.appIdContent}>
            <Text style={styles.appIdLabel}>Application ID</Text>
            <Text style={styles.appIdValue}>HANU-DR-102938</Text>
          </View>
          <Pressable
            style={styles.copyButton}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Copy application ID">
            <MaterialCommunityIcons
              name="content-copy"
              size={18}
              color={colors.primary}
            />
          </Pressable>
        </View>

        {/* Vertical Timeline Status */}
        <View style={styles.timelineContainer}>
          {/* Node 1: Application Submitted */}
          <View style={styles.timelineItem}>
            <View style={styles.nodeColumn}>
              <View style={styles.nodeCompleted}>
                <MaterialCommunityIcons
                  name="check"
                  size={14}
                  color={colors.white}
                />
              </View>
              <View style={[styles.verticalLine, styles.verticalLineActive]} />
            </View>
            <View style={styles.timelineTextCol}>
              <Text style={styles.timelineTitle}>Application Submitted</Text>
              <Text style={styles.timelineTime}>02 Oct 2026, 10:30 AM</Text>
            </View>
          </View>

          {/* Node 2: Documents Received */}
          <View style={styles.timelineItem}>
            <View style={styles.nodeColumn}>
              <View style={styles.nodeCompleted}>
                <MaterialCommunityIcons
                  name="check"
                  size={14}
                  color={colors.white}
                />
              </View>
              <View style={[styles.verticalLine, styles.verticalLineActive]} />
            </View>
            <View style={styles.timelineTextCol}>
              <Text style={styles.timelineTitle}>Documents Received</Text>
            </View>
          </View>

          {/* Node 3: Professional Verification (In Progress) */}
          <View style={styles.timelineItem}>
            <View style={styles.nodeColumn}>
              <View style={styles.nodeActive}>
                <View style={styles.nodeActiveDot} />
              </View>
              <View style={styles.verticalLine} />
            </View>
            <View style={styles.timelineTextCol}>
              <Text style={[styles.timelineTitle, { color: colors.timelineBlue }]}>
                Professional Verification
              </Text>
            </View>
          </View>

          {/* Node 4: Profile Approval */}
          <View style={styles.timelineItem}>
            <View style={styles.nodeColumn}>
              <View style={styles.nodePending} />
              <View style={styles.verticalLine} />
            </View>
            <View style={styles.timelineTextCol}>
              <Text
                style={[styles.timelineTitle, styles.timelineTitlePending]}>
                Profile Approval
              </Text>
            </View>
          </View>

          {/* Node 5: Account Activated */}
          <View style={styles.timelineItem}>
            <View style={styles.nodeColumn}>
              <View style={styles.nodePending} />
            </View>
            <View style={styles.timelineTextCol}>
              <Text
                style={[styles.timelineTitle, styles.timelineTitlePending]}>
                Account Activated
              </Text>
            </View>
          </View>
        </View>

        {/* Notice Info Banner */}
        <View style={styles.noticeBanner}>
          <MaterialCommunityIcons
            name="information-outline"
            size={18}
            color={colors.primary}
          />
          <Text style={styles.noticeText}>
            We will notify you once your profile is verified.
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Go to Dashboard Button */}
      <View style={styles.bottomContainer}>
        <Pressable
          onPress={handleGoDashboard}
          style={styles.dashboardButton}
          accessibilityRole="button">
          <Text style={styles.dashboardButtonText}>Go to Dashboard</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default VerificationPendingScreen;
