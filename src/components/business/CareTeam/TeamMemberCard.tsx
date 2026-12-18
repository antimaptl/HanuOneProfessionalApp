import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface TeamMemberCardProps {
  [key: string]: any;
}

export const TeamMemberCard: React.FC<TeamMemberCardProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>TeamMemberCard</Text>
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

export default TeamMemberCard;
