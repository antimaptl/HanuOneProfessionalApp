import React, { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Line, Path, Rect } from 'react-native-svg';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { AppButton } from '../../../components/common/AppButton';
import { colors } from '../../../theme/colors';
import { validateIdentifier } from '../../../utils/validation';
import { apiClient } from '../../../api/client/apiClient';
import { authApi } from '../../../api/auth/authApi';
import { storageService } from '../../../services/storage/storageService';
import { useAppDispatch } from '../../../store/hooks';
import { setCredentials } from '../../../store/auth/authSlice';
import { styles } from './Login.styles';

interface LoginScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
    replace: (route: string, params?: object) => void;
  };
  route?: {
    params?: {
      role?: string;
      prefillLogin?: string;
      prefillPassword?: string;
    };
  };
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  navigation,
  route,
}) => {
  const role = route?.params?.role || 'Doctor';
  const prefill = route?.params?.prefillLogin || '';
  const prefillPass = route?.params?.prefillPassword || '';

  const [identifier, setIdentifier] = useState(prefill);
  const [password, setPassword] = useState(prefillPass);
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<'identifier' | 'password' | null>(null);
  const [identifierError, setIdentifierError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (prefill) {
      setIdentifier(prefill);
    }
    if (prefillPass) {
      setPassword(prefillPass);
    }
  }, [prefill, prefillPass]);

  useEffect(() => {
    if (Platform.OS === 'android') {
      (StatusBar as any).setBackgroundColor?.('#FFFFFF', true);
    }
  }, []);

  const handleIdentifierChange = (value: string) => {
    setIdentifier(value);
    if (identifierError) {
      setIdentifierError(null);
    }
  };

  const handleIdentifierBlur = () => {
    setFocusedField(null);
    if (identifier.trim().length > 0) {
      const result = validateIdentifier(identifier);
      if (!result.isValid) {
        setIdentifierError(result.error || 'Invalid mobile number or email');
      }
    }
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    if (passwordError) {
      setPasswordError(null);
    }
  };

  const dispatch = useAppDispatch();

  const handleSignIn = async () => {
    const identResult = validateIdentifier(identifier);
    if (!identResult.isValid) {
      setIdentifierError(identResult.error || 'Please enter a valid mobile number or email.');
      return;
    }
    if (!password.trim()) {
      setPasswordError('Please enter your password.');
      return;
    }

    setLoading(true);
    try {
      const response = await authApi.login({
        login: identifier,
        password,
        portal: 'professional',
        requested_role: 'doctor',
      });

      const token =
        response.data?.tokens?.access_token ||
        response.data?.token ||
        response.token;
      const refreshToken =
        response.data?.tokens?.refresh_token ||
        response.data?.refreshToken ||
        response.refreshToken;
      const doctorUser =
        response.data?.user || response.data?.doctor || response.doctor;
      const sessionId =
        response.data?.session?.session_id || response.session_id;

      if (token) {
        let activeAccessToken = token;
        let activeRefreshToken = refreshToken;

        // Save login credentials first
        await storageService.setAuthTokens({
          accessToken: activeAccessToken,
          refreshToken: activeRefreshToken,
        });

        // Immediately call Refresh Token API as requested
        if (activeRefreshToken) {
          try {
            console.log('\n🔄 [Login] Calling Refresh Token API right after login as requested...');
            const refreshRes = await authApi.refreshToken(activeRefreshToken);
            const refreshedAccess =
              refreshRes.data?.data?.access_token ||
              refreshRes.data?.access_token ||
              refreshRes.data?.tokens?.access_token ||
              refreshRes.access_token;
            const refreshedRefresh =
              refreshRes.data?.data?.refresh_token ||
              refreshRes.data?.refresh_token ||
              activeRefreshToken;

            if (refreshedAccess) {
              activeAccessToken = refreshedAccess;
              activeRefreshToken = refreshedRefresh;
              await storageService.setAuthTokens({
                accessToken: activeAccessToken,
                refreshToken: activeRefreshToken,
              });
              console.log('✅ [Login] Immediate Refresh Token call succeeded!\n');
            }
          } catch (refreshErr) {
            console.warn('[Login] Immediate refresh token call notice:', refreshErr);
          }
        }

        if (sessionId) {
          await storageService.setSessionId(sessionId);
        }

        if (doctorUser) {
          const profile = {
            id: doctorUser.doctor_id || doctorUser.user_id || doctorUser.id || 'DOC-10294',
            fullName:
              doctorUser.full_name ||
              `${doctorUser.first_name || ''} ${doctorUser.last_name || ''}`.trim() ||
              'Dr. Mohammed Kaif',
            email: doctorUser.email || '',
            mobile: doctorUser.mobile || identifier,
            specialization: doctorUser.specialization || 'General Physician',
            qualification: doctorUser.qualifications || doctorUser.qualification || 'MBBS, MD',
            isVerified: doctorUser.is_verified ?? true,
            verificationStatus: 'VERIFIED' as const,
          };
          await storageService.setDoctorProfile(profile);
          dispatch(setCredentials({ token: activeAccessToken, doctor: profile }));
        }

        const isCompleted = await storageService.isOnboardingCompleted();
        if (isCompleted) {
          navigation.replace('Dashboard');
        } else {
          navigation.replace('CRMPlanSelection');
        }
      } else {
        const fallbackMsg = 'Invalid credentials received from server.';
        setPasswordError(fallbackMsg);
        Alert.alert('Sign-In Failed', fallbackMsg);
      }
    } catch (err: any) {
      console.error('[Login] Sign-in error:', err);
      const apiMsg =
        err.response?.data?.message || err.message || 'Login failed. Please verify your details.';
      setPasswordError(apiMsg);
      Alert.alert('Sign-In Failed', apiMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    if (navigation.goBack) {
      navigation.goBack();
    } else {
      navigation.navigate('Onboarding');
    }
  };

  const handleRegister = () => {
    navigation.navigate('RoleSelection');
  };

  const handleForgotPassword = () => {
    navigation.navigate('OTPVerification');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          <View>
            {/* Top Back Navigation Button */}
            <View style={styles.header}>
              <Pressable
                onPress={handleBack}
                style={styles.backButton}
                hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                accessibilityRole="button"
                accessibilityLabel="Go back">
                <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M15 19l-7-7 7-7"
                    stroke={colors.text}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              </Pressable>
            </View>

            {/* Title Section matching screenshot 6. Login */}
            <View style={styles.titleContainer}>
              <Text style={styles.titleWelcome}>Welcome Back</Text>
              <Text style={styles.titleRole}>{role}</Text>
              <Text style={styles.subtitle}>
                Sign in to your HanuONE account{'\n'}to continue.
              </Text>
            </View>

            {/* Input Form Fields */}
            <View style={styles.formContainer}>
              {/* Field 1: Mobile Number or Email */}
              <View style={styles.fieldContainer}>
                <View
                  style={[
                    styles.inputWrapper,
                    focusedField === 'identifier' && styles.inputWrapperFocused,
                    !!identifierError && styles.inputWrapperError,
                  ]}>
                  <View style={styles.inputIcon}>
                    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                      <Path
                        d="M6 3.5a2 2 0 012-2h8a2 2 0 012 2v18l-6-3.8-6 3.8v-18z"
                        stroke={
                          identifierError
                            ? colors.error
                            : focusedField === 'identifier'
                            ? colors.primary
                            : colors.textSecondary
                        }
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </Svg>
                  </View>

                  <TextInput
                    style={styles.input}
                    placeholder="Mobile Number or Email"
                    placeholderTextColor={colors.textMuted}
                    value={identifier}
                    onChangeText={handleIdentifierChange}
                    autoCapitalize="none"
                    autoCorrect={false}
                    keyboardType="email-address"
                    onFocus={() => setFocusedField('identifier')}
                    onBlur={handleIdentifierBlur}
                  />
                </View>
                {!!identifierError && (
                  <Text style={styles.errorText}>{identifierError}</Text>
                )}
              </View>

              {/* Field 2: Password */}
              <View style={styles.fieldContainer}>
                <View
                  style={[
                    styles.inputWrapper,
                    focusedField === 'password' && styles.inputWrapperFocused,
                    !!passwordError && styles.inputWrapperError,
                  ]}>
                  <View style={styles.inputIcon}>
                    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                      {/* Lock Icon */}
                      <Rect
                        x="4"
                        y="11"
                        width="16"
                        height="11"
                        rx="2.5"
                        stroke={
                          passwordError
                            ? colors.error
                            : focusedField === 'password'
                            ? colors.primary
                            : colors.textSecondary
                        }
                        strokeWidth="1.8"
                      />
                      <Path
                        d="M7 11V7a5 5 0 0110 0v4"
                        stroke={
                          passwordError
                            ? colors.error
                            : focusedField === 'password'
                            ? colors.primary
                            : colors.textSecondary
                        }
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <Circle
                        cx="12"
                        cy="16.5"
                        r="1.4"
                        fill={
                          passwordError
                            ? colors.error
                            : focusedField === 'password'
                            ? colors.primary
                            : colors.textSecondary
                        }
                      />
                    </Svg>
                  </View>

                  <TextInput
                    style={styles.input}
                    placeholder="Password"
                    placeholderTextColor={colors.textMuted}
                    value={password}
                    onChangeText={handlePasswordChange}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoCorrect={false}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                  />

                  {/* Eye Show/Hide Toggle */}
                  <Pressable
                    onPress={() => setShowPassword(!showPassword)}
                    style={styles.eyeButton}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    accessibilityRole="button"
                    accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}>
                    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                      <Path
                        d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                        stroke={colors.textMuted}
                        strokeWidth="1.8"
                      />
                      <Circle
                        cx="12"
                        cy="12"
                        r="3"
                        stroke={colors.textMuted}
                        strokeWidth="1.8"
                      />
                      {!showPassword && (
                        <Line
                          x1="3"
                          y1="3"
                          x2="21"
                          y2="21"
                          stroke={colors.textMuted}
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                      )}
                    </Svg>
                  </Pressable>
                </View>
                {!!passwordError && (
                  <Text style={styles.errorText}>{passwordError}</Text>
                )}
              </View>

              {/* Forgot Password Link */}
              <Pressable
                onPress={handleForgotPassword}
                style={styles.forgotPasswordContainer}
                accessibilityRole="button"
                accessibilityLabel="Forgot Password">
                <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
              </Pressable>

              {/* Sign In Button with Vector Arrow Icon */}
              <AppButton
                title="Sign In"
                rightIcon={
                  <MaterialCommunityIcons
                    name="arrow-right"
                    size={20}
                    color={colors.textOnPrimary}
                  />
                }
                onPress={handleSignIn}
                loading={loading}
                variant="primary"
                size="large"
                style={styles.signInButton}
              />
            </View>

            {/* "OR" Divider */}
            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>OR</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Social Logins */}
            <View style={styles.socialButtonsContainer}>
              {/* Google Button */}
              <Pressable
                style={styles.socialButton}
                onPress={() => { }}
                accessibilityRole="button"
                accessibilityLabel="Continue with Google">
                <View style={styles.socialButtonIcon}>
                  <Svg width={20} height={20} viewBox="0 0 24 24">
                    <Path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.15z"
                    />
                    <Path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                    />
                    <Path
                      fill="#FBBC05"
                      d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.14-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                    />
                    <Path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                    />
                  </Svg>
                </View>
                <Text style={styles.socialButtonText}>
                  Continue with Google
                </Text>
              </Pressable>

              {/* Apple Button */}
              <Pressable
                style={styles.socialButton}
                onPress={() => { }}
                accessibilityRole="button"
                accessibilityLabel="Continue with Apple">
                <View style={styles.socialButtonIcon}>
                  <Svg width={20} height={20} viewBox="0 0 24 24" fill={colors.black}>
                    <Path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.38c.62-.75 1.04-1.8 0.93-2.85-.9.04-1.99.6-2.63 1.35-.56.65-1.06 1.71-.93 2.73 1.01.08 2.03-.5 2.63-1.23" />
                  </Svg>
                </View>
                <Text style={styles.socialButtonText}>
                  Continue with Apple
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Footer Register Link */}
          <View style={styles.footerContainer}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <Pressable
              onPress={handleRegister}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              accessibilityRole="button"
              accessibilityLabel="Register">
              <Text style={styles.registerLink}>Register</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;
