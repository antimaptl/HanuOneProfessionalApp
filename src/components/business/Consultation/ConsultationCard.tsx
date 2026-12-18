import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface ConsultationCardProps {
  [key: string]: any;
}

export const ConsultationCard: React.FC<ConsultationCardProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>ConsultationCard</Text>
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

export default ConsultationCard;
