import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface VerifiedBadgeProps {
  [key: string]: any;
}

export const VerifiedBadge: React.FC<VerifiedBadgeProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>VerifiedBadge</Text>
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

export default VerifiedBadge;
