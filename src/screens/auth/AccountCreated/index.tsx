import React, { useEffect, useRef } from 'react';
import { Animated, Platform, ScrollView, StatusBar, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../../theme/colors';
import RegisterHeader from '../Register/RegisterStepOne/components/RegisterHeader';
import StepFourSuccess from '../Register/RegisterStepOne/components/StepFourSuccess';

interface AccountCreatedScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
    replace: (route: string, params?: object) => void;
  };
  route?: {
    params?: {
      role?: string;
    };
  };
}

export const AccountCreatedScreen: React.FC<AccountCreatedScreenProps> = ({
  navigation,
  route,
}) => {
  const role = route?.params?.role || 'Doctor';
  const scaleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (Platform.OS === 'android') {
      (StatusBar as any).setBackgroundColor?.('#FFFFFF', true);
    }

    Animated.spring(scaleAnim, {
      toValue: 1,
      damping: 13,
      stiffness: 150,
      useNativeDriver: true,
    }).start();
  }, [scaleAnim]);

  const handleFinish = () => {
    if (navigation.navigate) {
      navigation.navigate('ProfessionalProfile');
    }
  };

  const handleBack = () => {
    if (navigation.goBack) {
      navigation.goBack();
    } else {
      navigation.navigate('Login', { role });
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />
      <RegisterHeader step={4} loading={false} onBack={handleBack} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }}>
        <StepFourSuccess
          scaleAnim={scaleAnim}
          role={role}
          onFinish={handleFinish}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default AccountCreatedScreen;
