import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface ConsultationStatusProps {
  [key: string]: any;
}

export const ConsultationStatus: React.FC<ConsultationStatusProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>ConsultationStatus</Text>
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

export default ConsultationStatus;
