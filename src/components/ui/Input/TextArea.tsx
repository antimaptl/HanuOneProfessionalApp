import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface TextAreaProps {
  [key: string]: any;
}

export const TextArea: React.FC<TextAreaProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>TextArea</Text>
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

export default TextArea;
