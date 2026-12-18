import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface SectionHeaderProps {
  [key: string]: any;
}

export const SectionHeader: React.FC<SectionHeaderProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>SectionHeader</Text>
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

export default SectionHeader;
