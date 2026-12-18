import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface PatientMedicalSummaryProps {
  [key: string]: any;
}

export const PatientMedicalSummary: React.FC<PatientMedicalSummaryProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>PatientMedicalSummary</Text>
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

export default PatientMedicalSummary;
