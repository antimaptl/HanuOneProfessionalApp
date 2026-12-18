import { apiClient } from '../client/apiClient';
import { DischargeSummaryItem } from '../mock/mockData';

export interface FinalizeDischargePayload {
  admission_id: string;
  patient_id?: string;
  patient_name?: string;
  final_diagnosis: string;
  hospital_course_summary: string;
  condition_at_discharge: 'RECOVERED' | 'IMPROVED' | 'STABLE';
  vitals_at_discharge?: {
    bp: string;
    pulse: number;
    temp: string;
    spo2: number;
    rr: number;
  };
  discharge_medications: {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions: string;
  }[];
  dietary_advice?: string;
  activity_restrictions?: string;
  urgent_warning_signs?: string[];
  follow_up_date?: string;
}

export const dischargeApi = {
  getDischargeSummaries: async (params?: { admission_id?: string }): Promise<{ discharge_summaries: DischargeSummaryItem[]; total: number }> => {
    const response = await apiClient.get('/physician/discharge', { params });
    return response.data.data;
  },

  getDischargeSummaryById: async (id: string): Promise<DischargeSummaryItem> => {
    const response = await apiClient.get(`/physician/discharge/${id}`);
    return response.data.data.discharge_summary;
  },

  finalizeDischarge: async (payload: FinalizeDischargePayload): Promise<DischargeSummaryItem> => {
    const response = await apiClient.post('/physician/discharge', payload);
    return response.data.data.discharge_summary;
  },
};

export default dischargeApi;
