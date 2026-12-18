import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface PrescriptionCardProps {
  [key: string]: any;
}

export const PrescriptionCard: React.FC<PrescriptionCardProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>PrescriptionCard</Text>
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

export default PrescriptionCard;
