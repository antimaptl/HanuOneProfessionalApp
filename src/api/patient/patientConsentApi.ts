import { apiClient } from '../client/apiClient';

export interface ConsentDoctorInfo {
  id: string;
  name: string;
  specialty?: string;
  clinic?: string;
}

export interface PatientConsentRequestItem {
  id: string;
  requesting_doctor: ConsentDoctorInfo;
  source_doctor: ConsentDoctorInfo;
  patient?: {
    id: string;
    name: string;
    age?: number;
    gender?: string;
  };
  purpose: string;
  categories: string[];
  duration_days: number;
  created_at: string;
  expires_at: string;
  status: 'PENDING' | 'APPROVED' | 'DENIED' | 'EXPIRED' | 'CANCELLED';
}

export interface ConsentDecisionPayload {
  decision: 'APPROVED' | 'DENIED';
  approved_categories?: string[];
  access_duration_days?: number;
  notes?: string;
  verification_mode?: 'IN_APP_BIOMETRIC' | 'SMS_OTP' | 'ONE_TAP';
}

export interface ConsentDecisionResponse {
  consent_id: string;
  request_id: string;
  status: 'APPROVED' | 'DENIED';
  valid_from?: string;
  valid_until?: string;
  access_token?: string;
}

export interface ActiveConsentItem {
  consent_id: string;
  request_id?: string;
  doctor_name: string;
  doctor_id?: string;
  clinic: string;
  categories: string[];
  granted_on: string;
  valid_until: string;
  status: 'ACTIVE' | 'EXPIRED' | 'REVOKED';
}

export const patientConsentApi = {
  /**
   * Fetch incoming record access requests for simulated patient
   * GET /api/v1/patient/consent-requests
   */
  getConsentRequests: async (status?: string): Promise<{ total: number; requests: PatientConsentRequestItem[] }> => {
    const res = await apiClient.get('/patient/consent-requests', {
      params: status ? { status } : undefined,
    });
    return res.data?.data || { total: 0, requests: [] };
  },

  /**
   * Submit approve/deny decision on a request
   * POST /api/v1/patient/consent-requests/{request_id}/decision
   */
  submitConsentDecision: async (
    requestId: string,
    payload: ConsentDecisionPayload
  ): Promise<ConsentDecisionResponse> => {
    const res = await apiClient.post(`/patient/consent-requests/${requestId}/decision`, payload);
    return res.data?.data;
  },

  /**
   * Fetch active consents granted by patient
   * GET /api/v1/patient/consents/active
   */
  getActiveConsents: async (): Promise<{ consents: ActiveConsentItem[] }> => {
    const res = await apiClient.get('/patient/consents/active');
    return res.data?.data || { consents: [] };
  },

  /**
   * Revoke an active consent permission
   * POST /api/v1/patient/consents/{consent_id}/revoke
   */
  revokeConsent: async (
    consentId: string,
    reason?: string
  ): Promise<{ consent_id: string; status: 'REVOKED'; revoked_at: string }> => {
    const res = await apiClient.post(`/patient/consents/${consentId}/revoke`, { reason });
    return res.data?.data;
  },
};

export default patientConsentApi;
