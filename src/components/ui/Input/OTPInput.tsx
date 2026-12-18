import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface OTPInputProps {
  [key: string]: any;
}

export const OTPInput: React.FC<OTPInputProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>OTPInput</Text>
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

export default OTPInput;
