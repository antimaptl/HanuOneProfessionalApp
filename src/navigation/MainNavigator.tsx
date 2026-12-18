import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DashboardScreen from '../screens/dashboard/Dashboard';
import NotificationsScreen from '../screens/settings/Notifications';
import AppointmentsScreen from '../screens/appointments/Appointments';
import PatientListScreen from '../screens/patients/PatientList';
import PatientSearchScreen from '../screens/patients/PatientSearch';
import AddPatientScreen from '../screens/patients/AddPatient';
import PatientProfileScreen from '../screens/patients/PatientProfile';
import SubscriptionDetailsScreen from '../screens/subscription/SubscriptionDetails';
import { EarningsOverviewScreen } from '../screens/earnings';

const Stack = createNativeStackNavigator();

export const MainNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="Appointments" component={AppointmentsScreen} />
      <Stack.Screen name="PatientList" component={PatientListScreen} />
      <Stack.Screen name="PatientSearch" component={PatientSearchScreen} />
      <Stack.Screen name="AddPatient" component={AddPatientScreen} />
      <Stack.Screen name="PatientProfile" component={PatientProfileScreen} />
      <Stack.Screen name="SubscriptionDetails" component={SubscriptionDetailsScreen} />
      <Stack.Screen name="Earnings" component={EarningsOverviewScreen} />
    </Stack.Navigator>
  );
};

export default MainNavigator;
