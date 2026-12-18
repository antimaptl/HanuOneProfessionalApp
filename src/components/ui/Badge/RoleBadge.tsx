import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface RoleBadgeProps {
  [key: string]: any;
}

export const RoleBadge: React.FC<RoleBadgeProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>RoleBadge</Text>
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

export default RoleBadge;
