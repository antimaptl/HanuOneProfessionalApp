import React from 'react';
import { Pressable, Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../theme/colors';
import { styles } from './PatientSectionCard.styles';

export interface PatientSectionCardProps {
  icon: string;
  title: string;
  recordsCount: number | string;
  onPress?: () => void;
}

export const PatientSectionCard: React.FC<PatientSectionCardProps> = ({
  icon,
  title,
  recordsCount,
  onPress,
}) => {
  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
      accessibilityRole="button">
      <View style={styles.iconWrapper}>
        <MaterialCommunityIcons name={icon} size={20} color={colors.primary} />
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{recordsCount} records</Text>
      </View>
      <MaterialCommunityIcons
        name="chevron-right"
        size={20}
        color={colors.textMuted}
        style={styles.chevron}
      />
    </Pressable>
  );
};

export default PatientSectionCard;
