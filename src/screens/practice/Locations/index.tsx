import React, { useEffect } from 'react';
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
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  updateLocation,
  setActiveLocation,
  PracticeLocation,
} from '../../../store/practice/practiceSlice';
import { storageService } from '../../../services/storage/storageService';
import { styles } from './Locations.styles';

interface LocationsScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
}

export const LocationsScreen: React.FC<LocationsScreenProps> = ({
  navigation,
}) => {
  const dispatch = useAppDispatch();
  const locations = useAppSelector((state) => state.practice.locations);
  const activeLocationId = useAppSelector(
    (state) => state.practice.activeLocationId
  );

  const handleSetPrimary = async (loc: PracticeLocation) => {
    dispatch(updateLocation({ ...loc, isPrimary: true }));
    dispatch(setActiveLocation(loc.id));
    await storageService.setActiveLocationId(loc.id);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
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
        <Text style={styles.headerTitle}>Practice Locations</Text>
        <Pressable
          style={styles.addHeaderButton}
          onPress={() => navigation.navigate('AddPracticeLocation')}
          accessibilityRole="button">
          <MaterialCommunityIcons name="plus" size={16} color={colors.primary} />
          <Text style={styles.addHeaderText}>Add</Text>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Info Banner */}
        <View style={styles.infoBanner}>
          <MaterialCommunityIcons
            name="information-outline"
            size={20}
            color={colors.primary}
          />
          <Text style={styles.infoText}>
            Patients and bookings are linked to your practice locations. You can configure schedules per location.
          </Text>
        </View>

        {/* Locations List */}
        {locations.map((loc) => {
          const isPrimary = loc.isPrimary || loc.id === activeLocationId;
          return (
            <View
              key={loc.id}
              style={[
                styles.locationCard,
                isPrimary && styles.locationCardPrimary,
              ]}>
              <View style={styles.cardTopRow}>
                <View style={styles.typeBadge}>
                  <MaterialCommunityIcons
                    name={
                      loc.type === 'Hospital'
                        ? 'hospital-building'
                        : 'domain'
                    }
                    size={16}
                    color={colors.primary}
                  />
                  <Text style={styles.typeBadgeText}>{loc.type}</Text>
                </View>

                {isPrimary ? (
                  <View style={styles.primaryPill}>
                    <Text style={styles.primaryText}>Primary Location</Text>
                  </View>
                ) : null}
              </View>

              <Text style={styles.clinicName}>{loc.name}</Text>

              <View style={styles.addressRow}>
                <MaterialCommunityIcons
                  name="map-marker-outline"
                  size={18}
                  color={colors.textSecondary}
                />
                <Text style={styles.addressText}>
                  {loc.addressLine1}
                  {loc.addressLine2 ? `, ${loc.addressLine2}` : ''}, {loc.city},{' '}
                  {loc.state} - {loc.pincode}
                </Text>
              </View>

              <View style={styles.phoneRow}>
                <MaterialCommunityIcons
                  name="phone-outline"
                  size={16}
                  color={colors.textSecondary}
                />
                <Text style={styles.phoneText}>{loc.contactPhone}</Text>
              </View>

              {/* Schedule Summary */}
              <View style={styles.scheduleSummaryBox}>
                <Text style={styles.scheduleLabel}>Consultation Schedule</Text>
                <Text style={styles.scheduleValue}>
                  Mon - Sat • 09:00 AM - 01:00 PM & 05:00 PM - 08:00 PM
                </Text>
              </View>

              {/* Actions Row */}
              <View style={styles.actionsRow}>
                {!isPrimary ? (
                  <Pressable
                    style={styles.primaryActionButton}
                    onPress={() => handleSetPrimary(loc)}
                    accessibilityRole="button">
                    <Text style={styles.primaryActionButtonText}>
                      Set as Primary
                    </Text>
                  </Pressable>
                ) : null}

                <Pressable
                  style={styles.actionButtonOutline}
                  onPress={() => navigation.navigate('SetSchedule')}
                  accessibilityRole="button">
                  <Text style={styles.actionButtonOutlineText}>
                    Edit Schedule
                  </Text>
                </Pressable>

                <Pressable
                  style={styles.actionButtonOutline}
                  onPress={() => navigation.navigate('AddPracticeLocation')}
                  accessibilityRole="button">
                  <Text style={styles.actionButtonOutlineText}>Edit</Text>
                </Pressable>
              </View>
            </View>
          );
        })}

        {/* Add Practice Location Button */}
        <Pressable
          style={styles.bottomAddButton}
          onPress={() => navigation.navigate('AddPracticeLocation')}
          accessibilityRole="button">
          <MaterialCommunityIcons name="plus" size={20} color={colors.white} />
          <Text style={styles.bottomAddButtonText}>Add Another Location</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

export default LocationsScreen;
