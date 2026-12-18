import React from 'react';
import { Text, View } from 'react-native';
import { styles } from './VerificationStepIndicator.styles';

interface VerificationStepIndicatorProps {
  currentStep: number;
  totalSteps?: number;
}

export const VerificationStepIndicator: React.FC<VerificationStepIndicatorProps> = ({
  currentStep,
  totalSteps = 4,
}) => {
  const steps = Array.from({ length: totalSteps }, (_, i) => i + 1);

  return (
    <View style={styles.container}>
      {steps.map((stepNum, idx) => {
        const isActive = stepNum === currentStep;
        const isCompleted = stepNum < currentStep;

        return (
          <React.Fragment key={stepNum}>
            {/* Step Circle */}
            <View
              style={[
                styles.circle,
                isActive && styles.circleActive,
                isCompleted && styles.circleCompleted,
              ]}>
              <Text
                style={[
                  styles.stepText,
                  (isActive || isCompleted) && styles.stepTextActive,
                ]}>
                {stepNum}
              </Text>
            </View>

            {/* Connecting Line between steps */}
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

export default VerificationStepIndicator;
