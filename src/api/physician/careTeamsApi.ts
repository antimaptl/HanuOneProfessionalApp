import { apiClient } from '../client/apiClient';
import {
  CareTeamMemberItem,
  CareTeamInstructionItem,
  StaffDirectoryItem,
} from '../mock/mockData';

export interface AssignTeamMemberPayload {
  admission_id: string;
  patient_id: string;
  staff_id: string;
  name: string;
  role: 'DUTY_DOCTOR' | 'INPATIENT_NURSE' | 'SPECIALIST_CONSULTANT' | 'DIETITIAN' | 'PHYSIOTHERAPIST';
  specialty?: string;
  phone: string;
  avatar_url?: string;
  valid_till?: string;
  is_primary?: boolean;
  permissions: {
    can_view_records: boolean;
    can_add_clinical_notes: boolean;
    can_record_vitals: boolean;
    can_administer_medications: boolean;
    can_add_orders: boolean;
  };
}

export interface CreateInstructionPayload {
  admission_id: string;
  patient_id: string;
  title: string;
  category: 'STAT_ORDER' | 'VITALS_MONITORING' | 'DIET' | 'NURSING_CARE' | 'MEDICATION_ADMIN';
  priority: 'HIGH' | 'MEDIUM' | 'ROUTINE';
  instruction_text: string;
  assigned_to_role: string;
}

export const careTeamsApi = {
  getCareTeam: async (params?: { admission_id?: string }): Promise<{ members: CareTeamMemberItem[]; total: number }> => {
    const response = await apiClient.get('/physician/care-team', { params });
    return response.data.data;
  },

  assignCareTeamMember: async (payload: AssignTeamMemberPayload): Promise<CareTeamMemberItem> => {
    const response = await apiClient.post('/physician/care-team', payload);
    return response.data.data.member;
  },

  removeCareTeamMember: async (id: string): Promise<{ member_id: string; removed: boolean }> => {
    const response = await apiClient.delete(`/physician/care-team/${id}`);
    return response.data.data;
  },

  getStaffDirectory: async (): Promise<StaffDirectoryItem[]> => {
    const response = await apiClient.get('/physician/care-team/staff-directory');
    return response.data.data.staff;
  },

  getInstructions: async (params?: {
    admission_id?: string;
    category?: string;
  }): Promise<{ instructions: CareTeamInstructionItem[]; total: number }> => {
    const response = await apiClient.get('/physician/care-team/instructions', { params });
    return response.data.data;
  },

  createInstruction: async (payload: CreateInstructionPayload): Promise<CareTeamInstructionItem> => {
    const response = await apiClient.post('/physician/care-team/instructions', payload);
    return response.data.data.instruction;
  },

  updateInstructionStatus: async (
    id: string,
    status: 'PENDING' | 'EXECUTED' | 'CANCELLED'
  ): Promise<CareTeamInstructionItem> => {
    const response = await apiClient.put(`/physician/care-team/instructions/${id}/status`, { status });
    return response.data.data.instruction;
  },
};

export default careTeamsApi;
