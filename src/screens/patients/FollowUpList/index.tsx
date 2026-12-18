import React, { useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  Linking,
  Pressable,
  StatusBar,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  completeFollowUp,
  rescheduleFollowUp,
  setFollowUps,
} from '../../../store/patient/patientSlice';
import { FollowUpItem } from '../../../api/mock/mockData';
import { patientsApi } from '../../../api/physician/patientsApi';
import { styles } from './FollowUpList.styles';

const DEFAULT_AVATAR = require('../../../assets/images/doctors/doctor_welcome.png');

interface FollowUpListScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
}

type TabType = 'Due' | 'Upcoming' | 'Overdue';

export const FollowUpListScreen: React.FC<FollowUpListScreenProps> = ({
  navigation,
}) => {
  const dispatch = useAppDispatch();
  const followUps = useAppSelector((state) => state.patient.followUps || []);
  const [activeTab, setActiveTab] = useState<TabType>('Due');
  const [searchQuery, setSearchQuery] = useState('');

  React.useEffect(() => {
    let isMounted = true;
    const fetchFollowUps = async () => {
      try {
        const response = await patientsApi.getPatients({ status: 'FOLLOW_UP_DUE' });
        const items = response.data?.items || response.data?.patients;
        if (items && Array.isArray(items) && items.length > 0 && isMounted) {
          const mapped: FollowUpItem[] = items.map((p: any, idx: number) => ({
            id: p.patient_id || p.id || `fu-${idx}`,
            patientId: p.patient_id || p.id || `PAT-00${idx}`,
            patientName: p.display_name || p.full_name || 'Patient',
            age: p.age || 35,
            gender: p.gender || 'Female',
            reason: p.reason || 'Routine follow-up & vitals review',
            dueDate: p.last_visit_at ? new Date(p.last_visit_at).toLocaleDateString() : 'Today',
            dueRelative: 'Due today',
            category: 'Due',
            mobile: p.mobile || '+91 98765 43210',
          }));
          dispatch(setFollowUps(mapped));
        }
      } catch (err) {
        // Fallback to local store
      }
    };
    fetchFollowUps();
    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  const dueCount = followUps.filter((f) => f.category === 'Due').length;
  const upcomingCount = followUps.filter((f) => f.category === 'Upcoming').length;
  const overdueCount = followUps.filter((f) => f.category === 'Overdue').length;

  const filteredItems = followUps.filter((item) => {
    const matchesTab = item.category === activeTab;
    const matchesSearch =
      item.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.patientId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.reason.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleCallPatient = (item: FollowUpItem) => {
    Alert.alert(
      `Call ${item.patientName}`,
      `Dial ${item.mobile} directly?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Call Now',
          onPress: () => {
            Linking.openURL(`tel:${item.mobile}`).catch(() => {
              Alert.alert('Phone Call', `Dialing ${item.mobile}...`);
            });
          },
        },
      ]
    );
  };

  const handleCardPress = (item: FollowUpItem) => {
    Alert.alert(
      item.patientName,
      `Reason: ${item.reason}\nDue: ${item.dueDate} (${item.dueRelative})`,
      [
        {
          text: 'View Patient Record',
          onPress: () =>
            navigation.navigate('PatientProfile', {
              patientId: item.patientId,
              patientName: item.patientName,
            }),
        },
        {
          text: 'Reschedule (+7 Days)',
          onPress: () => {
            dispatch(
              rescheduleFollowUp({
                id: item.id,
                newDate: '27 Oct 2026',
                relative: '7 days',
              })
            );
            Alert.alert('Rescheduled', `Follow-up moved to 27 Oct 2026.`);
          },
        },
        {
          text: 'Mark as Completed',
          onPress: () => {
            dispatch(completeFollowUp(item.id));
            Alert.alert('Completed', `Follow-up for ${item.patientName} marked complete.`);
          },
        },
        { text: 'Dismiss', style: 'cancel' },
      ]
    );
  };

  const renderFollowUpCard = ({ item }: { item: FollowUpItem }) => {
    const isOverdue = item.category === 'Overdue';

    return (
      <Pressable
        style={styles.card}
        onPress={() => handleCardPress(item)}
        accessibilityRole="button">
        <View style={styles.cardLeft}>
          <View style={styles.avatarWrapper}>
            <Image
              source={
                item.avatarUrl ? { uri: item.avatarUrl } : DEFAULT_AVATAR
              }
              style={styles.avatarImage}
            />
          </View>

          <View style={styles.patientInfo}>
            <Text style={styles.patientName}>{item.patientName}</Text>
            <Text style={styles.demographicsText}>
              {item.age} years • {item.gender}
            </Text>
            <View style={styles.reasonRow}>
              <View style={styles.reasonBadge}>
                <Text style={styles.reasonText}>{item.reason}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.cardRight}>
          <Text style={styles.dueDateText}>{item.dueDate}</Text>
          <Text
            style={[
              styles.dueRelativeText,
              isOverdue && styles.overdueRelativeText,
            ]}>
            ({item.dueRelative})
          </Text>

          <Pressable
            style={styles.callButton}
            hitSlop={6}
            onPress={() => handleCallPatient(item)}
            accessibilityRole="button"
            accessibilityLabel={`Call ${item.patientName}`}>
            <MaterialCommunityIcons name="phone" size={18} color="#00594C" />
          </Pressable>
        </View>
      </Pressable>
    );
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
            <Text style={styles.headerTitle}>Follow-up & Reminders</Text>
            <Text style={styles.headerSubtitle}>
              {dueCount} due • {overdueCount} overdue
            </Text>
          </View>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchBarContainer}>
        <View style={styles.searchInputWrapper}>
          <MaterialCommunityIcons name="magnify" size={20} color="#94A3B8" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by patient name, ID or condition..."
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={() => setSearchQuery('')} hitSlop={6}>
              <MaterialCommunityIcons
                name="close-circle"
                size={18}
                color="#94A3B8"
              />
            </Pressable>
          )}
        </View>
      </View>

      {/* Segmented Tabs */}
      <View style={styles.tabsContainer}>
        <Pressable
          style={[styles.tabChip, activeTab === 'Due' && styles.tabChipActive]}
          onPress={() => setActiveTab('Due')}>
          <Text
            style={[
              styles.tabChipText,
              activeTab === 'Due' && styles.tabChipTextActive,
            ]}>
            Due ({dueCount})
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.tabChip,
            activeTab === 'Upcoming' && styles.tabChipActive,
          ]}
          onPress={() => setActiveTab('Upcoming')}>
          <Text
            style={[
              styles.tabChipText,
              activeTab === 'Upcoming' && styles.tabChipTextActive,
            ]}>
            Upcoming ({upcomingCount})
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.tabChip,
            activeTab === 'Overdue' && styles.tabChipActive,
          ]}
          onPress={() => setActiveTab('Overdue')}>
          <Text
            style={[
              styles.tabChipText,
              activeTab === 'Overdue' && styles.tabChipTextActive,
            ]}>
            Overdue ({overdueCount})
          </Text>
        </Pressable>
      </View>

      {/* List */}
      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        renderItem={renderFollowUpCard}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons
              name="calendar-check-outline"
              size={48}
              color="#CBD5E1"
            />
            <Text style={styles.emptyTitle}>No patients in this list</Text>
            <Text style={styles.emptySubtitle}>
              All follow-up obligations in '{activeTab}' category are clear.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default FollowUpListScreen;
