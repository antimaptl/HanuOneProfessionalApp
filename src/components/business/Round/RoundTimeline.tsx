import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface RoundTimelineProps {
  [key: string]: any;
}

export const RoundTimeline: React.FC<RoundTimelineProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>RoundTimeline</Text>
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

export default RoundTimeline;
