import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface EmptyRecordsProps {
  [key: string]: any;
}

export const EmptyRecords: React.FC<EmptyRecordsProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>EmptyRecords</Text>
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

export default EmptyRecords;
