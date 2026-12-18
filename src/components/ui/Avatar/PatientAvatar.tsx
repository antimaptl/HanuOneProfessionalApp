import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface PatientAvatarProps {
  [key: string]: any;
}

export const PatientAvatar: React.FC<PatientAvatarProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>PatientAvatar</Text>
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

export default PatientAvatar;
