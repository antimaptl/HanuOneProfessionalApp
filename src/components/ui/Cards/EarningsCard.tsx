import React from 'react';
import { Pressable, Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../theme/colors';
import { styles } from './EarningsCard.styles';

export interface EarningsCardProps {
  title?: string;
  amount?: string;
  trend?: string;
  onPress?: () => void;
  onViewDetails?: () => void;
}

export const EarningsCard: React.FC<EarningsCardProps> = ({
  title = "Today's Earnings",
  amount = '₹18,500',
  trend = '+12%',
  onPress,
  onViewDetails,
}) => {
  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole="button">
      {/* Wallet Icon & Amount */}
      <View style={styles.leftContainer}>
        <View style={styles.walletIconWrapper}>
          <MaterialCommunityIcons
            name="wallet-outline"
            size={22}
            color={colors.warningDark}
          />
        </View>
        <View style={styles.amountContainer}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.amount}>{amount}</Text>
        </View>
      </View>

      {/* Middle Growth Badge & Mini Chart */}
      <View style={styles.middleContainer}>
        <View style={styles.trendBadge}>
          <MaterialCommunityIcons
            name="arrow-top-right"
            size={12}
            color={colors.tagConfirmedText}
          />
          <Text style={styles.trendText}>{trend}</Text>
        </View>

        <View style={styles.chartContainer}>
          <View style={[styles.bar, styles.bar1]} />
          <View style={[styles.bar, styles.bar2]} />
          <View style={[styles.bar, styles.bar3]} />
        </View>
      </View>

      {/* View Details Button */}
      <Pressable
        style={styles.viewDetailsBtn}
        onPress={onViewDetails || onPress}
        accessibilityRole="button">
        <Text style={styles.viewDetailsText}>View Details</Text>
        <MaterialCommunityIcons
          name="chevron-right"
          size={14}
          color={colors.primary}
        />
      </Pressable>
    </Pressable>
  );
};

export default EarningsCard;
