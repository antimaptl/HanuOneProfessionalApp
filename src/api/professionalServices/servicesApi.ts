import apiClient from '../client/apiClient';
import { MarketplaceService } from '../mock/mockData';

export const servicesApi = {
  getServices: async (): Promise<MarketplaceService[]> => {
    const response = await apiClient.get('/marketplace/services');
    return response.data.data.services;
  },

  applyForService: async (
    serviceId: string,
    credentialsSummary?: string
  ): Promise<{ success: boolean; service_id: string }> => {
    const response = await apiClient.post('/marketplace/apply', {
      service_id: serviceId,
      credentials_summary: credentialsSummary,
      agreed_to_terms: true,
    });
    return response.data.data;
  },
};

export default servicesApi;
