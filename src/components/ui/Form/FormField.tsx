import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface FormFieldProps {
  [key: string]: any;
}

export const FormField: React.FC<FormFieldProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>FormField</Text>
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

export default FormField;
