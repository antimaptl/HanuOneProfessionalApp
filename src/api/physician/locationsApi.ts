import apiClient from '../client/apiClient';

export interface CreateLocationPayload {
  location_type: 'CLINIC' | 'HOSPITAL' | 'VISITING';
  name: string;
  address_line_1: string;
  address_line_2?: string;
  city: string;
  state: string;
  pincode: string;
  latitude?: number;
  longitude?: number;
  contact_phone: string;
  is_active?: boolean;
}

export const locationsApi = {
  /**
   * List practice locations
   * GET /api/v1/physician/locations
   */
  async getLocations(params?: { is_active?: boolean; location_type?: string; page?: number; limit?: number }) {
    const response = await apiClient.get('/physician/locations', { params });
    return response.data;
  },

  /**
   * Create a practice location
   * POST /api/v1/physician/locations
   */
  async createLocation(payload: CreateLocationPayload) {
    const response = await apiClient.post('/physician/locations', payload);
    return response.data;
  },

  /**
   * Update practice location status (e.g. active/inactive)
   * PATCH /api/v1/physician/locations/:locationId
   */
  async updateLocationStatus(locationId: string, isActive: boolean) {
    const response = await apiClient.patch(`/physician/locations/${locationId}`, {
      is_active: isActive,
    });
    return response.data;
  },

  /**
   * Delete or deactivate location
   * DELETE /api/v1/physician/locations/:locationId
   */
  async deleteLocation(locationId: string) {
    const response = await apiClient.delete(`/physician/locations/${locationId}`);
    return response.data;
  },
};

export default locationsApi;
