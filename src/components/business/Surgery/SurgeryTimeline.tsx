import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface SurgeryTimelineProps {
  [key: string]: any;
}

export const SurgeryTimeline: React.FC<SurgeryTimelineProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>SurgeryTimeline</Text>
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

export default SurgeryTimeline;
