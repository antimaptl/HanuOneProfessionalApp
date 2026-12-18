import { apiClient } from '../client/apiClient';
import { InpatientRoundItem } from '../mock/mockData';

export interface CreateRoundPayload {
  admission_id: string;
  patient_id: string;
  patient_name: string;
  ward: string;
  bed_number: string;
  observation: string;
  vitals: {
    bp: string;
    pulse: number;
    temp: string;
    spo2: number;
    rr: number;
  };
  medication_adjustments?: string;
  nursing_instructions?: string;
  plan_for_day?: string;
  discharge_readiness?: 'READY' | 'NOT_READY' | 'UNDER_EVALUATION';
}

export interface RoundsFilterParams {
  admission_id?: string;
  status?: 'COMPLETED' | 'PENDING' | 'FLAGGED';
}

export const roundsApi = {
  getRounds: async (params?: RoundsFilterParams): Promise<{ rounds: InpatientRoundItem[]; total: number }> => {
    const response = await apiClient.get('/physician/rounds', { params });
    return response.data.data;
  },

  getRoundById: async (id: string): Promise<InpatientRoundItem> => {
    const response = await apiClient.get(`/physician/rounds/${id}`);
    return response.data.data.round;
  },

  createRound: async (payload: CreateRoundPayload): Promise<InpatientRoundItem> => {
    const response = await apiClient.post('/physician/rounds', payload);
    return response.data.data.round;
  },
};

export default roundsApi;
