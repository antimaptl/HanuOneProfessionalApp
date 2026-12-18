import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text } from 'react-native';

const Stack = createNativeStackNavigator();

export const DashboardNavigator: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="DashboardNavigatorHome" 
        component={() => (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>DashboardNavigator</Text>
          </View>
        )} 
      />
    </Stack.Navigator>
  );
};

export default DashboardNavigator;
