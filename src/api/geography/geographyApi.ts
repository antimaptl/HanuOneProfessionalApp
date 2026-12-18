import apiClient from '../client/apiClient';

export interface CountryItem {
  id: string;
  code: string;
  name: string;
  dial_code: string;
  currency_code: string;
  currency_symbol: string;
  is_active: boolean;
}

export interface StateItem {
  id: string;
  code: string;
  name: string;
  country_code: string;
  country_name?: string;
  display_order?: number;
  is_active: boolean;
}

export interface CityItem {
  id: string;
  code: string;
  name: string;
  country_code: string;
  state_code: string;
  state_name?: string;
  pricing_zone?: string;
  is_serviceable: boolean;
  is_featured?: boolean;
  display_order?: number;
  population?: number;
}

export interface ServiceabilityQuery {
  city_code?: string;
  city_id?: string;
  pincode?: string;
  latitude?: number;
  longitude?: number;
}

export const geographyApi = {
  /**
   * Get list of countries
   * GET /api/v1/geography/countries
   */
  async getCountries() {
    const response = await apiClient.get('/geography/countries');
    return response.data;
  },

  /**
   * Get list of states
   * GET /api/v1/geography/states
   */
  async getStates(countryCode: string = 'IN') {
    const response = await apiClient.get('/geography/states', {
      params: { country_code: countryCode },
    });
    return response.data;
  },

  /**
   * Get list of cities
   * GET /api/v1/geography/cities
   */
  async getCities(params?: { state_code?: string; country_code?: string }) {
    const response = await apiClient.get('/geography/cities', {
      params: { country_code: 'IN', ...params },
    });
    return response.data;
  },

  /**
   * Check location serviceability
   * POST /api/v1/geography/check-serviceability
   */
  async checkServiceability(query: ServiceabilityQuery) {
    const response = await apiClient.post('/geography/check-serviceability', query);
    return response.data;
  },
};

export default geographyApi;
