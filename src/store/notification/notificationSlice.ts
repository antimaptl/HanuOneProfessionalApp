import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { MOCK_NOTIFICATIONS, NotificationItem } from '../../api/mock/mockData';

export type NotificationCategory =
  | 'All'
  | 'Urgent'
  | 'Access Requests'
  | 'Lab Results'
  | 'System';

export interface NotificationPreferences {
  newAppointments: boolean;
  appointmentReminders: boolean;
  patientMessages: boolean;
  clinicalUpdates: boolean;
  assignmentOffers: boolean;
  assignmentUpdates: boolean;
  billingSettlements: boolean;
  systemAnnouncements: boolean;
}

export interface NotificationState {
  notifications: NotificationItem[];
  unreadCount: number;
  categoryFilter: NotificationCategory;
  preferences: NotificationPreferences;
  loading: boolean;
  error: string | null;
}

const initialPreferences: NotificationPreferences = {
  newAppointments: true,
  appointmentReminders: true,
  patientMessages: true,
  clinicalUpdates: true,
  assignmentOffers: true,
  assignmentUpdates: true,
  billingSettlements: false,
  systemAnnouncements: true,
};

const initialState: NotificationState = {
  notifications: MOCK_NOTIFICATIONS,
  unreadCount: MOCK_NOTIFICATIONS.filter((n) => !n.read).length,
  categoryFilter: 'All',
  preferences: initialPreferences,
  loading: false,
  error: null,
};

export const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    setNotifications: (state, action: PayloadAction<NotificationItem[]>) => {
      state.notifications = action.payload;
      state.unreadCount = action.payload.filter((n) => !n.read).length;
    },
    markAsRead: (state, action: PayloadAction<string>) => {
      const item = state.notifications.find((n) => n.id === action.payload);
      if (item && !item.read) {
        item.read = true;
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
    },
    markAllAsRead: (state) => {
      state.notifications.forEach((n) => {
        n.read = true;
      });
      state.unreadCount = 0;
    },
    setCategoryFilter: (state, action: PayloadAction<NotificationCategory>) => {
      state.categoryFilter = action.payload;
    },
    togglePreference: (
      state,
      action: PayloadAction<keyof NotificationPreferences>
    ) => {
      state.preferences[action.payload] = !state.preferences[action.payload];
    },
    setPreference: (
      state,
      action: PayloadAction<{ key: keyof NotificationPreferences; value: boolean }>
    ) => {
      state.preferences[action.payload.key] = action.payload.value;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setNotifications,
  markAsRead,
  markAllAsRead,
  setCategoryFilter,
  togglePreference,
  setPreference,
  setLoading,
  setError,
} = notificationSlice.actions;

export default notificationSlice.reducer;
