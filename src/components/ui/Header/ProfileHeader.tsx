import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface ProfileHeaderProps {
  [key: string]: any;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>ProfileHeader</Text>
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

export default ProfileHeader;
