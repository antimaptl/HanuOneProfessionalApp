import React from 'react';
import { Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../theme/colors';
import { styles } from './PracticeStepIndicator.styles';

interface PracticeStepIndicatorProps {
  currentStep: number;
  totalSteps?: number;
}

export const PracticeStepIndicator: React.FC<PracticeStepIndicatorProps> = ({
  currentStep,
  totalSteps = 3,
}) => {
  const steps = Array.from({ length: totalSteps }, (_, i) => i + 1);

  return (
    <View style={styles.container}>
      {steps.map((stepNum, idx) => {
        const isActive = stepNum === currentStep;
        const isCompleted = stepNum < currentStep;

        return (
          <React.Fragment key={stepNum}>
            <View
              style={[
                styles.circle,
                isActive && styles.circleActive,
                isCompleted && styles.circleCompleted,
              ]}>
              {isCompleted ? (
                <MaterialCommunityIcons
                  name="check"
                  size={14}
                  color={colors.white}
                />
              ) : (
                <Text
                  style={[
                    styles.stepText,
                    isActive && styles.stepTextActive,
                  ]}>
                  {stepNum}
                </Text>
              )}
            </View>

            {idx < steps.length - 1 && (
              <View
                style={[
                  styles.line,
                  stepNum < currentStep && styles.lineCompleted,
                ]}
              />
            )}
          </React.Fragment>
        );
      })}
    </View>
  );
};

export default PracticeStepIndicator;
