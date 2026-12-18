import apiClient from '../client/apiClient';

export interface UploadDocumentParams {
  professionalId: string;
  type: 'REGISTRATION' | 'DEGREE' | 'AADHAAR' | 'PAN' | 'BANK' | 'PHOTO' | 'POLICE_VERIFICATION' | 'INDEMNITY_INSURANCE';
  documentName: string;
  documentNumber?: string;
  validFrom?: string;
  validUntil?: string;
  fileUri?: string;
  fileName?: string;
  fileType?: string;
}

export interface ProfessionalDocument {
  document_id: string;
  type: string;
  document_name: string;
  document_number?: string;
  file_url: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  valid_from?: string;
  valid_until?: string;
  reviewed_by?: {
    user_id: string;
    name: string;
  } | null;
  reviewed_at?: string | null;
  uploaded_at: string;
}

export interface VerificationStatusResponse {
  professional_id: string;
  verification_status: 'NOT_SUBMITTED' | 'PARTIALLY_VERIFIED' | 'VERIFIED' | 'PENDING' | 'REJECTED';
  overall_completion_percentage: number;
  required_documents: Array<{
    type: string;
    status: 'APPROVED' | 'PENDING' | 'REJECTED' | 'NOT_UPLOADED';
    required: boolean;
  }>;
  pending_documents: string[];
  can_accept_bookings: boolean;
  message: string;
}

export const verificationApi = {
  /**
   * Upload a verification certificate/document for a doctor
   * POST /api/v1/professionals/{professional_id}/documents
   */
  async uploadDocument(params: UploadDocumentParams) {
    const formData = new FormData();
    formData.append('type', params.type);
    formData.append('document_name', params.documentName);
    if (params.documentNumber) {
      formData.append('document_number', params.documentNumber);
    }
    if (params.validFrom) {
      formData.append('valid_from', params.validFrom);
    }
    if (params.validUntil) {
      formData.append('valid_until', params.validUntil);
    }
    if (params.fileUri) {
      formData.append('file', {
        uri: params.fileUri,
        name: params.fileName || 'document.jpg',
        type: params.fileType || 'image/jpeg',
      } as any);
    }

    const response = await apiClient.post(
      `/professionals/${params.professionalId}/documents`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data;
  },

  /**
   * List all documents for a professional
   * GET /api/v1/professionals/{professional_id}/documents
   */
  async getDocuments(professionalId: string, filters?: { type?: string; status?: string }) {
    const response = await apiClient.get(
      `/professionals/${professionalId}/documents`,
      { params: filters }
    );
    return response.data;
  },

  /**
   * Get verification status scorecard
   * GET /api/v1/professionals/{professional_id}/verification-status
   */
  async getVerificationStatus(professionalId: string) {
    const response = await apiClient.get(
      `/professionals/${professionalId}/verification-status`
    );
    return response.data;
  },
};

export default verificationApi;
