import apiClient from '../client/apiClient';
import { PatientDocumentItem } from '../mock/mockData';

export interface UploadDocumentPayload {
  patient_id: string;
  title: string;
  category: 'LAB_REPORT' | 'RADIOLOGY' | 'PRESCRIPTION' | 'DISCHARGE_SUMMARY' | 'OTHER';
  issuing_facility: string;
  document_date: string;
  file_format: 'PDF' | 'JPG' | 'PNG';
  file_size_kb: number;
  preview_url?: string;
  doctor_notes?: string;
}

export const documentsApi = {
  getDocumentsByPatient: async (patientId: string): Promise<PatientDocumentItem[]> => {
    const response = await apiClient.get<{ status: string; data: { documents: PatientDocumentItem[] } }>(
      `/physician/patients/${patientId}/documents`
    );
    return response.data.data.documents || [];
  },

  getDocumentById: async (documentId: string): Promise<PatientDocumentItem> => {
    const response = await apiClient.get<{ status: string; data: PatientDocumentItem }>(
      `/physician/documents/${documentId}`
    );
    return response.data.data;
  },

  uploadDocument: async (payload: UploadDocumentPayload): Promise<PatientDocumentItem> => {
    const response = await apiClient.post<{ status: string; data: PatientDocumentItem }>(
      '/physician/documents/upload',
      payload
    );
    return response.data.data;
  },

  generateShareLink: async (documentId: string, durationMinutes: number = 60): Promise<{ share_url: string; expires_at: string }> => {
    const response = await apiClient.post<{ status: string; data: { share_url: string; expires_at: string } }>(
      `/physician/documents/${documentId}/share-link`,
      { duration_minutes: durationMinutes }
    );
    return response.data.data;
  },

  deleteDocument: async (documentId: string): Promise<{ document_id: string; deleted: boolean }> => {
    const response = await apiClient.delete<{ status: string; data: { document_id: string; deleted: boolean } }>(
      `/physician/documents/${documentId}`
    );
    return response.data.data;
  },
};

export default documentsApi;
