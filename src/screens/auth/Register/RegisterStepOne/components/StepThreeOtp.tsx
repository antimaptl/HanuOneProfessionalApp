import React, { useEffect, useRef } from 'react';
import {
  Pressable,
  Text,
  TextInput,
  View,
} from 'react-native';
import { styles } from '../RegisterStepOne.styles';
import RegisterButton from './RegisterButton';

interface StepThreeOtpProps {
  mobile: string;
  otp: string;
  onOtpChange: (value: string) => void;
  timer: number;
  loading: boolean;
  isValid: boolean;
  onResend: () => void;
  onVerify: () => void;
}

export const StepThreeOtp: React.FC<StepThreeOtpProps> = ({
  mobile,
  otp,
  onOtpChange,
  timer,
  loading,
  isValid,
  onResend,
  onVerify,
}) => {
  const inputRef = useRef<any>(null);

  // Auto-focus native keyboard on step entrance
  useEffect(() => {
    const t = setTimeout(() => {
      inputRef.current?.focus();
    }, 250);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Text style={styles.title}>Verify Your Mobile Number</Text>
      <Text style={styles.sub}>We have sent a 6-digit OTP to</Text>
      <Text style={styles.phone}>+91 {mobile}</Text>

      {/* 6 OTP digit boxes using native mobile keyboard */}
      <Pressable
        style={styles.otpRow}
        onPress={() => inputRef.current?.focus()}
        accessibilityRole="button"
        accessibilityLabel="Enter OTP">
        {Array.from({ length: 6 }).map((_, i) => {
          const isFilled = Boolean(otp[i]);
          const isCurrent = i === Math.min(otp.length, 5);

          return (
            <View
              key={i}
              style={[
                styles.otpBox,
                isFilled && styles.otpFilled,
                isCurrent && styles.otpActive,
              ]}>
              <Text style={styles.otpText}>{otp[i] || ''}</Text>
            </View>
          );
        })}

        {/* Hidden TextInput connected to native keyboard */}
        <TextInput
          ref={inputRef}
          value={otp}
          onChangeText={(v) => onOtpChange(v.replace(/\D/g, '').slice(0, 6))}
          keyboardType="number-pad"
          maxLength={6}
          autoFocus={true}
          caretHidden={true}
          style={styles.hiddenInput}
        />
      </Pressable>

      {/* Resend Timer */}
      <View style={styles.resend}>
        <Text style={styles.subSmall}>Didn't receive OTP?</Text>
        <Pressable
          disabled={timer > 0 || loading}
          onPress={onResend}
          hitSlop={8}
          accessibilityRole="button">
          <Text style={[styles.resendText, timer > 0 && styles.muted]}>
            {timer > 0
              ? `Resend in 00:${String(timer).padStart(2, '0')}`
              : 'Resend OTP'}
          </Text>
        </Pressable>
      </View>

      <RegisterButton
        title="Verify & Continue"
        disabled={!isValid}
        loading={loading}
        onPress={onVerify}
      />
    </>
  );
};

export default StepThreeOtp;
