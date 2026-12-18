import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface SurgeryCardProps {
  [key: string]: any;
}

export const SurgeryCard: React.FC<SurgeryCardProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>SurgeryCard</Text>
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

export default SurgeryCard;
