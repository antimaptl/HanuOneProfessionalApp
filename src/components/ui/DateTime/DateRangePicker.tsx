import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface DateRangePickerProps {
  [key: string]: any;
}

export const DateRangePicker: React.FC<DateRangePickerProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>DateRangePicker</Text>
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

export default DateRangePicker;
