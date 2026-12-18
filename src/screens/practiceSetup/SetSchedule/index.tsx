import React, { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StatusBar,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../theme/colors';
import PracticeStepIndicator from '../components/PracticeStepIndicator';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { setSchedule as setReduxSchedule } from '../../../store/practice/practiceSlice';
import { apiClient } from '../../../api/client/apiClient';
import { schedulesApi } from '../../../api/physician/schedulesApi';
import { storageService } from '../../../services/storage/storageService';
import { styles } from './SetSchedule.styles';

interface SetScheduleScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
    replace?: (route: string, params?: object) => void;
  };
}

type ConsultationType = 'opd' | 'online' | 'both';

interface TimeSlot {
  start: string;
  end: string;
}

interface DaySchedule {
  day: string;
  enabled: boolean;
  slots: TimeSlot[];
}

const INITIAL_SCHEDULE: DaySchedule[] = [
  {
    day: 'Monday',
    enabled: true,
    slots: [
      { start: '09:00 AM', end: '01:00 PM' },
      { start: '05:00 PM', end: '08:00 PM' },
    ],
  },
  {
    day: 'Tuesday',
    enabled: true,
    slots: [{ start: '09:00 AM', end: '01:00 PM' }],
  },
  {
    day: 'Wednesday',
    enabled: true,
    slots: [
      { start: '09:00 AM', end: '01:00 PM' },
      { start: '05:00 PM', end: '08:00 PM' },
    ],
  },
  {
    day: 'Thursday',
    enabled: true,
    slots: [{ start: '09:00 AM', end: '01:00 PM' }],
  },
  {
    day: 'Friday',
    enabled: true,
    slots: [
      { start: '09:00 AM', end: '01:00 PM' },
      { start: '05:00 PM', end: '08:00 PM' },
    ],
  },
  {
    day: 'Saturday',
    enabled: true,
    slots: [{ start: '10:00 AM', end: '02:00 PM' }],
  },
  {
    day: 'Sunday',
    enabled: false,
    slots: [],
  },
];

export const SetScheduleScreen: React.FC<SetScheduleScreenProps> = ({
  navigation,
}) => {
  const dispatch = useAppDispatch();
  const locations = useAppSelector((state) => state.practice.locations);
  const activeLocationId = useAppSelector((state) => state.practice.activeLocationId);
  const activeLocation = locations.find((l) => l.id === activeLocationId) || locations[0];

  const [consultType, setConsultType] = useState<ConsultationType>('opd');
  const [schedule, setSchedule] = useState<DaySchedule[]>(INITIAL_SCHEDULE);
  const [slotDuration, setSlotDuration] = useState('30 min');
  const [loading, setLoading] = useState(false);

  const toggleDay = (dayName: string) => {
    setSchedule(prev =>
      prev.map(item => {
        if (item.day === dayName) {
          const nextEnabled = !item.enabled;
          return {
            ...item,
            enabled: nextEnabled,
            slots:
              nextEnabled && item.slots.length === 0
                ? [{ start: '09:00 AM', end: '01:00 PM' }]
                : item.slots,
          };
        }
        return item;
      }),
    );
  };

  const addSlot = (dayName: string) => {
    setSchedule(prev =>
      prev.map(item => {
        if (item.day === dayName) {
          return {
            ...item,
            slots: [...item.slots, { start: '05:00 PM', end: '08:00 PM' }],
          };
        }
        return item;
      }),
    );
  };

  const removeSlot = (dayName: string, index: number) => {
    setSchedule(prev =>
      prev.map(item => {
        if (item.day === dayName) {
          const newSlots = item.slots.filter((_, i) => i !== index);
          return {
            ...item,
            slots: newSlots,
            enabled: newSlots.length > 0 ? item.enabled : false,
          };
        }
        return item;
      }),
    );
  };

  const copyToAll = () => {
    const mondaySlots = schedule[0].slots;
    setSchedule(prev =>
      prev.map(item =>
        item.day === 'Sunday'
          ? item
          : { ...item, enabled: true, slots: [...mondaySlots] },
      ),
    );
  };

  const handleSaveSchedule = async () => {
    setLoading(true);
    try {
      const schedulePayload = {
        locationId: activeLocation?.id || 'loc_001',
        locationName: activeLocation?.name || 'Sharma Heart Care Clinic',
        consultationType: consultType.toUpperCase(),
        slotDurationMinutes: parseInt(slotDuration, 10) || 30,
        days: schedule.map((item) => ({
          day: item.day,
          enabled: item.enabled,
          slots: item.slots.map((s) => ({ startTime: s.start, endTime: s.end })),
        })),
      };

      // Call API for each enabled day
      const enabledDays = schedule.filter((item) => item.enabled && item.slots.length > 0);
      for (const dayItem of enabledDays) {
        for (const slot of dayItem.slots) {
          try {
            await schedulesApi.createSchedule({
              location_id: activeLocation?.id || 'loc_001',
              day_of_week: dayItem.day.toUpperCase() as any,
              start_time: slot.start,
              end_time: slot.end,
              slot_duration_minutes: parseInt(slotDuration, 10) || 30,
              consultation_type: (consultType.toUpperCase() === 'BOTH' ? 'BOTH' : consultType.toUpperCase() === 'ONLINE' ? 'ONLINE' : 'OPD') as any,
              is_active: true,
            });
          } catch {
            // Non-blocking in dev if mock or offline
          }
        }
      }

      // Save to Redux
      dispatch(setReduxSchedule(schedulePayload));

      // Mark onboarding completed
      await storageService.setOnboardingState({
        isCompleted: true,
        currentStep: 5,
        hasLocationConfigured: true,
        hasScheduleConfigured: true,
      });

      navigation.navigate('SetupComplete');
    } catch (e: any) {
      console.warn('[SetSchedule] Save error:', e);
      const msg = e.response?.data?.message || e.message || 'Failed to save schedule settings.';
      Alert.alert('Schedule Save Error', msg);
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
          <PracticeStepIndicator currentStep={3} totalSteps={3} />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Set Your Schedule</Text>
        <Text style={styles.subtitle}>
          Add your consultation timings for this location.
        </Text>

        {/* Location Summary Card */}
        <View style={styles.clinicCard}>
          <View style={styles.clinicThumbnail}>
            <MaterialCommunityIcons
              name="domain"
              size={24}
              color={colors.primary}
            />
          </View>
          <View style={styles.clinicInfo}>
            <Text style={styles.clinicName}>Sharma Heart Care Clinic</Text>
            <Text style={styles.clinicAddress}>
              123, MG Road, Indore, Madhya Pradesh 452001
            </Text>
          </View>
          <Pressable
            style={styles.changeButton}
            onPress={() => navigation.goBack()}
            accessibilityRole="button"
            accessibilityLabel="Change location">
            <Text style={styles.changeButtonText}>Change</Text>
          </Pressable>
        </View>

        {/* Consultation Type Selector */}
        <Text style={styles.sectionTitle}>Consultation Type</Text>
        <View style={styles.typeRow}>
          {/* OPD */}
          <Pressable
            style={[
              styles.consultTypeCard,
              consultType === 'opd' && styles.consultTypeCardSelected,
            ]}
            onPress={() => setConsultType('opd')}>
            <MaterialCommunityIcons
              name="stethoscope"
              size={24}
              color={
                consultType === 'opd' ? colors.primary : colors.textSecondary
              }
              style={styles.consultTypeIcon}
            />
            <Text
              style={[
                styles.consultTypeTitle,
                consultType === 'opd' && styles.consultTypeTitleSelected,
              ]}>
              OPD
            </Text>
            <Text style={styles.consultTypeSubtitle}>In-Clinic</Text>
          </Pressable>

          {/* Online */}
          <Pressable
            style={[
              styles.consultTypeCard,
              consultType === 'online' && styles.consultTypeCardSelected,
            ]}
            onPress={() => setConsultType('online')}>
            <MaterialCommunityIcons
              name="video-outline"
              size={24}
              color={
                consultType === 'online' ? colors.primary : colors.textSecondary
              }
              style={styles.consultTypeIcon}
            />
            <Text
              style={[
                styles.consultTypeTitle,
                consultType === 'online' && styles.consultTypeTitleSelected,
              ]}>
              Online
            </Text>
            <Text style={styles.consultTypeSubtitle}>Video/Audio</Text>
          </Pressable>

          {/* Both */}
          <Pressable
            style={[
              styles.consultTypeCard,
              consultType === 'both' && styles.consultTypeCardSelected,
            ]}
            onPress={() => setConsultType('both')}>
            <MaterialCommunityIcons
              name="calendar-multiselect"
              size={24}
              color={
                consultType === 'both' ? colors.primary : colors.textSecondary
              }
              style={styles.consultTypeIcon}
            />
            <Text
              style={[
                styles.consultTypeTitle,
                consultType === 'both' && styles.consultTypeTitleSelected,
              ]}>
              Both
            </Text>
            <Text style={styles.consultTypeSubtitle}>In-Clinic + Online</Text>
          </Pressable>
        </View>

        {/* Set Weekly Schedule */}
        <View style={styles.scheduleHeaderRow}>
          <Text style={styles.sectionTitle}>Set Weekly Schedule</Text>
          <Pressable
            style={styles.copyButton}
            onPress={copyToAll}
            accessibilityRole="button"
            accessibilityLabel="Copy schedule to all days">
            <MaterialCommunityIcons
              name="content-copy"
              size={14}
              color={colors.primary}
            />
            <Text style={styles.copyButtonText}>Copy to All</Text>
          </Pressable>
        </View>

        {/* Days List */}
        <View style={styles.daysList}>
          {schedule.map(item => (
            <View key={item.day} style={styles.dayItem}>
              {/* Day Header Row */}
              <View style={styles.dayHeader}>
                <Text style={styles.dayName}>{item.day}</Text>
                <Switch
                  value={item.enabled}
                  onValueChange={() => toggleDay(item.day)}
                  trackColor={{
                    false: colors.switchInactive,
                    true: colors.switchActive,
                  }}
                  thumbColor={colors.white}
                />
              </View>

              {/* Slots */}
              {item.enabled ? (
                <View style={styles.slotsContainer}>
                  {item.slots.map((slot, sIdx) => (
                    <View key={`${item.day}-slot-${sIdx}`} style={styles.slotRow}>
                      <View style={styles.timePill}>
                        <Text style={styles.timeText}>{slot.start}</Text>
                        <MaterialCommunityIcons
                          name="chevron-down"
                          size={16}
                          color={colors.textMuted}
                        />
                      </View>

                      <Text style={styles.toText}>to</Text>

                      <View style={styles.timePill}>
                        <Text style={styles.timeText}>{slot.end}</Text>
                        <MaterialCommunityIcons
                          name="chevron-down"
                          size={16}
                          color={colors.textMuted}
                        />
                      </View>

                      {sIdx === 0 && item.slots.length < 2 && (
                        <Pressable
                          style={[styles.actionIconBtn, styles.addIconBtn]}
                          onPress={() => addSlot(item.day)}
                          accessibilityRole="button"
                          accessibilityLabel="Add slot">
                          <MaterialCommunityIcons
                            name="plus"
                            size={18}
                            color={colors.addGreen}
                          />
                        </Pressable>
                      )}

                      {item.slots.length > 1 && (
                        <Pressable
                          style={[styles.actionIconBtn, styles.deleteIconBtn]}
                          onPress={() => removeSlot(item.day, sIdx)}
                          accessibilityRole="button"
                          accessibilityLabel="Delete slot">
                          <MaterialCommunityIcons
                            name="delete-outline"
                            size={16}
                            color={colors.deleteRed}
                          />
                        </Pressable>
                      )}
                    </View>
                  ))}
                </View>
              ) : (
                <View style={styles.notAvailableRow}>
                  <Text style={styles.notAvailableText}>Not Available</Text>
                  <Pressable
                    style={[styles.actionIconBtn, styles.addIconBtn]}
                    onPress={() => toggleDay(item.day)}
                    accessibilityRole="button"
                    accessibilityLabel="Enable day">
                    <MaterialCommunityIcons
                      name="plus"
                      size={18}
                      color={colors.addGreen}
                    />
                  </Pressable>
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Slot Duration Info Card */}
        <View style={styles.slotDurationCard}>
          <View style={styles.slotDurationIconWrapper}>
            <MaterialCommunityIcons
              name="clock-outline"
              size={22}
              color={colors.primary}
            />
          </View>
          <View style={styles.slotDurationTextContainer}>
            <Text style={styles.slotDurationTitle}>
              Slot Duration (for online booking)
            </Text>
            <Text style={styles.slotDurationSubtitle}>
              Set the default duration for each appointment.
            </Text>
          </View>
          <View style={styles.slotDurationDropdown}>
            <Text style={styles.slotDurationDropdownText}>
              {slotDuration}
            </Text>
            <MaterialCommunityIcons
              name="chevron-down"
              size={16}
              color={colors.textMuted}
            />
          </View>
        </View>
      </ScrollView>

      {/* Footer Button */}
      <View style={styles.footer}>
        <Pressable
          style={styles.saveScheduleButton}
          onPress={handleSaveSchedule}
          accessibilityRole="button"
          accessibilityLabel="Save Schedule">
          <Text style={styles.saveScheduleButtonText}>Save Schedule</Text>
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

export default SetScheduleScreen;
