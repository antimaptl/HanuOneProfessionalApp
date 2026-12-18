import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface EmptyPatientsProps {
  [key: string]: any;
}

export const EmptyPatients: React.FC<EmptyPatientsProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>EmptyPatients</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 8,
  },
  text: {
    fontSize: 14,
  },
});

export default EmptyPatients;
