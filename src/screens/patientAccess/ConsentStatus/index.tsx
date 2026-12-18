import React from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../theme/colors';
import { styles } from './ConsentStatus.styles';

interface ConsentStatusScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
  route?: {
    params?: {
      patientId?: string;
      patientName?: string;
      requestId?: string;
    };
  };
}

export const ConsentStatusScreen: React.FC<ConsentStatusScreenProps> = ({
  navigation,
  route,
}) => {
  const patientName = route?.params?.patientName || 'Priya Sharma';
  const patientId = route?.params?.patientId || 'PAT-001245';
  const requestId = route?.params?.requestId || 'REQ-2026-001';

  const handleGoProfile = () => {
    navigation.navigate('PatientProfile', {
      patientName,
      patientId,
    });
  };

  const handleViewDetails = () => {
    navigation.navigate('AccessRequestDetails', {
      requestId,
      patientName,
      patientId,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
          hitSlop={8}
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
        {/* Hero Paper Plane Icon */}
        <View style={styles.heroWrapper}>
          <MaterialCommunityIcons
            name="send"
            size={42}
            color={colors.secondary}
          />
        </View>

        {/* Title & Subtitle */}
        <Text style={styles.title}>Your request has been sent</Text>
        <Text style={styles.subtitle}>
          to <Text style={styles.patientHighlight}>{patientName}</Text>.{'\n'}
          The patient will be notified and can approve or decline your access
          request.
        </Text>

        {/* Vertical Timeline */}
        <View style={styles.timelineContainer}>
          {/* Step 1: Request Sent (Completed) */}
          <View style={styles.timelineItem}>
            <View style={styles.markerCol}>
              <View style={[styles.circleMarker, styles.circleCompleted]}>
                <MaterialCommunityIcons
                  name="check"
                  size={14}
                  color={colors.white}
                />
              </View>
              <View style={[styles.connectingLine, styles.lineCompleted]} />
            </View>
            <View style={styles.textCol}>
              <Text style={styles.stepTitle}>Request Sent</Text>
              <Text style={styles.stepTimestamp}>02 Oct 2026, 10:30 AM</Text>
            </View>
          </View>

          {/* Step 2: Awaiting Patient Response (Active) */}
          <View style={styles.timelineItem}>
            <View style={styles.markerCol}>
              <View style={[styles.circleMarker, styles.circleActive]}>
                <View style={styles.innerActiveDot} />
              </View>
              <View style={styles.connectingLine} />
            </View>
            <View style={styles.textCol}>
              <Text style={styles.stepTitle}>Awaiting Patient Response</Text>
              <Text style={styles.stepSubtitle}>
                You will be notified once they respond.
              </Text>
            </View>
          </View>

          {/* Step 3: Access Granted (Upcoming) */}
          <View style={styles.timelineItem}>
            <View style={styles.markerCol}>
              <View style={styles.circleMarker} />
              <View style={styles.connectingLine} />
            </View>
            <View style={styles.textCol}>
              <Text style={[styles.stepTitle, styles.stepTitlePending]}>
                Access Granted
              </Text>
            </View>
          </View>

          {/* Step 4: Start Viewing Records (Upcoming) */}
          <View style={styles.timelineItem}>
            <View style={styles.markerCol}>
              <View style={styles.circleMarker} />
            </View>
            <View style={styles.textCol}>
              <Text style={[styles.stepTitle, styles.stepTitlePending]}>
                Start Viewing Records
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Pressable
          style={[styles.profileBtn, { backgroundColor: '#005953', marginBottom: 10 }]}
          onPress={() => navigation.navigate('PatientConsentInbox')}
          accessibilityRole="button"
          accessibilityLabel="Simulate Patient Consent">
          <Text style={styles.profileBtnText}>Simulate Patient Approval (P01/P02)</Text>
        </Pressable>

        <Pressable
          style={styles.profileBtn}
          onPress={handleGoProfile}
          accessibilityRole="button"
          accessibilityLabel="Go to Patient Profile">
          <Text style={styles.profileBtnText}>Go to Patient Profile</Text>
        </Pressable>

        <Pressable
          style={styles.detailsLinkBtn}
          onPress={handleViewDetails}
          accessibilityRole="button"
          accessibilityLabel="View Request Details">
          <Text style={styles.detailsLinkText}>View Request Details</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default ConsentStatusScreen;
