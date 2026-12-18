import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface AdmissionInfoProps {
  [key: string]: any;
}

export const AdmissionInfo: React.FC<AdmissionInfoProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>AdmissionInfo</Text>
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

export default AdmissionInfo;
