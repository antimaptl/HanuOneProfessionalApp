import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface KeyboardAvoidingProps {
  [key: string]: any;
}

export const KeyboardAvoiding: React.FC<KeyboardAvoidingProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>KeyboardAvoiding</Text>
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

export default KeyboardAvoiding;
