import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface IconButtonProps {
  [key: string]: any;
}

export const IconButton: React.FC<IconButtonProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>IconButton</Text>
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

export default IconButton;
