import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface SecondaryButtonProps {
  [key: string]: any;
}

export const SecondaryButton: React.FC<SecondaryButtonProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>SecondaryButton</Text>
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

export default SecondaryButton;
