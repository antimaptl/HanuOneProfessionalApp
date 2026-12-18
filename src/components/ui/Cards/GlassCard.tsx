import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface GlassCardProps {
  [key: string]: any;
}

export const GlassCard: React.FC<GlassCardProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>GlassCard</Text>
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

export default GlassCard;
