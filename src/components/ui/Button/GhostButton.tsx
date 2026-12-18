import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface GhostButtonProps {
  [key: string]: any;
}

export const GhostButton: React.FC<GhostButtonProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>GhostButton</Text>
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

export default GhostButton;
