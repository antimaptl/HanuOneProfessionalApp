import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../theme/colors';
import VerificationStepIndicator from '../components/VerificationStepIndicator';
import { styles } from './SpecializationQualification.styles';

interface SpecializationQualificationScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
}

export const SpecializationQualificationScreen: React.FC<
  SpecializationQualificationScreenProps
> = ({ navigation }) => {
  const [specialization, setSpecialization] = useState('Cardiology');
  const [subSpecialization, setSubSpecialization] = useState(
    'Interventional Cardiology',
  );
  const [qualifications, setQualifications] = useState([
    'MBBS',
    'MD (General Medicine)',
  ]);
  const [experience, setExperience] = useState('10+ Years');

  const handleRemoveQualification = (item: string) => {
    setQualifications(qualifications.filter((q) => q !== item));
  };

  const handleAddQualification = () => {
    const list = ['DM (Cardiology)', 'DNB (Cardiology)', 'FACC'];
    const next = list.find((q) => !qualifications.includes(q));
    if (next) {
      setQualifications([...qualifications, next]);
    }
  };

  const handleContinue = () => {
    navigation.navigate('MedicalRegistration');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />

      {/* Top Header & Step Indicator */}
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Back">
          <MaterialCommunityIcons
            name="chevron-left"
            size={28}
            color={colors.textBrandHigh}
          />
        </Pressable>

        <VerificationStepIndicator currentStep={2} totalSteps={4} />

        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>Specialization & Qualification</Text>
          <Text style={styles.subtitle}>
            Add your medical specialization and qualifications.
          </Text>
        </View>

        {/* Field 1: Specialization */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>
            Specialization <Text style={styles.required}>*</Text>
          </Text>
          <Pressable style={styles.dropdownCard} accessibilityRole="button">
            <Text style={styles.dropdownText}>{specialization}</Text>
            <MaterialCommunityIcons
              name="chevron-down"
              size={22}
              color={colors.textSecondary}
            />
          </Pressable>
        </View>

        {/* Field 2: Sub Specialization */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Sub Specialization</Text>
          <Pressable style={styles.dropdownCard} accessibilityRole="button">
            <Text style={styles.dropdownText}>{subSpecialization}</Text>
            <MaterialCommunityIcons
              name="chevron-down"
              size={22}
              color={colors.textSecondary}
            />
          </Pressable>
        </View>

        {/* Field 3: Qualifications */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>
            Qualifications <Text style={styles.required}>*</Text>
          </Text>
          <View style={styles.chipsRow}>
            {qualifications.map((item) => (
              <View key={item} style={styles.chip}>
                <Text style={styles.chipText}>{item}</Text>
                <Pressable
                  onPress={() => handleRemoveQualification(item)}
                  hitSlop={6}
                  accessibilityRole="button">
                  <MaterialCommunityIcons
                    name="close"
                    size={14}
                    color={colors.primary}
                  />
                </Pressable>
              </View>
            ))}

            <Pressable
              onPress={handleAddQualification}
              style={styles.addChipButton}
              accessibilityRole="button">
              <MaterialCommunityIcons
                name="plus"
                size={15}
                color={colors.primary}
              />
              <Text style={styles.addChipText}>Add More</Text>
            </Pressable>
          </View>
        </View>

        {/* Field 4: Experience */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>
            Experience <Text style={styles.required}>*</Text>
          </Text>
          <Pressable style={styles.dropdownCard} accessibilityRole="button">
            <Text style={styles.dropdownText}>{experience}</Text>
            <MaterialCommunityIcons
              name="chevron-down"
              size={22}
              color={colors.textSecondary}
            />
          </Pressable>
        </View>
      </ScrollView>

      {/* Bottom Continue Button */}
      <View style={styles.bottomContainer}>
        <Pressable
          onPress={handleContinue}
          style={styles.continueButton}
          accessibilityRole="button">
          <Text style={styles.continueButtonText}>Continue</Text>
          <MaterialCommunityIcons
            name="arrow-right"
            size={19}
            color={colors.white}
            style={styles.buttonIcon}
          />
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default SpecializationQualificationScreen;
