import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/auth/Login';
import RegisterStepOne from '../screens/auth/Register/RegisterStepOne';
import OTPVerification from '../screens/auth/OTPVerification';
import RoleSelection from '../screens/auth/RoleSelection';
import AccountCreated from '../screens/auth/AccountCreated';
import { AuthStackParamList } from './NavigationTypes';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export const AuthNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}>
      <Stack.Screen name="RoleSelection" component={RoleSelection} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterStepOne} />
      <Stack.Screen name="OTPVerification" component={OTPVerification} />
      <Stack.Screen name="AccountCreated" component={AccountCreated} />
    </Stack.Navigator>
  );
};

export default AuthNavigator;
