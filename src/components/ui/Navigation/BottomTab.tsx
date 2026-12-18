import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface BottomTabProps {
  [key: string]: any;
}

export const BottomTab: React.FC<BottomTabProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>BottomTab</Text>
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

export default BottomTab;
