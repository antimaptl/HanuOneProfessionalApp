import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface ToggleProps {
  [key: string]: any;
}

export const Toggle: React.FC<ToggleProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Toggle</Text>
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

export default Toggle;
