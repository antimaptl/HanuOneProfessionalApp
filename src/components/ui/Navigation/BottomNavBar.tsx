import React from 'react';
import { Pressable, Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../theme/colors';
import { styles } from './BottomNavBar.styles';

export type BottomNavTab =
  | 'Home'
  | 'Appointments'
  | 'Patients'
  | 'Earnings'
  | 'Profile';

export interface BottomNavBarProps {
  activeTab: BottomNavTab;
  onTabPress?: (tab: BottomNavTab) => void;
}

interface TabDef {
  key: BottomNavTab;
  label: string;
  icon: string;
}

const TABS: TabDef[] = [
  { key: 'Home', label: 'Home', icon: 'home' },
  { key: 'Appointments', label: 'Appointments', icon: 'calendar-clock' },
  { key: 'Patients', label: 'Patients', icon: 'account-group' },
  { key: 'Earnings', label: 'Earnings', icon: 'currency-inr' },
  { key: 'Profile', label: 'Profile', icon: 'account-circle' },
];

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  activeTab,
  onTabPress,
}) => {
  return (
    <View style={styles.container}>
      {TABS.map(tab => {
        const isActive = tab.key === activeTab;
        return (
          <Pressable
            key={tab.key}
            style={styles.tabItem}
            onPress={() => onTabPress?.(tab.key)}
            accessibilityRole="button"
            accessibilityLabel={tab.label}>
            <MaterialCommunityIcons
              name={tab.icon}
              size={24}
              color={isActive ? colors.primary : colors.textMuted}
            />
            <Text
              style={[
                styles.tabText,
                isActive && styles.tabTextActive,
              ]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

export default BottomNavBar;
