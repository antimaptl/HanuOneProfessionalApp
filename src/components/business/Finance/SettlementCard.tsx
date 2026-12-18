import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface SettlementCardProps {
  [key: string]: any;
}

export const SettlementCard: React.FC<SettlementCardProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>SettlementCard</Text>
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

export default SettlementCard;
