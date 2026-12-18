import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text } from 'react-native';

const Stack = createNativeStackNavigator();

export const FinanceNavigator: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="FinanceNavigatorHome" 
        component={() => (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>FinanceNavigator</Text>
          </View>
        )} 
      />
    </Stack.Navigator>
  );
};

export default FinanceNavigator;
