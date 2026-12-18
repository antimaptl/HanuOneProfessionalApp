import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface FloatingActionButtonProps {
  [key: string]: any;
}

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>FloatingActionButton</Text>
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

export default FloatingActionButton;
