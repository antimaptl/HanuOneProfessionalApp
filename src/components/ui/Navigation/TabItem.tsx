import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface TabItemProps {
  [key: string]: any;
}

export const TabItem: React.FC<TabItemProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>TabItem</Text>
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

export default TabItem;
