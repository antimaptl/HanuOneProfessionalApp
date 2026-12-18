import React, {useCallback, useRef, useState} from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';

import theme from '../../theme/theme';

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'danger';

type ButtonSize = 'small' | 'medium' | 'large';

export interface AppButtonProps {
  title: string;

  onPress?: () => void | Promise<void>;

  variant?: ButtonVariant;
  size?: ButtonSize;

  loading?: boolean;
  disabled?: boolean;

  fullWidth?: boolean;

  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;

  loaderColor?: string;

  debounceTime?: number;

  style?: StyleProp<ViewStyle>;

  accessibilityLabel?: string;
  testID?: string;
}

export const AppButton: React.FC<AppButtonProps> = ({
  title,
  onPress,

  variant = 'primary',
  size = 'medium',

  loading: externalLoading = false,
  disabled = false,

  fullWidth = true,

  leftIcon,
  rightIcon,

  loaderColor,

  debounceTime = 700,

  style,

  accessibilityLabel,
  testID,
}) => {
  const [internalLoading, setInternalLoading] = useState(false);

  /**
   * Prevents multiple clicks while the debounce window
   * is active.
   */
  const lastPressTime = useRef(0);

  /**
   * Prevents duplicate async execution even if multiple
   * events somehow reach the handler.
   */
  const requestInProgress = useRef(false);

  const isLoading = externalLoading || internalLoading;

  const isDisabled =
    disabled ||
    isLoading ||
    !onPress;

  const handlePress = useCallback(async () => {
    if (isDisabled || requestInProgress.current) {
      return;
    }

    const now = Date.now();

    /**
     * Debounce protection.
     */
    if (now - lastPressTime.current < debounceTime) {
      return;
    }

    lastPressTime.current = now;

    requestInProgress.current = true;

    setInternalLoading(true);

    try {
      await onPress();
    } catch (error) {
      /**
       * Do not swallow the error.
       *
       * The API/service layer can handle logging,
       * toast, error reporting, etc.
       */
      console.error('[AppButton] onPress error:', error);
    } finally {
      requestInProgress.current = false;
      setInternalLoading(false);
    }
  }, [debounceTime, isDisabled, onPress]);

  const getContainerStyle = () => {
    switch (variant) {
      case 'secondary':
        return styles.secondary;

      case 'outline':
        return styles.outline;

      case 'ghost':
        return styles.ghost;

      case 'danger':
        return styles.danger;

      case 'primary':
      default:
        return styles.primary;
    }
  };

  const getTextStyle = () => {
    switch (variant) {
      case 'secondary':
        return styles.secondaryText;

      case 'outline':
        return styles.outlineText;

      case 'ghost':
        return styles.ghostText;

      case 'danger':
        return styles.dangerText;

      case 'primary':
      default:
        return styles.primaryText;
    }
  };

  const getHeight = () => {
    switch (size) {
      case 'small':
        return theme.layout.buttonHeightSmall;

      case 'large':
        return theme.layout.buttonHeightLarge;

      case 'medium':
      default:
        return theme.layout.buttonHeight;
    }
  };

  const getLoaderColor = () => {
    if (loaderColor) {
      return loaderColor;
    }

    if (
      variant === 'primary' ||
      variant === 'danger'
    ) {
      return theme.colors.textOnPrimary;
    }

    return theme.colors.primary;
  };

  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityState={{
        disabled: isDisabled,
        busy: isLoading,
      }}
      disabled={isDisabled}
      onPress={handlePress}
      style={({pressed}) => [
        styles.base,
        getContainerStyle(),

        {
          height: getHeight(),
        },

        fullWidth && styles.fullWidth,

        isDisabled && styles.disabled,

        pressed &&
          !isDisabled && {
            transform: [
              {
                scale: theme.animation.scale.pressed,
              },
            ],
          },

        style,
      ]}>
      {isLoading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator
            size="small"
            color={getLoaderColor()}
          />

          <Text
            style={[
              styles.text,
              getTextStyle(),
              styles.loaderText,
            ]}>
            Please wait...
          </Text>
        </View>
      ) : (
        <View style={styles.content}>
          {leftIcon && (
            <View style={styles.icon}>
              {leftIcon}
            </View>
          )}

          <Text
            numberOfLines={1}
            style={[
              styles.text,
              getTextStyle(),
            ]}>
            {title}
          </Text>

          {rightIcon && (
            <View style={styles.icon}>
              {rightIcon}
            </View>
          )}
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: theme.radius.md,

    paddingHorizontal:
      theme.components.button.horizontalPadding,

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth:
      theme.components.button.borderWidth,
  },

  fullWidth: {
    width: '100%',
  },

  primary: {
    backgroundColor:
      theme.colors.primary,

    borderColor:
      theme.colors.primary,

    ...theme.shadows.brand,
  },

  secondary: {
    backgroundColor:
      theme.colors.primaryLight,

    borderColor:
      theme.colors.primaryLight,
  },

  outline: {
    backgroundColor:
      theme.colors.surface,

    borderColor:
      theme.colors.borderBrand,
  },

  ghost: {
    backgroundColor: 'transparent',

    borderColor: 'transparent',
  },

  danger: {
    backgroundColor:
      theme.colors.error,

    borderColor:
      theme.colors.error,
  },

  disabled: {
    opacity:
      theme.accessibility.disabledOpacity,

    elevation: 0,
  },

  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    gap: theme.spacing[2],
  },

  loaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    gap: theme.spacing[2],
  },

  icon: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  text: {
    fontFamily:
      theme.fonts.family.semiBold,

    fontSize:
      theme.fonts.size.bodyLarge,

    lineHeight:
      theme.fonts.lineHeight.bodyLarge,

    letterSpacing:
      theme.fonts.letterSpacing.normal,
  },

  primaryText: {
    color:
      theme.colors.textOnPrimary,
  },

  secondaryText: {
    color:
      theme.colors.primary,
  },

  outlineText: {
    color:
      theme.colors.primary,
  },

  ghostText: {
    color:
      theme.colors.primary,
  },

  dangerText: {
    color:
      theme.colors.textOnPrimary,
  },

  loaderText: {
    fontSize:
      theme.fonts.size.bodySmall,
  },
});

export default AppButton;
