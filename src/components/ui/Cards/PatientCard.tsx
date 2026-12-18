import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface PatientCardProps {
  [key: string]: any;
}

export const PatientCard: React.FC<PatientCardProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>PatientCard</Text>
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

export default PatientCard;
