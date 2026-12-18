import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface AppLoaderProps {
  [key: string]: any;
}

export const AppLoader: React.FC<AppLoaderProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>AppLoader</Text>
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

export default AppLoader;
