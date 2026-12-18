import apiClient from '../client/apiClient';

export interface RegisterPayload {
  email: string;
  country_code?: string;
  mobile: string;
  password: string;
  first_name: string;
  last_name: string;
  date_of_birth?: string;
  gender?: 'male' | 'female' | 'other';
  profile_data?: {
    address?: string;
    pincode?: string;
    emergency_contact_country_code?: string;
    emergency_contact?: string;
  };
  consent?: {
    terms_accepted: boolean;
    privacy_accepted: boolean;
    data_sharing_consent?: boolean;
  };
}

export interface LoginPayload {
  login: string;
  password: string;
  portal?: 'professional' | 'patient' | 'admin';
  requested_role?: 'doctor' | 'nurse' | 'lab_technician' | 'physiotherapist' | 'pharmacist';
  device_info?: {
    device_id?: string;
    device_type?: 'mobile' | 'web' | 'tablet';
    os?: 'android' | 'ios' | 'windows' | 'macos';
    os_version?: string;
    app_version?: string;
    fcm_token?: string;
  };
}

export interface ResetPasswordPayload {
  reset_token: string;
  new_password: string;
  confirm_password: string;
}

export interface ChangePasswordPayload {
  current_password: string;
  new_password: string;
  confirm_password: string;
}

export const authApi = {
  /**
   * Register a new doctor account
   * POST /api/v1/auth/register
   */
  async register(payload: RegisterPayload) {
    const response = await apiClient.post('/auth/register', {
      user_type: 'doctor',
      country_code: payload.country_code || '+91',
      ...payload,
    });
    return response.data;
  },

  /**
   * Authenticate doctor credentials
   * POST /api/v1/auth/login
   */
  async login(payload: LoginPayload) {
    const response = await apiClient.post('/auth/login', {
      portal: payload.portal || 'professional',
      requested_role: payload.requested_role || 'doctor',
      ...payload,
    });
    return response.data;
  },

  /**
   * Verify mobile/email OTP
   * POST /api/v1/auth/verify-otp
   */
  async verifyOtp(payload: { mobile: string; otp: string }) {
    const response = await apiClient.post('/auth/verify-otp', payload);
    return response.data;
  },

  /**
   * Refresh JWT access token
   * POST /api/v1/auth/refresh
   */
  async refreshToken(refreshToken: string) {
    const response = await apiClient.post('/auth/refresh', {
      refresh_token: refreshToken,
    });
    return response.data;
  },

  /**
   * Logout user and invalidate token
   * POST /api/v1/auth/logout
   */
  async logout(allDevices: boolean = false) {
    const response = await apiClient.post('/auth/logout', {
      all_devices: allDevices,
    });
    return response.data;
  },

  /**
   * Request password reset instructions
   * POST /api/v1/auth/forgot-password
   */
  async forgotPassword(email: string) {
    const response = await apiClient.post('/auth/forgot-password', { email });
    return response.data;
  },

  /**
   * Reset password with reset token
   * POST /api/v1/auth/reset-password
   */
  async resetPassword(payload: ResetPasswordPayload) {
    const response = await apiClient.post('/auth/reset-password', payload);
    return response.data;
  },

  /**
   * Change password for logged in doctor
   * POST /api/v1/auth/change-password
   */
  async changePassword(payload: ChangePasswordPayload) {
    const response = await apiClient.post('/auth/change-password', payload);
    return response.data;
  },

  /**
   * List active sessions
   * GET /api/v1/auth/sessions
   */
  async getSessions() {
    const response = await apiClient.get('/auth/sessions');
    return response.data;
  },

  /**
   * Revoke specific session
   * POST /api/v1/auth/sessions/:sessionId/revoke
   */
  async revokeSession(sessionId: string) {
    const response = await apiClient.post(`/auth/sessions/${sessionId}/revoke`);
    return response.data;
  },

  /**
   * Revoke all other sessions
   * POST /api/v1/auth/revoke-all-sessions
   */
  async revokeAllSessions(excludeCurrent: boolean = true) {
    const response = await apiClient.post('/auth/revoke-all-sessions', {
      exclude_current: excludeCurrent,
    });
    return response.data;
  },
};

export default authApi;
