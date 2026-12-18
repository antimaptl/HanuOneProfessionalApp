import React from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../theme/colors';
import theme from '../../../theme/theme';
import AppSearchBar from '../../common/AppSearchBar';

export interface AppHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBackPress?: () => void;
  showSearch?: boolean;
  isSearchActive?: boolean;
  onSearchToggle?: (active: boolean) => void;
  searchValue?: string;
  onSearchChange?: (text: string) => void;
  searchPlaceholder?: string;
  showMore?: boolean;
  onMorePress?: () => void;
  rightActions?: React.ReactNode;
  searchRightAction?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  subtitle,
  showBack = false,
  onBackPress,
  showSearch = false,
  isSearchActive = false,
  onSearchToggle,
  searchValue = '',
  onSearchChange,
  searchPlaceholder = 'Search...',
  showMore = false,
  onMorePress,
  rightActions,
  searchRightAction,
  style,
}) => {
  // If search mode is active, render the expandable search bar in the header
  if (isSearchActive) {
    return (
      <View style={[styles.headerContainer, styles.searchHeaderContainer, style]}>
        <AppSearchBar
          value={searchValue}
          onChangeText={onSearchChange || (() => {})}
          placeholder={searchPlaceholder}
          autoFocus={true}
          onClose={() => onSearchToggle?.(false)}
          onClear={() => onSearchChange?.('')}
          rightAction={searchRightAction}
        />
      </View>
    );
  }

  return (
    <View style={[styles.headerContainer, style]}>
      {/* Left side: Optional back button & title */}
      <View style={styles.leftGroup}>
        {showBack && (
          <Pressable
            style={styles.backBtn}
            onPress={onBackPress}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Go back">
            <MaterialCommunityIcons
              name="arrow-left"
              size={22}
              color={colors.black}
            />
          </Pressable>
        )}

        <View style={styles.titleColumn}>
          <Text style={styles.titleText} numberOfLines={1}>
            {title}
          </Text>
          {subtitle ? (
            <Text style={styles.subtitleText} numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>
      </View>

      {/* Right side: Search, More, or custom actions */}
      <View style={styles.rightGroup}>
        {showSearch && (
          <Pressable
            style={styles.iconBtn}
            onPress={() => onSearchToggle?.(true)}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Search">
            <MaterialCommunityIcons
              name="magnify"
              size={23}
              color={colors.black}
            />
          </Pressable>
        )}

        {showMore && (
          <Pressable
            style={styles.iconBtn}
            onPress={onMorePress}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="More options">
            <MaterialCommunityIcons
              name="dots-vertical"
              size={23}
              color={colors.black}
            />
          </Pressable>
        )}

        {rightActions}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 12,
    backgroundColor: colors.background,
    minHeight: 56,
  },
  searchHeaderContainer: {
    paddingVertical: 8,
  },
  leftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 8,
  },
  backBtn: {
    padding: 4,
    marginRight: 4,
  },
  titleColumn: {
    flex: 1,
  },
  titleText: {
    fontFamily: theme.fonts.family.bold,
    fontWeight: '700',
    fontSize: 22,
    color: colors.black,
    letterSpacing: -0.3,
  },
  subtitleText: {
    fontFamily: theme.fonts.family.medium,
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  rightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBtn: {
    padding: 6,
    borderRadius: 20,
  },
});

export default AppHeader;
