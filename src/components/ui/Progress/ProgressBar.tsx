import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface ProgressBarProps {
  [key: string]: any;
}

export const ProgressBar: React.FC<ProgressBarProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>ProgressBar</Text>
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

export default ProgressBar;
