import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface DatePickerProps {
  [key: string]: any;
}

export const DatePicker: React.FC<DatePickerProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>DatePicker</Text>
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

export default DatePicker;
