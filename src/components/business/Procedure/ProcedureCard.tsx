import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface ProcedureCardProps {
  [key: string]: any;
}

export const ProcedureCard: React.FC<ProcedureCardProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>ProcedureCard</Text>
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

export default ProcedureCard;
