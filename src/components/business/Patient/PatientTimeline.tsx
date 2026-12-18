import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface PatientTimelineProps {
  [key: string]: any;
}

export const PatientTimeline: React.FC<PatientTimelineProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>PatientTimeline</Text>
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

export default PatientTimeline;
