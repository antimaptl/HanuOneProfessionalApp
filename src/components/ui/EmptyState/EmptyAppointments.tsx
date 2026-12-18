import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface EmptyAppointmentsProps {
  [key: string]: any;
}

export const EmptyAppointments: React.FC<EmptyAppointmentsProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>EmptyAppointments</Text>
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

export default EmptyAppointments;
