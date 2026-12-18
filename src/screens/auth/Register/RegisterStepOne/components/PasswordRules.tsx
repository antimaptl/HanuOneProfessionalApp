import React from 'react';
import { Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../../../theme/colors';
import { styles } from '../RegisterStepOne.styles';
import { PasswordRulesState } from '../types';

interface PasswordRulesProps {
  rules: PasswordRulesState;
}

export const PasswordRules: React.FC<PasswordRulesProps> = ({ rules }) => {
  const ruleItems: [boolean, string][] = [
    [rules.length, 'At least 8 characters'],
    [rules.upper, 'One uppercase letter'],
    [rules.number, 'One number'],
    [rules.special, 'One special character'],
  ];

  return (
    <View style={styles.rules}>
      {ruleItems.map(([ok, text]) => (
        <View style={styles.rule} key={text}>
          <MaterialCommunityIcons
            name={ok ? 'check-circle' : 'circle-outline'}
            size={14}
            color={ok ? colors.success : colors.textMuted}
          />
          <Text style={[styles.ruleText, ok && styles.ruleTextOk]}>
            {text}
          </Text>
        </View>
      ))}
    </View>
  );
};

export default PasswordRules;
