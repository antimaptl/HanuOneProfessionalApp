import React from 'react';
import { Text, TextInput, View } from 'react-native';
import { colors } from '../../../../../theme/colors';
import { cleanMobile, validateEmail, validateMobile } from '../../../../../utils/validation';
import { styles } from '../RegisterStepOne.styles';
import { RegisterFormState } from '../types';
import RegisterButton from './RegisterButton';
import RegisterInput from './RegisterInput';

interface StepOneDetailsProps {
  form: RegisterFormState;
  onChange: (key: keyof RegisterFormState, value: string) => void;
  isValid: boolean;
  onNext: () => void;
  onLogin: () => void;
}

export const StepOneDetails: React.FC<StepOneDetailsProps> = ({
  form,
  onChange,
  isValid,
  onNext,
  onLogin,
}) => {
  const mobileValidation =
    form.mobile.length === 10
      ? validateMobile(form.mobile)
      : { isValid: true, error: undefined };

  const emailValidation =
    form.email.trim().length > 0
      ? validateEmail(form.email, false)
      : { isValid: true, error: undefined };

  return (
    <>
      <Text style={styles.title}>Create Your Account</Text>
      <Text style={styles.sub}>Let's get started with your basic details.</Text>

      <RegisterInput
        label="First Name"
        value={form.firstName}
        onChange={(v) => onChange('firstName', v)}
        placeholder="Dr. Rahul"
      />

      <RegisterInput
        label="Last Name"
        value={form.lastName}
        onChange={(v) => onChange('lastName', v)}
        placeholder="Sharma"
      />

      <View style={styles.field}>
        <Text style={styles.label}>
          Mobile Number <Text style={styles.required}>*</Text>
        </Text>
        <View
          style={[
            styles.mobile,
            !mobileValidation.isValid && styles.mobileError,
          ]}>
          <Text style={styles.country}>+91</Text>
          <TextInput
            value={form.mobile}
            onChangeText={(v) => onChange('mobile', cleanMobile(v))}
            placeholder="98765 43210"
            placeholderTextColor={colors.textMuted}
            keyboardType="phone-pad"
            style={styles.mobileInput}
            maxLength={10}
          />
        </View>
        {!mobileValidation.isValid && mobileValidation.error && (
          <Text style={styles.errorText}>{mobileValidation.error}</Text>
        )}
      </View>

      <RegisterInput
        label="Email"
        required={false}
        value={form.email}
        onChange={(v) => onChange('email', v)}
        placeholder="rahul.sharma@example.com"
        keyboardType="email-address"
        error={!emailValidation.isValid ? emailValidation.error : undefined}
      />

      <RegisterButton title="Continue" disabled={!isValid} onPress={onNext} />

      <View style={styles.footerRow}>
        <Text style={styles.footerText}>Already have an account? </Text>
        <Text onPress={onLogin} style={styles.loginLink} accessibilityRole="button">
          Sign In
        </Text>
      </View>
    </>
  );
};

export default StepOneDetails;
