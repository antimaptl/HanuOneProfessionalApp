import { apiClient } from '../client/apiClient';

export type EpisodeType = 'OPD_VISIT' | 'TELECONSULTATION' | 'ADMISSION' | 'EMERGENCY';
export type EpisodeStatus = 'IN_PROGRESS' | 'DRAFT' | 'FINALIZED' | 'CANCELLED';

export interface CreateEpisodePayload {
  patient_id: string;
  episode_type: EpisodeType;
  location_id?: string;
  appointment_id?: string;
  chief_complaint_category?: string;
  encounter_date?: string;
  notes?: string;
}

export interface EpisodeDetail {
  episode_id: string;
  encounter_number: string;
  status: EpisodeStatus;
  episode_type: EpisodeType;
  patient: {
    id: string;
    name: string;
    age?: number;
    gender?: string;
    blood_group?: string;
    phone?: string;
  };
  location?: {
    id: string;
    name: string;
  };
  visit_metadata?: {
    type: string;
    fee: number;
    payment_status: 'PAID' | 'PENDING' | 'WAIVED';
  };
  chief_complaint_category?: string;
  draft_data?: {
    complaints?: Array<{ symptom: string; duration: string; severity?: 'MILD' | 'MODERATE' | 'SEVERE' }>;
    vitals?: {
      systolic_bp?: number;
      diastolic_bp?: number;
      heart_rate?: number;
      temperature_f?: number;
      spo2?: number;
      respiratory_rate?: number;
      weight_kg?: number;
      height_cm?: number;
    };
    systemic_examination?: {
      cardiovascular?: string;
      respiratory?: string;
      abdomen?: string;
      cns?: string;
    };
    diagnoses?: Array<{ icd10_code: string; name: string; type: string }>;
    clinical_notes?: string;
    treatment_plan?: string;
    lifestyle_advice?: string;
    follow_up_days?: number;
  };
  started_at: string;
  last_saved_at?: string;
  finalized_at?: string;
}

export interface EpisodeVitalsPayload {
  complaints: Array<{ symptom: string; duration: string; severity?: 'MILD' | 'MODERATE' | 'SEVERE' }>;
  vitals: {
    systolic_bp?: number;
    diastolic_bp?: number;
    heart_rate?: number;
    temperature_f?: number;
    spo2?: number;
    respiratory_rate?: number;
    weight_kg?: number;
    height_cm?: number;
  };
  systemic_examination?: {
    cardiovascular?: string;
    respiratory?: string;
    abdomen?: string;
    cns?: string;
  };
}

export interface EpisodeDiagnosisPayload {
  primary_diagnosis: {
    icd10_code: string;
    name: string;
    type: 'PROVISIONAL' | 'FINAL';
  };
  secondary_diagnoses?: Array<{
    icd10_code: string;
    name: string;
    type: 'DIFFERENTIAL' | 'SECONDARY';
  }>;
  clinical_notes?: string;
  treatment_plan?: string;
  lifestyle_advice?: string;
  follow_up_days?: number;
}

export interface ICD10Item {
  code: string;
  description: string;
  category?: string;
}

export const episodesApi = {
  /**
   * Start a new clinical episode / OPD visit encounter
   * POST /api/v1/physician/episodes
   */
  createEpisode: async (payload: CreateEpisodePayload): Promise<EpisodeDetail> => {
    const res = await apiClient.post('/physician/episodes', payload);
    return res.data?.data;
  },

  /**
   * Fetch clinical care episode details and current draft
   * GET /api/v1/physician/episodes/{episode_id}
   */
  getEpisodeDetails: async (episodeId: string): Promise<EpisodeDetail> => {
    const res = await apiClient.get(`/physician/episodes/${episodeId}`);
    return res.data?.data;
  },

  /**
   * Update/autosave OPD draft metadata
   * PUT /api/v1/physician/episodes/{episode_id}/opd-draft
   */
  updateOpdDraft: async (
    episodeId: string,
    payload: { notes?: string; duration_minutes?: number; status?: EpisodeStatus }
  ): Promise<{ episode_id: string; last_saved_at: string }> => {
    const res = await apiClient.put(`/physician/episodes/${episodeId}/opd-draft`, payload);
    return res.data?.data;
  },

  /**
   * Save complaints, vitals and systemic examination
   * POST /api/v1/physician/episodes/{episode_id}/vitals
   */
  saveEpisodeVitals: async (
    episodeId: string,
    payload: EpisodeVitalsPayload
  ): Promise<{ episode_id: string; vitals_recorded: boolean; bmi?: number; saved_at: string }> => {
    const res = await apiClient.post(`/physician/episodes/${episodeId}/vitals`, payload);
    return res.data?.data;
  },

  /**
   * Save ICD-10 diagnosis, clinical notes, treatment plan and follow-up advice
   * POST /api/v1/physician/episodes/{episode_id}/diagnoses
   */
  saveEpisodeDiagnoses: async (
    episodeId: string,
    payload: EpisodeDiagnosisPayload
  ): Promise<{ episode_id: string; diagnoses_count: number; ready_for_prescription: boolean; updated_at: string }> => {
    const res = await apiClient.post(`/physician/episodes/${episodeId}/diagnoses`, payload);
    return res.data?.data;
  },

  /**
   * Search ICD-10 diagnostic codes
   * GET /api/v1/physician/diagnoses/search?query=...
   */
  searchDiagnoses: async (query: string): Promise<ICD10Item[]> => {
    const res = await apiClient.get('/physician/diagnoses/search', { params: { query } });
    return res.data?.data?.results || [];
  },
};

export default episodesApi;
