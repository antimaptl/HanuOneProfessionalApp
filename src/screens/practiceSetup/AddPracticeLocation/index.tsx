import React, { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StatusBar,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Line, Path, Rect } from 'react-native-svg';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../theme/colors';
import PracticeStepIndicator from '../components/PracticeStepIndicator';
import { useAppDispatch } from '../../../store/hooks';
import { addLocation, PracticeLocation } from '../../../store/practice/practiceSlice';
import { apiClient } from '../../../api/client/apiClient';
import { locationsApi } from '../../../api/physician/locationsApi';
import { storageService } from '../../../services/storage/storageService';
import { styles } from './AddPracticeLocation.styles';

interface AddPracticeLocationScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
}

type LocationType = 'clinic' | 'hospital' | 'visiting';

export const AddPracticeLocationScreen: React.FC<
  AddPracticeLocationScreenProps
> = ({ navigation }) => {
  const dispatch = useAppDispatch();

  const [locationType, setLocationType] = useState<LocationType>('clinic');
  const [clinicName, setClinicName] = useState('Sharma Heart Care Clinic');
  const [address1, setAddress1] = useState('123, MG Road, Near City Mall');
  const [address2, setAddress2] = useState('Fourth Floor, Sharma Complex');
  const [city, setCity] = useState('Indore');
  const [stateName, setStateName] = useState('Madhya Pradesh');
  const [pincode, setPincode] = useState('452001');
  const [phone, setPhone] = useState('98765 43210');
  const [isPrimary, setIsPrimary] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    try {
      const typeLabel =
        locationType === 'clinic'
          ? 'Clinic'
          : locationType === 'hospital'
          ? 'Hospital'
          : 'Visiting Location';

      const locationPayload: PracticeLocation = {
        id: 'loc_' + Date.now(),
        name: clinicName,
        type: typeLabel,
        addressLine1: address1,
        addressLine2: address2,
        city,
        state: stateName,
        pincode,
        contactPhone: `+91 ${phone}`,
        latitude: 22.7196,
        longitude: 75.8577,
        isPrimary,
        consultationTypes: ['OPD', 'Online', 'Both'],
        active: true,
      };

      // Call API
      await locationsApi.createLocation({
        location_type:
          locationType === 'clinic'
            ? 'CLINIC'
            : locationType === 'hospital'
            ? 'HOSPITAL'
            : 'VISITING',
        name: clinicName,
        address_line_1: address1,
        address_line_2: address2,
        city,
        state: stateName,
        pincode,
        contact_phone: `+91 ${phone}`,
        latitude: 22.7196,
        longitude: 75.8577,
        is_active: true,
      });

      // Save to Redux
      dispatch(addLocation(locationPayload));

      // Save active location to storage
      await storageService.setActiveLocationId(locationPayload.id);

      // Update onboarding progress
      const currentOnboarding = (await storageService.getOnboardingState()) || {
        isCompleted: false,
        currentStep: 3,
      };
      await storageService.setOnboardingState({
        ...currentOnboarding,
        hasLocationConfigured: true,
        currentStep: 4,
      });

      navigation.navigate('SetSchedule');
    } catch (e: any) {
      console.warn('[AddPracticeLocation] Save error:', e);
      const msg = e.response?.data?.message || e.message || 'Failed to save practice location.';
      Alert.alert('Location Save Error', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />

      {/* Header with Step Indicator */}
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

        <View style={styles.stepIndicatorWrapper}>
          <PracticeStepIndicator currentStep={2} totalSteps={3} />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Add Practice Location</Text>
        <Text style={styles.subtitle}>
          Add the places where you see patients. You can add multiple locations.
        </Text>

        {/* Location Type Cards */}
        <View style={styles.typeSelectorRow}>
          {/* Clinic */}
          <Pressable
            style={[
              styles.typeCard,
              locationType === 'clinic' && styles.typeCardSelected,
            ]}
            onPress={() => setLocationType('clinic')}>
            {locationType === 'clinic' && (
              <View style={styles.typeCheckBadge}>
                <MaterialCommunityIcons
                  name="check"
                  size={12}
                  color={colors.white}
                />
              </View>
            )}
            <MaterialCommunityIcons
              name="domain"
              size={26}
              color={
                locationType === 'clinic' ? colors.primary : colors.textSecondary
              }
              style={styles.typeIcon}
            />
            <Text
              style={[
                styles.typeLabel,
                locationType === 'clinic' && styles.typeLabelSelected,
              ]}>
              Clinic
            </Text>
          </Pressable>

          {/* Hospital */}
          <Pressable
            style={[
              styles.typeCard,
              locationType === 'hospital' && styles.typeCardSelected,
            ]}
            onPress={() => setLocationType('hospital')}>
            {locationType === 'hospital' && (
              <View style={styles.typeCheckBadge}>
                <MaterialCommunityIcons
                  name="check"
                  size={12}
                  color={colors.white}
                />
              </View>
            )}
            <MaterialCommunityIcons
              name="hospital-building"
              size={26}
              color={
                locationType === 'hospital'
                  ? colors.primary
                  : colors.textSecondary
              }
              style={styles.typeIcon}
            />
            <Text
              style={[
                styles.typeLabel,
                locationType === 'hospital' && styles.typeLabelSelected,
              ]}>
              Hospital
            </Text>
          </Pressable>

          {/* Visiting Location */}
          <Pressable
            style={[
              styles.typeCard,
              locationType === 'visiting' && styles.typeCardSelected,
            ]}
            onPress={() => setLocationType('visiting')}>
            {locationType === 'visiting' && (
              <View style={styles.typeCheckBadge}>
                <MaterialCommunityIcons
                  name="check"
                  size={12}
                  color={colors.white}
                />
              </View>
            )}
            <MaterialCommunityIcons
              name="home-outline"
              size={26}
              color={
                locationType === 'visiting'
                  ? colors.primary
                  : colors.textSecondary
              }
              style={styles.typeIcon}
            />
            <Text
              style={[
                styles.typeLabel,
                locationType === 'visiting' && styles.typeLabelSelected,
              ]}>
              Visiting Location
            </Text>
          </Pressable>
        </View>

        {/* Clinic Name */}
        <View style={styles.formGroup}>
          <View style={styles.labelRow}>
            <Text style={styles.label}>Clinic Name</Text>
            <Text style={styles.requiredStar}>*</Text>
          </View>
          <TextInput
            style={styles.input}
            value={clinicName}
            onChangeText={setClinicName}
            placeholder="e.g. Sharma Heart Care Clinic"
            placeholderTextColor={colors.textMuted}
          />
        </View>

        {/* Address Line 1 */}
        <View style={styles.formGroup}>
          <View style={styles.labelRow}>
            <Text style={styles.label}>Address Line 1</Text>
            <Text style={styles.requiredStar}>*</Text>
          </View>
          <TextInput
            style={styles.input}
            value={address1}
            onChangeText={setAddress1}
            placeholder="Street address or locality"
            placeholderTextColor={colors.textMuted}
          />
        </View>

        {/* Address Line 2 */}
        <View style={styles.formGroup}>
          <View style={styles.labelRow}>
            <Text style={styles.label}>Address Line 2 (Optional)</Text>
          </View>
          <TextInput
            style={styles.input}
            value={address2}
            onChangeText={setAddress2}
            placeholder="Floor, building, landmark"
            placeholderTextColor={colors.textMuted}
          />
        </View>

        {/* City & State */}
        <View style={[styles.formGroup, styles.twoColRow]}>
          <View style={styles.halfCol}>
            <View style={styles.labelRow}>
              <Text style={styles.label}>City</Text>
              <Text style={styles.requiredStar}>*</Text>
            </View>
            <TextInput
              style={styles.input}
              value={city}
              onChangeText={setCity}
              placeholder="City"
              placeholderTextColor={colors.textMuted}
            />
          </View>

          <View style={styles.halfCol}>
            <View style={styles.labelRow}>
              <Text style={styles.label}>State</Text>
              <Text style={styles.requiredStar}>*</Text>
            </View>
            <View style={styles.dropdownSelector}>
              <Text style={styles.dropdownText}>{stateName}</Text>
              <MaterialCommunityIcons
                name="chevron-down"
                size={20}
                color={colors.textMuted}
              />
            </View>
          </View>
        </View>

        {/* Pincode & Contact Phone */}
        <View style={[styles.formGroup, styles.twoColRow]}>
          <View style={styles.halfCol}>
            <View style={styles.labelRow}>
              <Text style={styles.label}>Pincode</Text>
              <Text style={styles.requiredStar}>*</Text>
            </View>
            <TextInput
              style={styles.input}
              value={pincode}
              onChangeText={setPincode}
              keyboardType="number-pad"
              maxLength={6}
              placeholder="452001"
              placeholderTextColor={colors.textMuted}
            />
          </View>

          <View style={styles.halfCol}>
            <View style={styles.labelRow}>
              <Text style={styles.label}>Contact Phone</Text>
              <Text style={styles.requiredStar}>*</Text>
            </View>
            <View style={styles.phoneInputRow}>
              <View style={styles.countryCodePill}>
                <Text style={styles.countryCodeText}>+91</Text>
                <MaterialCommunityIcons
                  name="chevron-down"
                  size={16}
                  color={colors.textMuted}
                />
              </View>
              <TextInput
                style={styles.phoneInput}
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                placeholder="Phone number"
                placeholderTextColor={colors.textMuted}
              />
            </View>
          </View>
        </View>

        {/* Location on Map */}
        <View style={styles.mapSectionHeader}>
          <Text style={styles.label}>Location on Map</Text>
        </View>

        <View style={styles.mapSearchContainer}>
          <MaterialCommunityIcons
            name="magnify"
            size={20}
            color={colors.textMuted}
          />
          <TextInput
            style={styles.mapSearchInput}
            placeholder="Search address or drag pin"
            placeholderTextColor={colors.textMuted}
          />
        </View>

        {/* Map Preview */}
        <View style={styles.mapPreviewContainer}>
          {/* Stylized vector map streets */}
          <Svg
            width="100%"
            height="100%"
            viewBox="0 0 320 150"
            style={{ position: 'absolute' }}>
            <Rect width="320" height="150" fill={colors.mapBg} />
            <Path
              d="M0 40 L320 40 M0 110 L320 110 M80 0 L80 150 M240 0 L240 150 M0 75 L320 75"
              stroke={colors.border}
              strokeWidth="5"
            />
            <Path
              d="M40 0 L40 150 M160 0 L160 150 M280 0 L280 150"
              stroke={colors.borderLight}
              strokeWidth="3"
            />
            <Path
              d="M0 20 L320 140 M0 140 L320 20"
              stroke={colors.borderLight}
              strokeWidth="2"
            />
          </Svg>

          {/* Floating Address Pill Tooltip */}
          <View style={styles.mapTooltipBadge}>
            <Text style={styles.mapTooltipText}>
              123, MG Road, Indore 452001
            </Text>
          </View>

          {/* Map Pin Marker */}
          <View style={styles.mapPinMarker}>
            <MaterialCommunityIcons
              name="map-marker"
              size={34}
              color={colors.mapPin}
            />
          </View>

          {/* Locate Me button */}
          <View style={styles.locateMeButton}>
            <MaterialCommunityIcons
              name="crosshairs-gps"
              size={18}
              color={colors.textBrandHigh}
            />
          </View>
        </View>

        {/* Coordinates Box */}
        <View style={styles.coordRow}>
          <View style={styles.coordBox}>
            <Text style={styles.coordLabel}>Latitude</Text>
            <Text style={styles.coordValue}>22.7196</Text>
          </View>
          <View style={styles.coordBox}>
            <Text style={styles.coordLabel}>Longitude</Text>
            <Text style={styles.coordValue}>75.8577</Text>
          </View>
        </View>

        {/* Primary Location Switch */}
        <View style={styles.primaryToggleRow}>
          <Switch
            value={isPrimary}
            onValueChange={setIsPrimary}
            trackColor={{
              false: colors.switchInactive,
              true: colors.switchActive,
            }}
            thumbColor={colors.white}
          />
          <View style={styles.toggleTextContainer}>
            <Text style={styles.primaryToggleTitle}>Set as Primary Location</Text>
            <Text style={styles.primaryToggleSubtitle}>
              This will be your default practice location.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Pressable
          style={styles.saveButton}
          onPress={handleSave}
          accessibilityRole="button"
          accessibilityLabel="Save Location">
          <Text style={styles.saveButtonText}>Save Location</Text>
          <MaterialCommunityIcons
            name="arrow-right"
            size={20}
            color={colors.white}
          />
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default AddPracticeLocationScreen;
