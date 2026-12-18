import React from 'react';
import { Pressable, Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../theme/colors';
import { styles } from './StatCard.styles';

export type StatCardColorVariant =
  | 'darkOpd'
  | 'mint'
  | 'blue'
  | 'salmon'
  | 'purple'
  | 'gold'
  | 'cyan'
  | 'emerald';

export interface StatCardProps {
  icon: string;
  iconColor?: string;
  iconBg?: string;
  value: string | number;
  label: string;
  showChevron?: boolean;
  variant?: 'grid' | 'row';
  colorVariant?: StatCardColorVariant;
  onPress?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  icon,
  iconColor,
  iconBg,
  value,
  label,
  showChevron = true,
  variant = 'grid',
  colorVariant = 'mint',
  onPress,
}) => {
  const isDark = colorVariant === 'darkOpd';

  const getVariantStyle = () => {
    switch (colorVariant) {
      case 'darkOpd':
        return styles.gridCardDarkOpd;
      case 'blue':
        return styles.gridCardBlue;
      case 'salmon':
        return styles.gridCardSalmon;
      case 'purple':
        return styles.gridCardPurple;
      case 'gold':
        return styles.gridCardGold;
      case 'cyan':
        return styles.gridCardCyan;
      case 'emerald':
        return styles.gridCardEmerald;
      case 'mint':
      default:
        return styles.gridCardMint;
    }
  };

  const getThemeColor = () => {
    switch (colorVariant) {
      case 'darkOpd':
        return colors.white;
      case 'blue':
        return colors.textBlueAccent;
      case 'salmon':
        return colors.textSalmonAccent;
      case 'purple':
        return colors.textPurpleAccent;
      case 'gold':
        return colors.textAmberDark;
      case 'cyan':
        return colors.textTealAccent;
      case 'emerald':
        return colors.textEmeraldAccent;
      case 'mint':
      default:
        return colors.primary;
    }
  };

  const activeColor = iconColor || getThemeColor();

  if (variant === 'row') {
    return (
      <Pressable
        style={[styles.rowCard, getVariantStyle()]}
        onPress={onPress}
        disabled={!onPress}
        accessibilityRole="button">
        <View style={styles.rowTopRow}>
          <View style={[styles.rowIconWrapper, iconBg ? { backgroundColor: iconBg } : undefined]}>
            <MaterialCommunityIcons name={icon} size={16} color={activeColor} />
          </View>
          <Text style={[styles.rowValue, isDark && { color: colors.white }]}>{value}</Text>
        </View>
        <Text style={[styles.rowLabel, { color: getThemeColor() }]}>{label}</Text>
      </Pressable>
    );
  }

  return (
    <Pressable
      style={[styles.gridCard, getVariantStyle()]}
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole="button">
      <View style={styles.gridTopRow}>
        <MaterialCommunityIcons name={icon} size={20} color={activeColor} />
        <Text style={[styles.gridValue, isDark && { color: colors.white }]}>{value}</Text>
      </View>
      <View style={styles.gridBottomRow}>
        <Text style={[styles.gridLabel, { color: getThemeColor() }]}>{label}</Text>
        {showChevron && (
          <MaterialCommunityIcons
            name="chevron-right"
            size={16}
            color={getThemeColor()}
          />
        )}
      </View>
    </Pressable>
  );
};

export default StatCard;
