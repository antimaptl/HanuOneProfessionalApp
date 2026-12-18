import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface DangerButtonProps {
  [key: string]: any;
}

export const DangerButton: React.FC<DangerButtonProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>DangerButton</Text>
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

export default DangerButton;
