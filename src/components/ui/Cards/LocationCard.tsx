import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface LocationCardProps {
  [key: string]: any;
}

export const LocationCard: React.FC<LocationCardProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>LocationCard</Text>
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

export default LocationCard;
