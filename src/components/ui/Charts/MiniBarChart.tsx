import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface MiniBarChartProps {
  [key: string]: any;
}

export const MiniBarChart: React.FC<MiniBarChartProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>MiniBarChart</Text>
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

export default MiniBarChart;
