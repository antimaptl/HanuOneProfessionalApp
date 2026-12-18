import React, { useState } from 'react';
import {
  FlatList,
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
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  markAllAsRead,
  markAsRead,
  NotificationCategory,
  NotificationPreferences,
  setCategoryFilter,
  togglePreference,
} from '../../../store/notification/notificationSlice';
import { NotificationItem } from '../../../api/mock/mockData';
import { apiClient } from '../../../api/client/apiClient';
import { notificationsApi } from '../../../api/notifications/notificationsApi';
import { styles } from './Notifications.styles';

interface NotificationsScreenProps {
  navigation: {
    navigate: (route: string, params?: object) => void;
    goBack: () => void;
  };
}

const CATEGORIES: NotificationCategory[] = [
  'All',
  'Urgent',
  'Access Requests',
  'Lab Results',
  'System',
];

const CATEGORY_COLORS: Record<NotificationCategory, { bg: string; text: string; dot: string }> = {
  All: { bg: '#E2E8F0', text: '#475569', dot: '#94A3B8' },
  Urgent: { bg: '#FEE2E2', text: '#DC2626', dot: '#EF4444' },
  'Access Requests': { bg: '#EDE9FE', text: '#7C3AED', dot: '#8B5CF6' },
  'Lab Results': { bg: '#E0F2FE', text: '#0284C7', dot: '#38BDF8' },
  System: { bg: '#F1F5F9', text: '#64748B', dot: '#94A3B8' },
};

export const NotificationsScreen: React.FC<NotificationsScreenProps> = ({
  navigation,
}) => {
  const dispatch = useAppDispatch();
  const notifications = useAppSelector((state) => state.notification.notifications);
  const unreadCount = useAppSelector((state) => state.notification.unreadCount);
  const activeCategory = useAppSelector((state) => state.notification.categoryFilter);
  const preferences = useAppSelector((state) => state.notification.preferences);

  const [activeMode, setActiveMode] = useState<'feed' | 'preferences'>('feed');

  const filteredNotifications = notifications.filter((item) => {
    if (activeCategory === 'All') return true;
    return item.category === activeCategory;
  });

  const handleMarkAllRead = () => {
    dispatch(markAllAsRead());
    apiClient.post('/notifications/read-all', {}).catch(() => {});
  };

  const handleNotificationPress = (item: NotificationItem) => {
    if (!item.read) {
      dispatch(markAsRead(item.id));
      notificationsApi.markAsRead(item.id).catch(() => {});
    }

    if (item.actionRoute) {
      navigation.navigate(item.actionRoute, item.actionParams);
    }
  };

  const handleTogglePref = (key: keyof NotificationPreferences) => {
    dispatch(togglePreference(key));
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
            accessibilityRole="button"
            accessibilityLabel="Back">
            <MaterialCommunityIcons
              name="arrow-left"
              size={20}
              color="#0F172A"
            />
          </Pressable>

          <View style={styles.headerTitleRow}>
            <Text style={styles.headerTitle}>Notifications</Text>
            {unreadCount > 0 && (
              <View style={styles.unreadPill}>
                <Text style={styles.unreadPillText}>{unreadCount} New</Text>
              </View>
            )}
          </View>
        </View>

        <View style={styles.headerRight}>
          {unreadCount > 0 && activeMode === 'feed' && (
            <Pressable
              style={styles.headerActionBtn}
              onPress={handleMarkAllRead}
              accessibilityRole="button">
              <Text style={styles.headerActionText}>Mark All Read</Text>
            </Pressable>
          )}

          <Pressable
            style={styles.backBtn}
            onPress={() =>
              setActiveMode((prev) => (prev === 'feed' ? 'preferences' : 'feed'))
            }
            accessibilityRole="button"
            accessibilityLabel="Toggle Settings">
            <MaterialCommunityIcons
              name={activeMode === 'feed' ? 'tune-variant' : 'bell-outline'}
              size={20}
              color={colors.primary}
            />
          </Pressable>
        </View>
      </View>

      {/* Segmented Switcher */}
      <View style={styles.modeSwitcher}>
        <Pressable
          style={[styles.modeTab, activeMode === 'feed' && styles.modeTabActive]}
          onPress={() => setActiveMode('feed')}
          accessibilityRole="button">
          <Text
            style={[
              styles.modeTabText,
              activeMode === 'feed' && styles.modeTabTextActive,
            ]}>
            Activity Inbox
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.modeTab,
            activeMode === 'preferences' && styles.modeTabActive,
          ]}
          onPress={() => setActiveMode('preferences')}
          accessibilityRole="button">
          <Text
            style={[
              styles.modeTabText,
              activeMode === 'preferences' && styles.modeTabTextActive,
            ]}>
            Notification Channels
          </Text>
        </Pressable>
      </View>

      {activeMode === 'feed' ? (
        <>
          {/* Category Filters */}
          <View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryScroll}>
              {CATEGORIES.map((cat) => {
                const isActive = cat === activeCategory;
                const count =
                  cat === 'All'
                    ? notifications.length
                    : notifications.filter((n) => n.category === cat).length;
                const colorsDef = CATEGORY_COLORS[cat];

                return (
                  <Pressable
                    key={cat}
                    style={[
                      styles.categoryChip,
                      isActive && styles.categoryChipActive,
                    ]}
                    onPress={() => dispatch(setCategoryFilter(cat))}
                    accessibilityRole="button">
                    {!isActive && cat !== 'All' && (
                      <View
                        style={[
                          styles.categoryDot,
                          { backgroundColor: colorsDef.dot },
                        ]}
                      />
                    )}
                    <Text
                      style={[
                        styles.categoryChipText,
                        isActive && styles.categoryChipTextActive,
                      ]}>
                      {cat} {count > 0 ? `(${count})` : ''}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>

          {/* Notifications List */}
          <FlatList
            data={filteredNotifications}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
              const catColors = CATEGORY_COLORS[item.category] || CATEGORY_COLORS.System;
              return (
                <Pressable
                  style={[
                    styles.notificationCard,
                    !item.read && styles.notificationCardUnread,
                  ]}
                  onPress={() => handleNotificationPress(item)}
                  accessibilityRole="button">
                  {!item.read && <View style={styles.unreadIndicatorBar} />}

                  <View
                    style={[
                      styles.iconBox,
                      { backgroundColor: item.iconBg || catColors.bg },
                    ]}>
                    <MaterialCommunityIcons
                      name={item.icon || 'bell-outline'}
                      size={22}
                      color={item.iconColor || catColors.text}
                    />
                  </View>

                  <View style={styles.notifContent}>
                    <View style={styles.notifHeaderRow}>
                      <View
                        style={[
                          styles.notifCategoryTag,
                          { backgroundColor: catColors.bg },
                        ]}>
                        <Text
                          style={[
                            styles.notifCategoryText,
                            { color: catColors.text },
                          ]}>
                          {item.category}
                        </Text>
                      </View>
                      <Text style={styles.notifTime}>{item.timestamp}</Text>
                    </View>

                    <Text style={styles.notifTitle}>{item.title}</Text>
                    <Text style={styles.notifMessage}>{item.message}</Text>

                    {item.actionRoute && (
                      <View style={styles.actionPill}>
                        <Text style={styles.actionPillText}>
                          {item.category === 'Urgent'
                            ? 'Review Alert'
                            : item.category === 'Access Requests'
                            ? 'Review Request'
                            : item.category === 'Lab Results'
                            ? 'View Report'
                            : 'Open Details'}
                        </Text>
                        <MaterialCommunityIcons
                          name="chevron-right"
                          size={14}
                          color={colors.primary}
                        />
                      </View>
                    )}
                  </View>
                </Pressable>
              );
            }}
            ListEmptyComponent={
              <View style={styles.emptyBox}>
                <View style={styles.emptyIconCircle}>
                  <MaterialCommunityIcons
                    name="bell-sleep-outline"
                    size={32}
                    color="#6366F1"
                  />
                </View>
                <Text style={styles.emptyTitle}>All Caught Up!</Text>
                <Text style={styles.emptySub}>
                  No notifications found under the "{activeCategory}" filter.
                </Text>
              </View>
            }
          />
        </>
      ) : (
        /* Notification Channels / Preferences View matching Storyboard */
        <ScrollView
          contentContainerStyle={styles.preferencesContainer}
          showsVerticalScrollIndicator={false}>
          {/* Clinical Notifications Group */}
          <View style={styles.prefSectionHeader}>
            <Text style={styles.prefSectionTitle}>Clinical & Consultations</Text>
            <Text style={styles.prefSectionSub}>
              Direct patient interactions, bookings, and medical alerts
            </Text>
          </View>

          <View style={styles.prefCard}>
            <View style={styles.prefRow}>
              <View style={styles.prefRowLeft}>
                <View
                  style={[
                    styles.prefIconBox,
                    { backgroundColor: '#CCFBF1' },
                  ]}>
                  <MaterialCommunityIcons
                    name="calendar-check"
                    size={20}
                    color="#0D9488"
                  />
                </View>
                <View>
                  <Text style={styles.prefLabel}>New Appointments</Text>
                  <Text style={styles.prefSubLabel}>
                    OPD, online or follow-up bookings
                  </Text>
                </View>
              </View>
              <Switch
                value={preferences.newAppointments}
                onValueChange={() => handleTogglePref('newAppointments')}
                trackColor={{ false: '#CBD5E1', true: colors.primaryLight }}
                thumbColor={
                  preferences.newAppointments ? colors.primary : '#F8FAFC'
                }
              />
            </View>

            <View style={styles.prefRow}>
              <View style={styles.prefRowLeft}>
                <View
                  style={[
                    styles.prefIconBox,
                    { backgroundColor: '#EEF2FF' },
                  ]}>
                  <MaterialCommunityIcons
                    name="bell-ring-outline"
                    size={20}
                    color="#4F46E5"
                  />
                </View>
                <View>
                  <Text style={styles.prefLabel}>Appointment Reminders</Text>
                  <Text style={styles.prefSubLabel}>
                    15-minute upcoming consultation alerts
                  </Text>
                </View>
              </View>
              <Switch
                value={preferences.appointmentReminders}
                onValueChange={() => handleTogglePref('appointmentReminders')}
                trackColor={{ false: '#CBD5E1', true: colors.primaryLight }}
                thumbColor={
                  preferences.appointmentReminders ? colors.primary : '#F8FAFC'
                }
              />
            </View>

            <View style={styles.prefRow}>
              <View style={styles.prefRowLeft}>
                <View
                  style={[
                    styles.prefIconBox,
                    { backgroundColor: '#E0F2FE' },
                  ]}>
                  <MaterialCommunityIcons
                    name="message-text-outline"
                    size={20}
                    color="#0284C7"
                  />
                </View>
                <View>
                  <Text style={styles.prefLabel}>Patient Messages</Text>
                  <Text style={styles.prefSubLabel}>
                    Direct queries and pre-consult messages
                  </Text>
                </View>
              </View>
              <Switch
                value={preferences.patientMessages}
                onValueChange={() => handleTogglePref('patientMessages')}
                trackColor={{ false: '#CBD5E1', true: colors.primaryLight }}
                thumbColor={
                  preferences.patientMessages ? colors.primary : '#F8FAFC'
                }
              />
            </View>

            <View style={[styles.prefRow, { borderBottomWidth: 0 }]}>
              <View style={styles.prefRowLeft}>
                <View
                  style={[
                    styles.prefIconBox,
                    { backgroundColor: '#FEE2E2' },
                  ]}>
                  <MaterialCommunityIcons
                    name="file-document-alert-outline"
                    size={20}
                    color="#DC2626"
                  />
                </View>
                <View>
                  <Text style={styles.prefLabel}>Clinical Updates</Text>
                  <Text style={styles.prefSubLabel}>
                    Lab reports, critical vitals, clinical documents
                  </Text>
                </View>
              </View>
              <Switch
                value={preferences.clinicalUpdates}
                onValueChange={() => handleTogglePref('clinicalUpdates')}
                trackColor={{ false: '#CBD5E1', true: colors.primaryLight }}
                thumbColor={
                  preferences.clinicalUpdates ? colors.primary : '#F8FAFC'
                }
              />
            </View>
          </View>

          {/* Marketplace & Operational Group */}
          <View style={styles.prefSectionHeader}>
            <Text style={styles.prefSectionTitle}>
              Marketplace & Practice Ops
            </Text>
            <Text style={styles.prefSectionSub}>
              HanuONE service jobs, settlements and announcements
            </Text>
          </View>

          <View style={styles.prefCard}>
            <View style={styles.prefRow}>
              <View style={styles.prefRowLeft}>
                <View
                  style={[
                    styles.prefIconBox,
                    { backgroundColor: '#FEF3C7' },
                  ]}>
                  <MaterialCommunityIcons
                    name="briefcase-plus-outline"
                    size={20}
                    color="#D97706"
                  />
                </View>
                <View>
                  <Text style={styles.prefLabel}>Assignment Offers</Text>
                  <Text style={styles.prefSubLabel}>
                    New matched home visits & teleconsults
                  </Text>
                </View>
              </View>
              <Switch
                value={preferences.assignmentOffers}
                onValueChange={() => handleTogglePref('assignmentOffers')}
                trackColor={{ false: '#CBD5E1', true: colors.primaryLight }}
                thumbColor={
                  preferences.assignmentOffers ? colors.primary : '#F8FAFC'
                }
              />
            </View>

            <View style={styles.prefRow}>
              <View style={styles.prefRowLeft}>
                <View
                  style={[
                    styles.prefIconBox,
                    { backgroundColor: '#F3E8FF' },
                  ]}>
                  <MaterialCommunityIcons
                    name="sync"
                    size={20}
                    color="#9333EA"
                  />
                </View>
                <View>
                  <Text style={styles.prefLabel}>Assignment Updates</Text>
                  <Text style={styles.prefSubLabel}>
                    Status changes, patient check-ins, completions
                  </Text>
                </View>
              </View>
              <Switch
                value={preferences.assignmentUpdates}
                onValueChange={() => handleTogglePref('assignmentUpdates')}
                trackColor={{ false: '#CBD5E1', true: colors.primaryLight }}
                thumbColor={
                  preferences.assignmentUpdates ? colors.primary : '#F8FAFC'
                }
              />
            </View>

            <View style={styles.prefRow}>
              <View style={styles.prefRowLeft}>
                <View
                  style={[
                    styles.prefIconBox,
                    { backgroundColor: '#DCFCE7' },
                  ]}>
                  <MaterialCommunityIcons
                    name="cash-check"
                    size={20}
                    color="#16A34A"
                  />
                </View>
                <View>
                  <Text style={styles.prefLabel}>Billing & Settlements</Text>
                  <Text style={styles.prefSubLabel}>
                    Weekly ledger settlement & invoice receipts
                  </Text>
                </View>
              </View>
              <Switch
                value={preferences.billingSettlements}
                onValueChange={() => handleTogglePref('billingSettlements')}
                trackColor={{ false: '#CBD5E1', true: colors.primaryLight }}
                thumbColor={
                  preferences.billingSettlements ? colors.primary : '#F8FAFC'
                }
              />
            </View>

            <View style={[styles.prefRow, { borderBottomWidth: 0 }]}>
              <View style={styles.prefRowLeft}>
                <View
                  style={[
                    styles.prefIconBox,
                    { backgroundColor: '#F1F5F9' },
                  ]}>
                  <MaterialCommunityIcons
                    name="bullhorn-outline"
                    size={20}
                    color="#475569"
                  />
                </View>
                <View>
                  <Text style={styles.prefLabel}>System Announcements</Text>
                  <Text style={styles.prefSubLabel}>
                    Policy updates, feature releases, maintenance
                  </Text>
                </View>
              </View>
              <Switch
                value={preferences.systemAnnouncements}
                onValueChange={() => handleTogglePref('systemAnnouncements')}
                trackColor={{ false: '#CBD5E1', true: colors.primaryLight }}
                thumbColor={
                  preferences.systemAnnouncements ? colors.primary : '#F8FAFC'
                }
              />
            </View>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default NotificationsScreen;
