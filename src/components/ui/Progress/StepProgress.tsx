import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface StepProgressProps {
  [key: string]: any;
}

export const StepProgress: React.FC<StepProgressProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>StepProgress</Text>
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

export default StepProgress;
