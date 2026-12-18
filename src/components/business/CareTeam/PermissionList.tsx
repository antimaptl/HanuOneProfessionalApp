import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface PermissionListProps {
  [key: string]: any;
}

export const PermissionList: React.FC<PermissionListProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>PermissionList</Text>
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

export default PermissionList;
