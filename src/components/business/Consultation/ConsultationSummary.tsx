import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface ConsultationSummaryProps {
  [key: string]: any;
}

export const ConsultationSummary: React.FC<ConsultationSummaryProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>ConsultationSummary</Text>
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

export default ConsultationSummary;
