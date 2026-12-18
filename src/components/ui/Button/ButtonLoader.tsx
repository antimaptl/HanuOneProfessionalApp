import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface ButtonLoaderProps {
  [key: string]: any;
}

export const ButtonLoader: React.FC<ButtonLoaderProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>ButtonLoader</Text>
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

export default ButtonLoader;
