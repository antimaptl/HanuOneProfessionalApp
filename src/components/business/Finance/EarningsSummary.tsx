import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface EarningsSummaryProps {
  [key: string]: any;
}

export const EarningsSummary: React.FC<EarningsSummaryProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>EarningsSummary</Text>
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

export default EarningsSummary;
