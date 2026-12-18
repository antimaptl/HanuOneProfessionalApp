import apiClient from '../client/apiClient';

export interface NotificationPreferencesPayload {
  push_enabled?: boolean;
  sms_enabled?: boolean;
  email_enabled?: boolean;
  preferences?: {
    consultation_reminders?: boolean;
    visit_reminders?: boolean;
    payment_alerts?: boolean;
    promotional?: boolean;
  };
}

export const notificationsApi = {
  /**
   * Get user notifications
   * GET /api/v1/notifications
   */
  async getNotifications(params?: {
    status?: 'all' | 'read' | 'unread';
    type?: 'consultation' | 'visit' | 'payment' | 'system';
    page?: number;
    limit?: number;
  }) {
    const response = await apiClient.get('/notifications', { params });
    return response.data;
  },

  /**
   * Mark single notification as read
   * PUT /api/v1/notifications/:id/read
   */
  async markAsRead(notificationId: string) {
    const response = await apiClient.put(`/notifications/${notificationId}/read`);
    return response.data;
  },

  /**
   * Update notification channels and preferences
   * POST /api/v1/notifications/preferences
   */
  async updatePreferences(payload: NotificationPreferencesPayload) {
    const response = await apiClient.post('/notifications/preferences', payload);
    return response.data;
  },
};

export default notificationsApi;
