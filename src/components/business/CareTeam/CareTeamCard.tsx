import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface CareTeamCardProps {
  [key: string]: any;
}

export const CareTeamCard: React.FC<CareTeamCardProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>CareTeamCard</Text>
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

export default CareTeamCard;
