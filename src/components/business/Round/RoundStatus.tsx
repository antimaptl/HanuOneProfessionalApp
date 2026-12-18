import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface RoundStatusProps {
  [key: string]: any;
}

export const RoundStatus: React.FC<RoundStatusProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>RoundStatus</Text>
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

export default RoundStatus;
