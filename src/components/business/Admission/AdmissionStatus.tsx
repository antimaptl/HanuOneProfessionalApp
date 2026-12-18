import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface AdmissionStatusProps {
  [key: string]: any;
}

export const AdmissionStatus: React.FC<AdmissionStatusProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>AdmissionStatus</Text>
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

export default AdmissionStatus;
