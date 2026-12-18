import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface CircularProgressProps {
  [key: string]: any;
}

export const CircularProgress: React.FC<CircularProgressProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>CircularProgress</Text>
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

export default CircularProgress;
