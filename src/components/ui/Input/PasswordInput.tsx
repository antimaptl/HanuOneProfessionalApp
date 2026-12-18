import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface PasswordInputProps {
  [key: string]: any;
}

export const PasswordInput: React.FC<PasswordInputProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>PasswordInput</Text>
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

export default PasswordInput;
