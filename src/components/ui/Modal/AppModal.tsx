import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface AppModalProps {
  [key: string]: any;
}

export const AppModal: React.FC<AppModalProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>AppModal</Text>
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

export default AppModal;
