import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface DropdownProps {
  [key: string]: any;
}

export const Dropdown: React.FC<DropdownProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Dropdown</Text>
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

export default Dropdown;
