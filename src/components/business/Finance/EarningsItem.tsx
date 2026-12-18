import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface EarningsItemProps {
  [key: string]: any;
}

export const EarningsItem: React.FC<EarningsItemProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>EarningsItem</Text>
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

export default EarningsItem;
