import { apiClient } from '../client/apiClient';
import { InpatientAdmissionItem } from '../mock/mockData';

export interface CreateAdmissionPayload {
  patient_id: string;
  patient_name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  facility_id: string;
  facility_name: string;
  ward: string;
  bed_number: string;
  admitting_diagnosis: string;
  estimated_stay_days: number;
  severity: 'CRITICAL' | 'MODERATE' | 'STABLE';
  notes?: string;
  daily_orders?: string[];
  vitals_summary?: {
    bp: string;
    hr: number;
    spo2: number;
    temp: string;
    rr: number;
  };
}

export interface AdmissionsFilterParams {
  status?: 'ACTIVE' | 'DISCHARGED' | 'TRANSFERRED';
  ward?: string;
  search?: string;
}

export const admissionsApi = {
  getAdmissions: async (params?: AdmissionsFilterParams): Promise<{ admissions: InpatientAdmissionItem[]; total: number }> => {
    const response = await apiClient.get('/physician/admissions', { params });
    return response.data.data;
  },

  getAdmissionById: async (id: string): Promise<InpatientAdmissionItem> => {
    const response = await apiClient.get(`/physician/admissions/${id}`);
    return response.data.data.admission;
  },

  createAdmission: async (payload: CreateAdmissionPayload): Promise<InpatientAdmissionItem> => {
    const response = await apiClient.post('/physician/admissions', payload);
    return response.data.data.admission;
  },

  updateAdmission: async (id: string, payload: Partial<InpatientAdmissionItem>): Promise<InpatientAdmissionItem> => {
    const response = await apiClient.put(`/physician/admissions/${id}`, payload);
    return response.data.data.admission;
  },
};

export default admissionsApi;
