import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface TimeInputProps {
  [key: string]: any;
}

export const TimeInput: React.FC<TimeInputProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>TimeInput</Text>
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

export default TimeInput;
