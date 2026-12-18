import AsyncStorage from '@react-native-async-storage/async-storage';

export interface StoredAuthTokens {
  accessToken: string;
  refreshToken?: string;
  expiresAt?: number;
}

export interface StoredDoctorProfile {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  specialization?: string;
  qualification?: string;
  registrationNumber?: string;
  registrationState?: string;
  yearsOfExperience?: number;
  about?: string;
  avatarUrl?: string;
  isVerified?: boolean;
  verificationStatus?: 'PENDING' | 'UNDER_REVIEW' | 'VERIFIED' | 'REJECTED';
}

export interface StoredOnboardingState {
  isCompleted: boolean;
  currentStep: number;
  selectedPlanId?: string;
  hasLocationConfigured?: boolean;
  hasScheduleConfigured?: boolean;
}

const STORAGE_KEYS = {
  AUTH_TOKEN: '@hanu_auth_token',
  REFRESH_TOKEN: '@hanu_refresh_token',
  AUTH_TOKENS: '@hanu_auth_tokens_payload',
  DOCTOR_PROFILE: '@hanu_doctor_profile',
  ONBOARDING_STATE: '@hanu_onboarding_state',
  ONBOARDING_COMPLETED: '@hanu_onboarding_completed',
  USER_ROLE: '@hanu_user_role',
  ACTIVE_LOCATION_ID: '@hanu_active_location_id',
  SESSION_ID: '@hanu_session_id',
} as const;

export const storageService = {
  // Generic raw methods
  async getItem(key: string): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(key);
    } catch (e) {
      console.warn(`[storageService] getItem failed for key ${key}:`, e);
      return null;
    }
  },

  async setItem(key: string, value: string): Promise<void> {
    try {
      await AsyncStorage.setItem(key, value);
    } catch (e) {
      console.error(`[storageService] setItem failed for key ${key}:`, e);
    }
  },

  async removeItem(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (e) {
      console.error(`[storageService] removeItem failed for key ${key}:`, e);
    }
  },

  async clear(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (e) {
      console.error('[storageService] clear failed:', e);
    }
  },

  // Type-safe auth helpers
  async getAuthToken(): Promise<string | null> {
    return this.getItem(STORAGE_KEYS.AUTH_TOKEN);
  },

  async setAuthTokens(tokens: StoredAuthTokens): Promise<void> {
    await this.setItem(STORAGE_KEYS.AUTH_TOKEN, tokens.accessToken);
    if (tokens.refreshToken) {
      await this.setItem(STORAGE_KEYS.REFRESH_TOKEN, tokens.refreshToken);
    }
    await this.setItem(STORAGE_KEYS.AUTH_TOKENS, JSON.stringify(tokens));
  },

  async getRefreshToken(): Promise<string | null> {
    return this.getItem(STORAGE_KEYS.REFRESH_TOKEN);
  },

  async getSessionId(): Promise<string | null> {
    return this.getItem(STORAGE_KEYS.SESSION_ID);
  },

  async setSessionId(sessionId: string): Promise<void> {
    await this.setItem(STORAGE_KEYS.SESSION_ID, sessionId);
  },

  async clearAuth(): Promise<void> {
    await Promise.all([
      this.removeItem(STORAGE_KEYS.AUTH_TOKEN),
      this.removeItem(STORAGE_KEYS.REFRESH_TOKEN),
      this.removeItem(STORAGE_KEYS.AUTH_TOKENS),
      this.removeItem(STORAGE_KEYS.DOCTOR_PROFILE),
      this.removeItem(STORAGE_KEYS.SESSION_ID),
    ]);
  },

  // Doctor profile helpers
  async getDoctorProfile(): Promise<StoredDoctorProfile | null> {
    const raw = await this.getItem(STORAGE_KEYS.DOCTOR_PROFILE);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as StoredDoctorProfile;
    } catch {
      return null;
    }
  },

  async setDoctorProfile(profile: StoredDoctorProfile): Promise<void> {
    await this.setItem(STORAGE_KEYS.DOCTOR_PROFILE, JSON.stringify(profile));
  },

  // Onboarding state helpers
  async getOnboardingState(): Promise<StoredOnboardingState | null> {
    const raw = await this.getItem(STORAGE_KEYS.ONBOARDING_STATE);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as StoredOnboardingState;
    } catch {
      return null;
    }
  },

  async setOnboardingState(state: StoredOnboardingState): Promise<void> {
    await this.setItem(STORAGE_KEYS.ONBOARDING_STATE, JSON.stringify(state));
    if (state.isCompleted) {
      await this.setItem(STORAGE_KEYS.ONBOARDING_COMPLETED, 'true');
    }
  },

  async isOnboardingCompleted(): Promise<boolean> {
    const flag = await this.getItem(STORAGE_KEYS.ONBOARDING_COMPLETED);
    return flag === 'true';
  },

  // Active practice location
  async getActiveLocationId(): Promise<string | null> {
    return this.getItem(STORAGE_KEYS.ACTIVE_LOCATION_ID);
  },

  async setActiveLocationId(id: string): Promise<void> {
    await this.setItem(STORAGE_KEYS.ACTIVE_LOCATION_ID, id);
  },
};

export default storageService;
