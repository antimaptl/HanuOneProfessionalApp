import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface DateInputProps {
  [key: string]: any;
}

export const DateInput: React.FC<DateInputProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>DateInput</Text>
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

export default DateInput;
