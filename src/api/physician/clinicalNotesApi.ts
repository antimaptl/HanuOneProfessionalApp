import apiClient from '../client/apiClient';
import { ClinicalNoteItem } from '../mock/mockData';

export interface CreateClinicalNotePayload {
  patient_id: string;
  encounter_id?: string;
  note_type: 'SOAP' | 'PROGRESS' | 'DISCHARGE' | 'REFERRAL';
  title: string;
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
}

export interface AmendClinicalNotePayload {
  reason: string;
  addendum_text: string;
}

export const clinicalNotesApi = {
  getNotesByPatient: async (patientId: string): Promise<ClinicalNoteItem[]> => {
    const response = await apiClient.get<{ status: string; data: { notes: ClinicalNoteItem[] } }>(
      `/physician/patients/${patientId}/clinical-notes`
    );
    return response.data.data.notes || [];
  },

  getNoteById: async (noteId: string): Promise<ClinicalNoteItem> => {
    const response = await apiClient.get<{ status: string; data: ClinicalNoteItem }>(
      `/physician/clinical-notes/${noteId}`
    );
    return response.data.data;
  },

  createNote: async (payload: CreateClinicalNotePayload): Promise<ClinicalNoteItem> => {
    const response = await apiClient.post<{ status: string; data: ClinicalNoteItem }>(
      '/physician/clinical-notes',
      payload
    );
    return response.data.data;
  },

  amendNote: async (noteId: string, payload: AmendClinicalNotePayload): Promise<ClinicalNoteItem> => {
    const response = await apiClient.post<{ status: string; data: ClinicalNoteItem }>(
      `/physician/clinical-notes/${noteId}/amend`,
      payload
    );
    return response.data.data;
  },
};

export default clinicalNotesApi;
