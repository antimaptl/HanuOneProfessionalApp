import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface EmptyGenericProps {
  [key: string]: any;
}

export const EmptyGeneric: React.FC<EmptyGenericProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>EmptyGeneric</Text>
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

export default EmptyGeneric;
