import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface PatientHeaderProps {
  [key: string]: any;
}

export const PatientHeader: React.FC<PatientHeaderProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>PatientHeader</Text>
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

export default PatientHeader;
