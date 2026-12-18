import apiClient from '../client/apiClient';

export interface PatientListItem {
  patient_id: string;
  display_name: string;
  age: number;
  gender: string;
  relationship_type: string;
  last_visit_at?: string;
  status?: string;
}

export interface PatientSearchCandidate {
  patient_id: string;
  masked_mobile: string;
  display_name: string;
  dob_year: number;
  existing_relationship: boolean;
}

export interface PatientInvitePayload {
  first_name: string;
  last_name: string;
  mobile: string;
  country_code?: string;
  date_of_birth?: string;
  gender?: 'MALE' | 'FEMALE' | 'OTHER';
  consent_captured?: boolean;
}

export interface LinkOrInvitePayload {
  existing_patient_id?: string;
  invite?: PatientInvitePayload;
}

export interface PatientInvitationItem {
  invitation_id: string;
  patient_name: string;
  mobile: string;
  claim_code: string;
  status: 'PENDING' | 'CLAIMED' | 'EXPIRED';
  sent_at: string;
  expires_at: string;
}

export interface PatientOverviewResponse {
  patient_id: string;
  full_name: string;
  gender: string;
  date_of_birth?: string;
  age: number;
  blood_group?: string;
  mobile: string;
  email?: string;
  primary_doctor?: string;
  first_visit_at?: string;
  last_visit_at?: string;
  allergies?: string[];
  active_care?: {
    status: string;
    last_visit?: string;
    next_follow_up?: string;
    ongoing_issues?: string;
  };
  consent?: {
    status: string;
    scope: string;
    valid_until?: string;
  };
}

export interface ClinicalSummaryResponse {
  patient_id: string;
  allergies: Array<{ name: string; severity: string; reaction: string }>;
  chronic_conditions: Array<{ name: string; icd10?: string; diagnosed_date: string; status: string }>;
  current_medications: Array<{
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
    prescribed_by: string;
    start_date: string;
  }>;
  vitals?: {
    blood_pressure?: string;
    heart_rate?: string;
    temperature?: string;
    spo2?: string;
    weight?: string;
    bmi?: string;
    recorded_at?: string;
  };
  past_surgeries?: Array<{ procedure: string; year: string; hospital: string }>;
  family_history?: string[];
  social_history?: string[];
}

export interface TimelineEventItem {
  event_id: string;
  event_type: string;
  event_datetime: string;
  title: string;
  summary: string;
  source_reference?: {
    entity_type: string;
    entity_id: string;
    doctor_name?: string;
    location?: string;
    lab_name?: string;
  };
}

export const patientsApi = {
  /**
   * Get doctor's patient list
   * GET /api/v1/physician/patients
   */
  async getPatients(params?: {
    relationship_type?: string;
    status?: string;
    page?: number;
    limit?: number;
  }) {
    const response = await apiClient.get('/physician/patients', { params });
    return response.data;
  },

  /**
   * Search and disambiguate patients across platform
   * GET /api/v1/physician/patients/search
   */
  async searchPatients(params: {
    mobile?: string;
    name?: string;
    hanuone_patient_id?: string;
  }) {
    const response = await apiClient.get('/physician/patients/search', { params });
    return response.data;
  },

  /**
   * Link existing patient or invite new patient identity
   * POST /api/v1/physician/patients
   */
  async linkOrInvitePatient(payload: LinkOrInvitePayload) {
    const response = await apiClient.post('/physician/patients', payload);
    return response.data;
  },

  /**
   * Get pending patient invitations
   * GET /api/v1/physician/patients/invitations
   */
  async getPatientInvitations() {
    const response = await apiClient.get('/physician/patients/invitations');
    return response.data;
  },

  /**
   * Resend patient invitation SMS
   * POST /api/v1/physician/patients/invitations/:id/resend
   */
  async resendInvitation(invitationId: string) {
    const response = await apiClient.post(
      `/physician/patients/invitations/${invitationId}/resend`
    );
    return response.data;
  },

  /**
   * Revoke or delete patient invitation
   * DELETE /api/v1/physician/patients/invitations/:id
   */
  async deleteInvitation(invitationId: string) {
    const response = await apiClient.delete(
      `/physician/patients/invitations/${invitationId}`
    );
    return response.data;
  },

  /**
   * Get single patient clinical profile
   * GET /api/v1/physician/patients/:patientId
   */
  async getPatientDetails(patientId: string) {
    const response = await apiClient.get(`/physician/patients/${patientId}`);
    return response.data;
  },

  /**
   * Get comprehensive patient clinical summary
   * GET /api/v1/physician/patients/:patientId/summary
   */
  async getPatientSummary(patientId: string) {
    const response = await apiClient.get(`/physician/patients/${patientId}/summary`);
    return response.data;
  },

  /**
   * Get patient longitudinal treatment timeline
   * GET /api/v1/physician/patients/:patientId/timeline
   */
  async getPatientTimeline(
    patientId: string,
    params?: { from?: string; to?: string; event_type?: string; page?: number; limit?: number }
  ) {
    const response = await apiClient.get(
      `/physician/patients/${patientId}/timeline`,
      { params }
    );
    return response.data;
  },
};

export default patientsApi;
