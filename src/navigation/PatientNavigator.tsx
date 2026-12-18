import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text } from 'react-native';

const Stack = createNativeStackNavigator();

export const PatientNavigator: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="PatientNavigatorHome" 
        component={() => (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>PatientNavigator</Text>
          </View>
        )} 
      />
    </Stack.Navigator>
  );
};

export default PatientNavigator;
