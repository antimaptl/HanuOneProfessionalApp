import React, { useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  Pressable,
  Text,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../../../theme/colors';
import { styles } from '../RegisterStepOne.styles';

interface RegisterButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
}

export const RegisterButton: React.FC<RegisterButtonProps> = ({
  title,
  onPress,
  disabled = false,
  loading = false,
}) => {
  const scale = useRef(new Animated.Value(1)).current;

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        disabled={disabled || loading}
        onPress={onPress}
        onPressIn={() =>
          Animated.spring(scale, { toValue: 0.975, useNativeDriver: true }).start()
        }
        onPressOut={() =>
          Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start()
        }
        style={[styles.button, (disabled || loading) && styles.buttonDisabled]}>
        {loading ? (
          <ActivityIndicator color={colors.white} />
        ) : (
          <>
            <Text style={styles.buttonText}>{title}</Text>
            <MaterialCommunityIcons
              name="arrow-right"
              size={19}
              color={colors.white}
              style={styles.buttonIcon}
            />
          </>
        )}
      </Pressable>
    </Animated.View>
  );
};

export default RegisterButton;
