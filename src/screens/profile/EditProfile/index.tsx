import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const EditProfileScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>EditProfile Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default EditProfileScreen;
