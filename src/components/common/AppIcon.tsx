import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface AppIconProps {
  [key: string]: any;
}

export const AppIcon: React.FC<AppIconProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>AppIcon</Text>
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

export default AppIcon;
