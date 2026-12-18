import React from 'react';
import {
  KeyboardTypeOptions,
  Pressable,
  Text,
  TextInput,
  View,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../../../theme/colors';
import { styles } from '../RegisterStepOne.styles';

interface RegisterInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  secure?: boolean;
  icon?: string;
  onIcon?: () => void;
  keyboardType?: KeyboardTypeOptions;
  required?: boolean;
  error?: string;
}

export const RegisterInput: React.FC<RegisterInputProps> = ({
  label,
  value,
  onChange,
  placeholder,
  secure = false,
  icon,
  onIcon,
  keyboardType = 'default',
  required = true,
  error,
}) => {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>
        {label}
        {required && <Text style={styles.required}> *</Text>}
      </Text>
      <View style={[styles.inputWrap, !!error && styles.inputWrapError]}>
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          secureTextEntry={secure}
          keyboardType={keyboardType}
          autoCapitalize={keyboardType === 'email-address' ? 'none' : 'words'}
          style={styles.input}
          selectionColor={colors.primary}
        />
        {icon && (
          <Pressable onPress={onIcon} hitSlop={10} accessibilityRole="button">
            <MaterialCommunityIcons
              name={icon}
              size={19}
              color={colors.textSecondary}
            />
          </Pressable>
        )}
      </View>
      {!!error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

export default RegisterInput;
