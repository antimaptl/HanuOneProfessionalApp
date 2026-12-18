import apiClient from '../client/apiClient';

export interface UpdatePhysicianProfilePayload {
  bio?: string;
  languages?: string[];
  consultation_modes?: string[];
  contact_phone?: string;
}

export const profileApi = {
  /**
   * Get physician profile and credentials
   * GET /api/v1/physician/profile
   */
  async getProfile() {
    const response = await apiClient.get('/physician/profile');
    return response.data;
  },

  /**
   * Update physician editable profile details
   * PUT /api/v1/physician/profile
   */
  async updateProfile(payload: UpdatePhysicianProfilePayload) {
    const response = await apiClient.put('/physician/profile', payload);
    return response.data;
  },
};

export default profileApi;
