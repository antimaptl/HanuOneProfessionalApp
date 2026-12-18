import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface FeeBreakdownProps {
  [key: string]: any;
}

export const FeeBreakdown: React.FC<FeeBreakdownProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>FeeBreakdown</Text>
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

export default FeeBreakdown;
