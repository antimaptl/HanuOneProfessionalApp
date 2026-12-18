import apiClient from '../client/apiClient';
import { MedicationMasterItem, PrescribedItem } from '../mock/mockData';

export interface SearchMedicationResponse {
  results: MedicationMasterItem[];
}

export interface SavePrescriptionPayload {
  medications: Array<{
    medication_id?: string;
    name: string;
    dosage_form: string;
    frequency: 'OD' | 'BD' | 'TID' | 'QID' | 'SOS';
    timing: 'BEFORE_FOOD' | 'AFTER_FOOD' | 'WITH_FOOD' | 'EMPTY_STOMACH' | 'BEDTIME';
    duration_days: number;
    quantity?: number;
    instructions?: string;
  }>;
  general_advice?: string;
  follow_up_date?: string;
}

export interface PrescriptionRecord {
  prescription_id: string;
  episode_id: string;
  encounter_number: string;
  patient: {
    id: string;
    name: string;
    age: number;
    gender: string;
  };
  doctor: {
    id: string;
    name: string;
    qualification: string;
    registration_no: string;
    clinic: string;
  };
  medications: PrescribedItem[];
  general_advice: string;
  follow_up_date?: string;
  status: 'DRAFT' | 'FINALIZED' | 'CANCELLED';
  finalized_at?: string;
  signature_hash?: string;
  pdf_url?: string;
}

export interface FinalizeEpisodePayload {
  digital_signature_confirmed: boolean;
  notes?: string;
}

export const prescriptionsApi = {
  searchMedications: async (query: string): Promise<MedicationMasterItem[]> => {
    const response = await apiClient.get<{ status: string; data: SearchMedicationResponse }>(
      '/physician/medications/search',
      { params: { query } }
    );
    return response.data.data.results || [];
  },

  savePrescription: async (episodeId: string, payload: SavePrescriptionPayload): Promise<PrescriptionRecord> => {
    const response = await apiClient.post<{ status: string; data: PrescriptionRecord }>(
      `/physician/episodes/${episodeId}/prescriptions`,
      payload
    );
    return response.data.data;
  },

  getPrescriptionByEpisode: async (episodeId: string): Promise<PrescriptionRecord> => {
    const response = await apiClient.get<{ status: string; data: PrescriptionRecord }>(
      `/physician/episodes/${episodeId}/prescriptions`
    );
    return response.data.data;
  },

  finalizeEpisode: async (episodeId: string, payload: FinalizeEpisodePayload): Promise<any> => {
    const response = await apiClient.post<{ status: string; data: any }>(
      `/physician/episodes/${episodeId}/finalize`,
      payload
    );
    return response.data.data;
  },

  cancelEpisode: async (episodeId: string, reason: string): Promise<any> => {
    const response = await apiClient.post<{ status: string; data: any }>(
      `/physician/episodes/${episodeId}/cancel`,
      { reason }
    );
    return response.data.data;
  },
};

export default prescriptionsApi;
