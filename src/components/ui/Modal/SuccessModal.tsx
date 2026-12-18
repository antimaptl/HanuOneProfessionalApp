import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface SuccessModalProps {
  [key: string]: any;
}

export const SuccessModal: React.FC<SuccessModalProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>SuccessModal</Text>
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

export default SuccessModal;
