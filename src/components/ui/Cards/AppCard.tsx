import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface AppCardProps {
  [key: string]: any;
}

export const AppCard: React.FC<AppCardProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>AppCard</Text>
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

export default AppCard;
