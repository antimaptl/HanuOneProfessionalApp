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
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { MOCK_TIMELINE_EVENTS, TimelineEvent } from '../../../api/mock/mockData';
import { setTimelineEvents } from '../../../store/patient/patientSlice';
import { patientsApi } from '../../../api/physician/patientsApi';
import { styles } from './PatientTimeline.styles';

interface PatientTimelineScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
  route?: {
    params?: {
      patientId?: string;
      patientName?: string;
    };
  };
}

type FilterType =
  | 'All'
  | 'Consultation'
  | 'Investigation'
  | 'Prescription'
  | 'Admission'
  | 'Procedure';

export const PatientTimelineScreen: React.FC<PatientTimelineScreenProps> = ({
  navigation,
  route,
}) => {
  const patientId = route?.params?.patientId || 'PAT-001245';
  const patientName = route?.params?.patientName || 'Priya Sharma';

  const [activeFilter, setActiveFilter] = useState<FilterType>('All');
  const dispatch = useAppDispatch();

  const storedTimeline = useAppSelector(
    (state) => state.patient.timelineEvents[patientId]
  );

  React.useEffect(() => {
    let isMounted = true;
    const fetchTimeline = async () => {
      try {
        const response = await patientsApi.getPatientTimeline(patientId);
        const serverEvents = response.data?.events || response.data?.items;
        if (serverEvents && Array.isArray(serverEvents) && isMounted) {
          const mapped: TimelineEvent[] = serverEvents.map((ev: any) => ({
            id: ev.event_id || ev.id,
            patientId,
            date: ev.event_datetime ? new Date(ev.event_datetime).toLocaleDateString() : 'Recent',
            type: (ev.event_type === 'OPD_VISIT'
              ? 'Consultation'
              : ev.event_type === 'INVESTIGATION'
              ? 'Investigation'
              : 'Consultation') as TimelineEvent['type'],
            title: ev.title || 'Clinical Event',
            tag: ev.event_type || 'Visit',
            doctor: ev.source_reference?.doctor_name || 'Dr. Amit Sharma',
            location: ev.source_reference?.location || 'Sharma Heart Care Clinic',
            details: ev.summary || '',
            badgeColor: '#00594C',
            icon: 'clipboard-pulse-outline',
          }));
          dispatch(setTimelineEvents({ patientId, events: mapped }));
        }
      } catch (err) {
        // Fallback to local
      }
    };
    fetchTimeline();
    return () => {
      isMounted = false;
    };
  }, [dispatch, patientId]);

  const events =
    storedTimeline ||
    MOCK_TIMELINE_EVENTS[patientId] ||
    MOCK_TIMELINE_EVENTS['PAT-001245'];

  const filteredEvents = events.filter((ev) => {
    if (activeFilter === 'All') return true;
    return ev.type === activeFilter;
  });

  const getEventIcon = (type: TimelineEvent['type']) => {
    switch (type) {
      case 'Consultation':
        return 'clipboard-pulse-outline';
      case 'Investigation':
        return 'microscope';
      case 'Prescription':
        return 'pill';
      case 'Admission':
        return 'bed-outline';
      case 'Procedure':
        return 'needle';
      default:
        return 'circle-outline';
    }
  };

  const getBadgeColors = (type: TimelineEvent['type']) => {
    switch (type) {
      case 'Consultation':
        return { bg: '#E6F4F1', text: '#00594C' };
      case 'Investigation':
        return { bg: '#E0F2FE', text: '#0284C7' };
      case 'Prescription':
        return { bg: '#EDE9FE', text: '#7C3AED' };
      case 'Admission':
        return { bg: '#FEF3C7', text: '#D97706' };
      case 'Procedure':
        return { bg: '#DCFCE7', text: '#15803D' };
      default:
        return { bg: '#F1F5F9', text: '#475569' };
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable
            style={styles.backButton}
            onPress={() => navigation.goBack()}
            hitSlop={8}>
            <MaterialCommunityIcons
              name="chevron-left"
              size={28}
              color="#0F172A"
            />
          </Pressable>
          <View>
            <Text style={styles.headerTitle}>Treatment Timeline</Text>
            <Text style={styles.headerSubtitle}>
              {patientName} • {patientId}
            </Text>
          </View>
        </View>

        <Pressable
          hitSlop={8}
          onPress={() =>
            navigation.navigate('PatientClinicalSummary', {
              patientId,
              patientName,
            })
          }>
          <MaterialCommunityIcons
            name="file-document-outline"
            size={24}
            color="#00594C"
          />
        </Pressable>
      </View>

      {/* Filter Horizontal Bar */}
      <View style={{ height: 50 }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}>
          {(
            [
              'All',
              'Consultation',
              'Investigation',
              'Prescription',
              'Admission',
              'Procedure',
            ] as FilterType[]
          ).map((filter) => (
            <Pressable
              key={filter}
              style={[
                styles.filterChip,
                activeFilter === filter && styles.filterChipActive,
              ]}
              onPress={() => setActiveFilter(filter)}>
              <Text
                style={[
                  styles.filterChipText,
                  activeFilter === filter && styles.filterChipTextActive,
                ]}>
                {filter === 'All' ? 'All Events' : filter}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* Vertical Connected Timeline */}
      <ScrollView
        contentContainerStyle={styles.timelineScroll}
        showsVerticalScrollIndicator={false}>
        {filteredEvents.map((event, index) => {
          const isLast = index === filteredEvents.length - 1;
          const colorsScheme = getBadgeColors(event.type);

          return (
            <View key={event.id} style={styles.timelineRow}>
              {/* Left Column: Node & Connecting Line */}
              <View style={styles.nodeCol}>
                <View
                  style={[
                    styles.nodeCircle,
                    { backgroundColor: colorsScheme.bg },
                  ]}>
                  <MaterialCommunityIcons
                    name={getEventIcon(event.type)}
                    size={20}
                    color={colorsScheme.text}
                  />
                </View>
                {!isLast && <View style={styles.verticalLine} />}
              </View>

              {/* Right Column: Card with Details */}
              <View style={styles.contentCol}>
                <View style={styles.eventCard}>
                  <View style={styles.eventHeaderRow}>
                    <Text style={styles.eventTitle}>{event.title}</Text>
                    <View
                      style={[
                        styles.tagPill,
                        { backgroundColor: colorsScheme.bg },
                      ]}>
                      <Text
                        style={[
                          styles.tagPillText,
                          { color: colorsScheme.text },
                        ]}>
                        {event.tag}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.eventDate}>{event.date}</Text>

                  <View style={styles.eventMetaRow}>
                    <MaterialCommunityIcons
                      name="doctor"
                      size={14}
                      color="#64748B"
                    />
                    <Text style={styles.eventDoctor}>{event.doctor}</Text>
                    <Text style={styles.eventLocation}>• {event.location}</Text>
                  </View>

                  <Text style={styles.eventDetails}>{event.details}</Text>
                </View>
              </View>
            </View>
          );
        })}

        {filteredEvents.length === 0 && (
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons
              name="timeline-outline"
              size={48}
              color="#CBD5E1"
            />
            <Text style={styles.emptyTitle}>No events in this category</Text>
            <Text style={styles.emptySubtitle}>
              No clinical records match the '{activeFilter}' filter for this patient.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default PatientTimelineScreen;
