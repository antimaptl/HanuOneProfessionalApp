import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface SkeletonProps {
  [key: string]: any;
}

export const Skeleton: React.FC<SkeletonProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Skeleton</Text>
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

export default Skeleton;
