import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface BackHeaderProps {
  [key: string]: any;
}

export const BackHeader: React.FC<BackHeaderProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>BackHeader</Text>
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

export default BackHeader;
