import React from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  Text,
  View,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../theme/colors';
import { styles } from './PatientListItemCard.styles';

export type PatientBadgeType = 'patient' | 'surgery' | 'admitted' | 'record';

export interface PatientListItemCardProps {
  id: string;
  name: string;
  patientId: string;
  age: number | string;
  gender: string;
  phone: string;
  badgeText?: string;
  badgeType?: PatientBadgeType;
  secondaryBadgeText?: string;
  avatarSource?: ImageSourcePropType;
  onPress?: () => void;
  onQuickAction?: () => void;
  actionIcon?: string;
}

export const PatientListItemCard: React.FC<PatientListItemCardProps> = ({
  name,
  patientId,
  age,
  gender,
  phone,
  badgeText = 'My Patient',
  badgeType = 'patient',
  secondaryBadgeText,
  avatarSource,
  onPress,
  onQuickAction,
  actionIcon = 'plus',
}) => {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Patient ${name}, ${patientId}`}>
      {/* Avatar */}
      <View style={styles.avatarWrapper}>
        {avatarSource ? (
          <Image
            source={avatarSource}
            style={styles.avatarImage}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.avatarFallback}>
            <Text style={styles.avatarInitials}>
              {name.substring(0, 2).toUpperCase()}
            </Text>
          </View>
        )}
      </View>

      {/* Details */}
      <View style={styles.infoContainer}>
        <Text style={styles.name} numberOfLines={1}>
          {name}
        </Text>

        <Text style={styles.idText} numberOfLines={1}>
          {patientId.startsWith('HN') ? `Patient ID: ${patientId}` : patientId}
        </Text>

        <Text style={styles.detailsText} numberOfLines={1}>
          {age} Y • {gender} • {phone}
        </Text>
      </View>

      {/* Right Column: Badges & Action */}
      <View style={styles.rightColumn}>
        <View style={styles.badgesWrapper}>
          {badgeText ? (
            <View
              style={[
                styles.badge,
                badgeType === 'surgery'
                  ? styles.badgeSurgery
                  : styles.badgePatient,
              ]}>
              <Text
                style={[
                  styles.badgeText,
                  badgeType === 'surgery'
                    ? styles.badgeSurgeryText
                    : styles.badgePatientText,
                ]}>
                {badgeText}
              </Text>
            </View>
          ) : null}

          {secondaryBadgeText ? (
            <View style={[styles.badge, styles.badgeSecondary]}>
              <Text style={[styles.badgeText, styles.badgeSecondaryText]}>
                {secondaryBadgeText}
              </Text>
            </View>
          ) : null}
        </View>

        <Pressable
          style={styles.actionBtn}
          onPress={onQuickAction || onPress}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Patient quick action">
          <MaterialCommunityIcons
            name={actionIcon}
            size={18}
            color={colors.primary}
          />
        </Pressable>
      </View>
    </Pressable>
  );
};

export default PatientListItemCard;
