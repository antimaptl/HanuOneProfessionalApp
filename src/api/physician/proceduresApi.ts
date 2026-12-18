import { apiClient } from '../client/apiClient';
import { ClinicalProcedureItem } from '../mock/mockData';

export interface CreateProcedurePayload {
  patient_id: string;
  patient_name?: string;
  procedure_name: string;
  category: 'DIAGNOSTIC' | 'THERAPEUTIC' | 'MINOR_OT' | 'EMERGENCY';
  date: string;
  time: string;
  facility_name?: string;
  anesthesia_type: 'LOCAL' | 'TOPICAL' | 'CONSCIOUS_SEDATION' | 'NONE';
  indication: string;
  findings: string;
  complications?: string;
  post_procedure_care: string;
  fee?: number;
}

export interface ProceduresFilterParams {
  patient_id?: string;
  status?: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
}

export const proceduresApi = {
  getProcedures: async (params?: ProceduresFilterParams): Promise<{ procedures: ClinicalProcedureItem[]; total: number }> => {
    const response = await apiClient.get('/physician/procedures', { params });
    return response.data.data;
  },

  getProcedureById: async (id: string): Promise<ClinicalProcedureItem> => {
    const response = await apiClient.get(`/physician/procedures/${id}`);
    return response.data.data.procedure;
  },

  createProcedure: async (payload: CreateProcedurePayload): Promise<ClinicalProcedureItem> => {
    const response = await apiClient.post('/physician/procedures', payload);
    return response.data.data.procedure;
  },
};

export default proceduresApi;
