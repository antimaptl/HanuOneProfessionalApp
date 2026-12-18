import apiClient from '../client/apiClient';

export interface SubscribePayload {
  plan_code: 'ESSENTIAL' | 'PROFESSIONAL' | string;
  billing_cycle: 'MONTHLY' | 'YEARLY' | 'monthly' | 'yearly';
}

export const subscriptionApi = {
  /**
   * Get available CRM plans
   * GET /api/v1/crm/plans
   */
  async getCrmPlans() {
    const response = await apiClient.get('/crm/plans');
    return response.data;
  },

  /**
   * Subscribe doctor to a CRM plan
   * POST /api/v1/physician/subscription
   */
  async subscribe(payload: SubscribePayload) {
    const response = await apiClient.post('/physician/subscription', payload);
    return response.data;
  },

  /**
   * Get active subscription details
   * GET /api/v1/physician/subscription
   */
  async getSubscription() {
    const response = await apiClient.get('/physician/subscription');
    return response.data;
  },

  /**
   * Complete onboarding flag
   * POST /api/v1/physician/onboarding-complete
   */
  async completeOnboarding() {
    const response = await apiClient.post('/physician/onboarding-complete');
    return response.data;
  },
};

export default subscriptionApi;
