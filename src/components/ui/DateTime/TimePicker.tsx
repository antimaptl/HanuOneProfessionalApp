import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface TimePickerProps {
  [key: string]: any;
}

export const TimePicker: React.FC<TimePickerProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>TimePicker</Text>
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

export default TimePicker;
