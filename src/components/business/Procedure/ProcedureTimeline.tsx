import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface ProcedureTimelineProps {
  [key: string]: any;
}

export const ProcedureTimeline: React.FC<ProcedureTimelineProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>ProcedureTimeline</Text>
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

export default ProcedureTimeline;
