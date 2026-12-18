import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface SafeAreaProps {
  [key: string]: any;
}

export const SafeArea: React.FC<SafeAreaProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>SafeArea</Text>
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

export default SafeArea;
