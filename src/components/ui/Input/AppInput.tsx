import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface AppInputProps {
  [key: string]: any;
}

export const AppInput: React.FC<AppInputProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>AppInput</Text>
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

export default AppInput;
