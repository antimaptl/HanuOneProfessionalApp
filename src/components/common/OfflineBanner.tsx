import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface OfflineBannerProps {
  [key: string]: any;
}

export const OfflineBanner: React.FC<OfflineBannerProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>OfflineBanner</Text>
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

export default OfflineBanner;
