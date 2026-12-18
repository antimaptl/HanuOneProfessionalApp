import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface ClinicalDocumentCardProps {
  [key: string]: any;
}

export const ClinicalDocumentCard: React.FC<ClinicalDocumentCardProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>ClinicalDocumentCard</Text>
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

export default ClinicalDocumentCard;
