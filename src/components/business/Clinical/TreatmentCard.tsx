import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface TreatmentCardProps {
  [key: string]: any;
}

export const TreatmentCard: React.FC<TreatmentCardProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>TreatmentCard</Text>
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

export default TreatmentCard;
