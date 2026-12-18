import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface PhoneInputProps {
  [key: string]: any;
}

export const PhoneInput: React.FC<PhoneInputProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>PhoneInput</Text>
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

export default PhoneInput;
