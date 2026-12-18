import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface DiagnosisCardProps {
  [key: string]: any;
}

export const DiagnosisCard: React.FC<DiagnosisCardProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>DiagnosisCard</Text>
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

export default DiagnosisCard;
