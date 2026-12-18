import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface CardSkeletonProps {
  [key: string]: any;
}

export const CardSkeleton: React.FC<CardSkeletonProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>CardSkeleton</Text>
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

export default CardSkeleton;
