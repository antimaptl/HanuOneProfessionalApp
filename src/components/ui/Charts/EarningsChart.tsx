import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface EarningsChartProps {
  [key: string]: any;
}

export const EarningsChart: React.FC<EarningsChartProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>EarningsChart</Text>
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

export default EarningsChart;
