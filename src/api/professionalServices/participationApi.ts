import apiClient from '../client/apiClient';
import { ServiceParticipation } from '../mock/mockData';

export const participationApi = {
  getMyParticipations: async (): Promise<ServiceParticipation[]> => {
    const response = await apiClient.get('/marketplace/my-services');
    return response.data.data.participations;
  },

  updateParticipation: async (
    id: string,
    updates: Partial<ServiceParticipation>
  ): Promise<ServiceParticipation> => {
    const response = await apiClient.put(`/marketplace/my-services/${id}`, updates);
    return response.data.data.participation;
  },
};

export default participationApi;
