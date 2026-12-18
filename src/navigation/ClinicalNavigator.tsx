import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text } from 'react-native';

const Stack = createNativeStackNavigator();

export const ClinicalNavigator: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="ClinicalNavigatorHome" 
        component={() => (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>ClinicalNavigator</Text>
          </View>
        )} 
      />
    </Stack.Navigator>
  );
};

export default ClinicalNavigator;
