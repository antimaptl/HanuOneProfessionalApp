import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface PermissionBadgeProps {
  [key: string]: any;
}

export const PermissionBadge: React.FC<PermissionBadgeProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>PermissionBadge</Text>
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

export default PermissionBadge;
