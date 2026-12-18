import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface AvatarGroupProps {
  [key: string]: any;
}

export const AvatarGroup: React.FC<AvatarGroupProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>AvatarGroup</Text>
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

export default AvatarGroup;
