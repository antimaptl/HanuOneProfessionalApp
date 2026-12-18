import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface RadioButtonProps {
  [key: string]: any;
}

export const RadioButton: React.FC<RadioButtonProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>RadioButton</Text>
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

export default RadioButton;
