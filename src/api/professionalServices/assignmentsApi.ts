import apiClient from '../client/apiClient';
import { MarketplaceAssignment } from '../mock/mockData';

export const assignmentsApi = {
  getAssignments: async (status?: string): Promise<MarketplaceAssignment[]> => {
    const response = await apiClient.get('/marketplace/assignments', {
      params: status ? { status } : undefined,
    });
    return response.data.data.assignments;
  },

  acceptAssignment: async (
    id: string
  ): Promise<{ success: boolean; assignment: MarketplaceAssignment }> => {
    const response = await apiClient.post(`/marketplace/assignments/${id}/accept`);
    return response.data.data;
  },

  declineAssignment: async (
    id: string,
    reason?: string
  ): Promise<{ success: boolean; assignment: MarketplaceAssignment }> => {
    const response = await apiClient.post(`/marketplace/assignments/${id}/decline`, {
      reason,
    });
    return response.data.data;
  },

  completeAssignment: async (
    id: string,
    notes?: string
  ): Promise<{ success: boolean; assignment: MarketplaceAssignment }> => {
    const response = await apiClient.post(`/marketplace/assignments/${id}/complete`, {
      notes,
    });
    return response.data.data;
  },
};

export default assignmentsApi;
