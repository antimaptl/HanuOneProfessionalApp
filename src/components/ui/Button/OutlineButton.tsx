import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface OutlineButtonProps {
  [key: string]: any;
}

export const OutlineButton: React.FC<OutlineButtonProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>OutlineButton</Text>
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

export default OutlineButton;
