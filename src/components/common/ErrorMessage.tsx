import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface ErrorMessageProps {
  [key: string]: any;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>ErrorMessage</Text>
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

export default ErrorMessage;
