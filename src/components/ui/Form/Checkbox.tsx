import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface CheckboxProps {
  [key: string]: any;
}

export const Checkbox: React.FC<CheckboxProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Checkbox</Text>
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

export default Checkbox;
