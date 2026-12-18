import React from 'react';
import { Image, ImageSourcePropType, Pressable, Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../theme/colors';
import { styles } from './AppointmentCard.styles';

export type AppointmentStatus = 'Confirmed' | 'Waiting';
export type AppointmentConsultType = 'Online Consultation' | 'OPD' | 'OPD Visit';

export interface AppointmentCardProps {
  id?: string;
  time: string;
  patientName: string;
  patientAge: number | string;
  gender?: string;
  consultationType: AppointmentConsultType;
  reason?: string;
  status: AppointmentStatus;
  avatarBg?: string;
  avatarTextColor?: string;
  avatarSource?: ImageSourcePropType;
  variant?: 'dashboard' | 'list';
  showOnlineDot?: boolean;
  onPress?: () => void;
  onActionPress?: () => void;
  onMorePress?: () => void;
}

export const AppointmentCard: React.FC<AppointmentCardProps> = ({
  time,
  patientName,
  patientAge,
  gender = 'Male',
  consultationType,
  reason,
  status,
  avatarBg,
  avatarTextColor,
  avatarSource,
  variant = 'list',
  showOnlineDot = false,
  onPress,
  onActionPress,
  onMorePress,
}) => {
  const isOnline = consultationType === 'Online Consultation';

  const initials = patientName
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  // If dashboard variant (multi-column horizontal row)
  if (variant === 'dashboard') {
    return (
      <Pressable
        style={styles.card}
        onPress={onPress}
        accessibilityRole="button">
        {/* Patient Avatar with Active Online Dot */}
        <View
          style={[
            styles.avatarWrapper,
            avatarBg ? { backgroundColor: avatarBg } : undefined,
          ]}>
          {avatarSource ? (
            <Image source={avatarSource} style={styles.avatarImage} />
          ) : (
            <Text
              style={[
                styles.avatarInitials,
                avatarTextColor ? { color: avatarTextColor } : undefined,
              ]}>
              {initials}
            </Text>
          )}
          {showOnlineDot && <View style={styles.onlineDot} />}
        </View>

        {/* Patient Basic Info (Name, Age/Gender, Reason) */}
        <View style={styles.patientInfoCol}>
          <Text style={styles.patientName} numberOfLines={1}>
            {patientName}
          </Text>
          <Text style={styles.demographicsText} numberOfLines={1}>
            {patientAge} Y • {gender}
          </Text>
          {reason ? (
            <Text style={styles.reasonText} numberOfLines={1}>
              {reason}
            </Text>
          ) : null}
        </View>

        {/* Time & Consultation Type */}
        <View style={styles.scheduleCol}>
          <View style={styles.scheduleItem}>
            <MaterialCommunityIcons
              name="clock-time-four-outline"
              size={13}
              color={colors.textSecondary}
            />
            <Text style={styles.timeText}>{time}</Text>
          </View>
          <View style={styles.scheduleItem}>
            <MaterialCommunityIcons
              name={isOnline ? 'video-outline' : 'map-marker-outline'}
              size={13}
              color={colors.primary}
            />
            <Text style={styles.consultTypeText} numberOfLines={1}>
              {consultationType}
            </Text>
          </View>
        </View>

        {/* Status Badge */}
        <View
          style={[
            styles.statusBadge,
            status === 'Confirmed'
              ? styles.statusConfirmedBadge
              : styles.statusWaitingBadge,
          ]}>
          <Text
            style={[
              styles.statusText,
              status === 'Confirmed'
                ? styles.statusConfirmedText
                : styles.statusWaitingText,
            ]}>
            {status}
          </Text>
        </View>

        {/* Action Button & More Menu */}
        <View style={styles.actionColumn}>
          <Pressable
            style={[
              styles.actionIconBtn,
              isOnline ? styles.actionIconBtnOnline : styles.actionIconBtnOpd,
            ]}
            onPress={onActionPress || onPress}
            accessibilityRole="button">
            <MaterialCommunityIcons
              name={isOnline ? 'video' : 'map-marker'}
              size={16}
              color={colors.primary}
            />
          </Pressable>

          <Pressable style={styles.moreBtn} hitSlop={6} onPress={onMorePress} accessibilityRole="button">
            <MaterialCommunityIcons
              name="dots-vertical"
              size={17}
              color={colors.textMuted}
            />
          </Pressable>
        </View>
      </Pressable>
    );
  }

  // Default 'list' variant (Matching Appointments screen screenshot)
  return (
    <Pressable
      style={styles.listCard}
      onPress={onPress}
      accessibilityRole="button">
      {/* Patient Avatar */}
      <View
        style={[
          styles.listAvatarWrapper,
          avatarBg ? { backgroundColor: avatarBg } : undefined,
        ]}>
        {avatarSource ? (
          <Image source={avatarSource} style={styles.listAvatarImage} />
        ) : (
          <Text
            style={[
              styles.avatarInitials,
              avatarTextColor ? { color: avatarTextColor } : undefined,
            ]}>
            {initials}
          </Text>
        )}
        {showOnlineDot && <View style={styles.onlineDot} />}
      </View>

      {/* Right Content Details */}
      <View style={styles.listContentCol}>
        {/* Top Line: Time & Status Badge */}
        <View style={styles.listTopRow}>
          <Text style={styles.listTimeText}>{time}</Text>
          <View
            style={[
              styles.statusBadge,
              status === 'Confirmed'
                ? styles.statusConfirmedBadge
                : styles.statusWaitingBadge,
            ]}>
            <Text
              style={[
                styles.statusText,
                status === 'Confirmed'
                  ? styles.statusConfirmedText
                  : styles.statusWaitingText,
              ]}>
              {status}
            </Text>
          </View>
        </View>

        {/* Second Line: Patient Name (Bold Black) */}
        <Text style={styles.listPatientName} numberOfLines={1}>
          {patientName}
        </Text>

        {/* Third Line: Age & Consultation Type */}
        <Text style={styles.listDemographicsText} numberOfLines={1}>
          {patientAge} Y • {consultationType}
        </Text>

        {/* Fourth Line: Reason / Notes on Left, Action icons on Right */}
        <View style={styles.listBottomRow}>
          <Text style={styles.listReasonText} numberOfLines={1}>
            {reason}
          </Text>

          <View style={styles.listActionsRow}>
            <Pressable
              hitSlop={8}
              style={styles.listActionIconBtn}
              onPress={onActionPress || onPress}
              accessibilityRole="button"
              accessibilityLabel={isOnline ? 'Start Video Call' : 'View Clinic Location'}>
              <MaterialCommunityIcons
                name={isOnline ? 'video' : 'map-marker'}
                size={19}
                color={colors.primary}
              />
            </Pressable>

            <Pressable
              hitSlop={8}
              style={styles.listMoreBtn}
              onPress={onMorePress}
              accessibilityRole="button"
              accessibilityLabel="More options">
              <MaterialCommunityIcons
                name="dots-vertical"
                size={19}
                color={colors.textMuted}
              />
            </Pressable>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

export default AppointmentCard;
