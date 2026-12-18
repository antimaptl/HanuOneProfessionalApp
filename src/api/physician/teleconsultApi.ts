import apiClient from '../client/apiClient';

export interface TeleconsultQueueItem {
  session_id: string;
  patient_id: string;
  patient_name: string;
  patient_age: number;
  patient_gender: string;
  chief_complaint: string;
  scheduled_time: string;
  waiting_minutes: number;
  status: 'WAITING' | 'IN_CALL' | 'COMPLETED' | 'MISSED';
  payment_status: 'PAID' | 'PENDING';
  consultation_fee: number;
  room_id: string;
}

export const teleconsultApi = {
  getQueue: async (): Promise<TeleconsultQueueItem[]> => {
    const response = await apiClient.get<{ status: string; data: { queue: TeleconsultQueueItem[] } }>(
      '/physician/teleconsult/queue'
    );
    return response.data.data.queue || [];
  },

  startCall: async (sessionId: string): Promise<{ session_id: string; room_token: string; started_at: string }> => {
    const response = await apiClient.post<{ status: string; data: any }>(
      `/physician/teleconsult/sessions/${sessionId}/start`
    );
    return response.data.data;
  },

  endCall: async (sessionId: string, notes?: string): Promise<{ session_id: string; duration_seconds: number; ended_at: string }> => {
    const response = await apiClient.post<{ status: string; data: any }>(
      `/physician/teleconsult/sessions/${sessionId}/end`,
      { notes }
    );
    return response.data.data;
  },
};

export default teleconsultApi;
