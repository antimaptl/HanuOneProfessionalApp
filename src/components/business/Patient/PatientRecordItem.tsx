import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface PatientRecordItemProps {
  [key: string]: any;
}

export const PatientRecordItem: React.FC<PatientRecordItemProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>PatientRecordItem</Text>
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

export default PatientRecordItem;
