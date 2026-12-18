import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface ScreenLoaderProps {
  [key: string]: any;
}

export const ScreenLoader: React.FC<ScreenLoaderProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>ScreenLoader</Text>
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

export default ScreenLoader;
