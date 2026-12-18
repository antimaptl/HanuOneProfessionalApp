import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface ErrorModalProps {
  [key: string]: any;
}

export const ErrorModal: React.FC<ErrorModalProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>ErrorModal</Text>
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

export default ErrorModal;
