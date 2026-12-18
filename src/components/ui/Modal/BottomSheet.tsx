import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface BottomSheetProps {
  [key: string]: any;
}

export const BottomSheet: React.FC<BottomSheetProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>BottomSheet</Text>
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

export default BottomSheet;
