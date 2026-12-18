import { apiClient } from '../client/apiClient';
import { SettlementBatchItem, PhysicianBankDetails } from '../mock/mockData';

export interface SettlementsFilterParams {
  status?: 'PAID' | 'PROCESSING' | 'PENDING' | 'ALL';
}

export const settlementsApi = {
  getSettlements: async (params?: SettlementsFilterParams): Promise<{ settlements: SettlementBatchItem[]; total: number }> => {
    const response = await apiClient.get('/physician/finance/settlements', { params });
    return response.data.data;
  },

  getSettlementById: async (id: string): Promise<SettlementBatchItem> => {
    const response = await apiClient.get(`/physician/finance/settlements/${id}`);
    return response.data.data.settlement;
  },

  getBankDetails: async (): Promise<PhysicianBankDetails> => {
    const response = await apiClient.get('/physician/finance/bank-details');
    return response.data.data.bank_details;
  },

  updateBankDetails: async (payload: Partial<PhysicianBankDetails>): Promise<PhysicianBankDetails> => {
    const response = await apiClient.post('/physician/finance/bank-details', payload);
    return response.data.data.bank_details;
  },
};

export default settlementsApi;
