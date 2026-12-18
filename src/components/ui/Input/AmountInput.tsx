import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface AmountInputProps {
  [key: string]: any;
}

export const AmountInput: React.FC<AmountInputProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>AmountInput</Text>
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

export default AmountInput;
