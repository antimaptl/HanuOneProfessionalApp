import apiClient from '../client/apiClient';
import { AccessRequestItem, AccessRequestTimelineStep } from '../mock/mockData';

export interface CreateAccessRequestPayload {
  patient_id: string;
  source_doctor_id?: string;
  source_doctor_name: string;
  source_doctor_specialty?: string;
  source_doctor_clinic?: string;
  record_categories: string[];
  date_from: string;
  date_to: string;
  purpose: string;
  expiry_days: number;
  permitted_use_accepted: boolean;
  notes?: string;
}

export interface AccessRequestSummary {
  total: number;
  pending: number;
  approved: number;
  history: number;
}

export interface AccessRequestsListResponse {
  requests: AccessRequestItem[];
  summary: AccessRequestSummary;
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
}

export interface AccessRequestDetailResponse {
  request_id: string;
  status: 'PENDING' | 'APPROVED' | 'DENIED' | 'EXPIRED' | 'CANCELLED';
  patient: {
    patient_id: string;
    name: string;
    age: number;
    gender: string;
  };
  requesting_doctor: {
    doctor_id: string;
    name: string;
    clinic: string;
  };
  source_doctor: {
    doctor_id: string;
    name: string;
    specialty: string;
    clinic: string;
  };
  scope: {
    requested_categories: string[];
    approved_categories: string[];
    date_from: string;
    date_to: string;
    purpose: string;
    expiry_days: number;
    valid_until?: string;
  };
  timeline: AccessRequestTimelineStep[];
  decision_notes?: string;
  decided_at?: string;
  created_at?: string;
}

export const accessRequestsApi = {
  /**
   * Get list of cross-doctor access requests made by this physician
   * GET /api/v1/physician/access-requests
   */
  getAccessRequests: async (params?: {
    status?: string;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<AccessRequestsListResponse> => {
    const response = await apiClient.get('/physician/access-requests', { params });
    return response.data?.data;
  },

  /**
   * Create a new cross-doctor record access request
   * POST /api/v1/physician/access-requests
   */
  createAccessRequest: async (
    payload: CreateAccessRequestPayload
  ): Promise<{
    request_id: string;
    status: string;
    patient_id: string;
    created_at: string;
    expires_at: string;
  }> => {
    const response = await apiClient.post('/physician/access-requests', payload);
    return response.data?.data;
  },

  /**
   * Get detailed audit trail & scope of a specific access request
   * GET /api/v1/physician/access-requests/{id}
   */
  getAccessRequestDetails: async (
    requestId: string
  ): Promise<AccessRequestDetailResponse> => {
    const response = await apiClient.get(`/physician/access-requests/${requestId}`);
    return response.data?.data;
  },

  /**
   * Cancel a pending access request
   * DELETE /api/v1/physician/access-requests/{id}
   */
  cancelAccessRequest: async (
    requestId: string
  ): Promise<{ request_id: string; status: string }> => {
    const response = await apiClient.delete(`/physician/access-requests/${requestId}`);
    return response.data?.data;
  },
};

export const patientAccessApi = accessRequestsApi;
export default accessRequestsApi;
