import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface DoctorAvatarProps {
  [key: string]: any;
}

export const DoctorAvatar: React.FC<DoctorAvatarProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>DoctorAvatar</Text>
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

export default DoctorAvatar;
