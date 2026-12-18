import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface TrendChartProps {
  [key: string]: any;
}

export const TrendChart: React.FC<TrendChartProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>TrendChart</Text>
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

export default TrendChart;
