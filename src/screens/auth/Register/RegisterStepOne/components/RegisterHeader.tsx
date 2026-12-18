import React from 'react';
import { Pressable, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../../../theme/colors';
import { styles } from '../RegisterStepOne.styles';
import { RegisterStep } from '../types';

interface RegisterHeaderProps {
  step: RegisterStep;
  loading: boolean;
  onBack: () => void;
}

export const RegisterHeader: React.FC<RegisterHeaderProps> = ({
  step,
  loading,
  onBack,
}) => {
  return (
    <View style={styles.header}>
      <Pressable
        onPress={onBack}
        disabled={loading}
        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        accessibilityRole="button"
        accessibilityLabel="Go back">
        <MaterialCommunityIcons
          name="chevron-left"
          size={28}
          color={colors.textBrandHigh}
        />
      </Pressable>

      {step < 4 && (
        <View style={styles.steps}>
          {[1, 2, 3].map((n) => (
            <View
              key={n}
              style={[
                styles.stepPill,
                n <= step ? styles.stepPillActive : styles.stepPillInactive,
              ]}
            />
          ))}
        </View>
      )}

      <View style={{ width: 28 }} />
    </View>
  );
};

export default RegisterHeader;
