import { apiClient } from '../client/apiClient';
import { ProfessionalFeeEntry } from '../mock/mockData';

export interface LedgerFilterParams {
  settlement_status?: 'SETTLED' | 'PENDING' | 'PROCESSING';
  encounter_type?: 'OPD_CONSULTATION' | 'INPATIENT_ROUND' | 'PROCEDURE' | 'SURGERY' | 'TELECONSULTATION';
}

export interface EarningsSummary {
  period: string;
  total_earnings: number;
  growth_percentage: number;
  categories: {
    consultations: { amount: number; count: number };
    rounds: { amount: number; count: number };
    procedures: { amount: number; count: number };
    surgeries: { amount: number; count: number };
  };
  pending_settlement: number;
  settled_amount: number;
}

export const feesApi = {
  getLedger: async (params?: LedgerFilterParams): Promise<{ entries: ProfessionalFeeEntry[]; summary: { total_gross: number; total_net: number; count: number } }> => {
    const response = await apiClient.get('/physician/finance/ledger', { params });
    return response.data.data;
  },

  getEarningsSummary: async (period?: string): Promise<EarningsSummary> => {
    const response = await apiClient.get('/physician/finance/earnings-summary', { params: { period } });
    return response.data.data;
  },
};

export default feesApi;
