import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface AdmissionCardProps {
  [key: string]: any;
}

export const AdmissionCard: React.FC<AdmissionCardProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>AdmissionCard</Text>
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

export default AdmissionCard;
