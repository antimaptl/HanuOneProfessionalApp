import apiClient from '../client/apiClient';
import { AIExtractionResult } from '../mock/mockData';

export interface AICommitPayload {
  extractionId: string;
  documentId: string;
  patientId: string;
  verifiedSummary: string;
  verifiedDiagnoses: string[];
  verifiedMedications: {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
  }[];
  verifiedVitals: {
    vital: string;
    value: string;
    unit: string;
  }[];
  commitToClinicalNotes: boolean;
  commitToPrescriptions: boolean;
}

export const aiExtractionApi = {
  extractDocument: async (documentId: string): Promise<AIExtractionResult> => {
    const response = await apiClient.post('/physician/ai/extract-document', {
      document_id: documentId,
    });
    return response.data.data.extraction;
  },

  verifyAndCommit: async (
    payload: AICommitPayload
  ): Promise<{ success: boolean; extractionId: string; noteId: string }> => {
    const response = await apiClient.post('/physician/ai/verify-extract', payload);
    return response.data.data;
  },
};

export default aiExtractionApi;
