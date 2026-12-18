import { apiClient } from '../client/apiClient';
import { SurgeryRecordItem } from '../mock/mockData';

export interface CreateSurgeryPayload {
  admission_id?: string;
  patient_id: string;
  patient_name?: string;
  surgery_name: string;
  ot_room: string;
  facility_name?: string;
  surgery_date: string;
  start_time: string;
  end_time: string;
  assistant_surgeon?: string;
  anesthesiologist: string;
  anesthesia_type: 'GENERAL' | 'SPINAL' | 'EPIDURAL' | 'REGIONAL_BLOCK' | 'LOCAL';
  pre_op_diagnosis: string;
  post_op_diagnosis: string;
  operative_findings: string;
  implants_used?: string[];
  blood_loss_ml?: number;
  post_op_destination: 'ICU' | 'HDU' | 'RECOVERY_ROOM' | 'WARD';
}

export interface SurgeriesFilterParams {
  patient_id?: string;
  status?: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED';
}

export const surgeriesApi = {
  getSurgeries: async (params?: SurgeriesFilterParams): Promise<{ surgeries: SurgeryRecordItem[]; total: number }> => {
    const response = await apiClient.get('/physician/surgeries', { params });
    return response.data.data;
  },

  getSurgeryById: async (id: string): Promise<SurgeryRecordItem> => {
    const response = await apiClient.get(`/physician/surgeries/${id}`);
    return response.data.data.surgery;
  },

  createSurgery: async (payload: CreateSurgeryPayload): Promise<SurgeryRecordItem> => {
    const response = await apiClient.post('/physician/surgeries', payload);
    return response.data.data.surgery;
  },
};

export default surgeriesApi;
