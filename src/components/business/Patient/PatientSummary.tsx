import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface PatientSummaryProps {
  [key: string]: any;
}

export const PatientSummary: React.FC<PatientSummaryProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>PatientSummary</Text>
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

export default PatientSummary;
