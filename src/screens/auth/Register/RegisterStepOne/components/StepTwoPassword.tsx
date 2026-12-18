import React, { useState } from 'react';
import { Text } from 'react-native';
import { styles } from '../RegisterStepOne.styles';
import { PasswordRulesState, RegisterFormState } from '../types';
import PasswordRules from './PasswordRules';
import RegisterButton from './RegisterButton';
import RegisterInput from './RegisterInput';

interface StepTwoPasswordProps {
  form: RegisterFormState;
  onChange: (key: keyof RegisterFormState, value: string) => void;
  rules: PasswordRulesState;
  isValid: boolean;
  loading: boolean;
  onNext: () => void;
}

export const StepTwoPassword: React.FC<StepTwoPasswordProps> = ({
  form,
  onChange,
  rules,
  isValid,
  loading,
  onNext,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <>
      <Text style={styles.title}>Set Password</Text>
      <Text style={styles.sub}>
        Create a strong password to keep your account secure.
      </Text>

      <RegisterInput
        label="Password"
        value={form.password}
        onChange={(v) => onChange('password', v)}
        placeholder="••••••••••••"
        secure={!showPassword}
        icon={showPassword ? 'eye-off-outline' : 'eye-outline'}
        onIcon={() => setShowPassword((v) => !v)}
        keyboardType="default"
      />

      <PasswordRules rules={rules} />

      <RegisterInput
        label="Confirm Password"
        value={form.confirmPassword}
        onChange={(v) => onChange('confirmPassword', v)}
        placeholder="••••••••••••"
        secure={!showConfirm}
        icon={showConfirm ? 'eye-off-outline' : 'eye-outline'}
        onIcon={() => setShowConfirm((v) => !v)}
      />

      <RegisterButton
        title="Continue"
        disabled={!isValid}
        loading={loading}
        onPress={onNext}
      />
    </>
  );
};

export default StepTwoPassword;
