import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface PlanCardProps {
  [key: string]: any;
}

export const PlanCard: React.FC<PlanCardProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>PlanCard</Text>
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

export default PlanCard;
