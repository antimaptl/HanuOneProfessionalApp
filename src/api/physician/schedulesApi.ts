import apiClient from '../client/apiClient';

export interface CreateSchedulePayload {
  location_id: string;
  day_of_week: 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY';
  start_time: string; // "09:00:00"
  end_time: string; // "13:00:00"
  slot_duration_minutes: number;
  consultation_type: 'OPD' | 'ONLINE' | 'BOTH';
  is_active?: boolean;
}

export const schedulesApi = {
  /**
   * Get physician schedules
   * GET /api/v1/physician/schedules
   */
  async getSchedules(params?: { location_id?: string }) {
    const response = await apiClient.get('/physician/schedules', { params });
    return response.data;
  },

  /**
   * Create schedule slot
   * POST /api/v1/physician/schedules
   */
  async createSchedule(payload: CreateSchedulePayload) {
    const response = await apiClient.post('/physician/schedules', payload);
    return response.data;
  },

  /**
   * Delete schedule slot
   * DELETE /api/v1/physician/schedules/:scheduleId
   */
  async deleteSchedule(scheduleId: string) {
    const response = await apiClient.delete(`/physician/schedules/${scheduleId}`);
    return response.data;
  },
};

export default schedulesApi;
