import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface RoundCardProps {
  [key: string]: any;
}

export const RoundCard: React.FC<RoundCardProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>RoundCard</Text>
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

export default RoundCard;
