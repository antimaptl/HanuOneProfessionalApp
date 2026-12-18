import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface PrimaryButtonProps {
  [key: string]: any;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>PrimaryButton</Text>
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

export default PrimaryButton;
