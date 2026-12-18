import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface DoctorUser {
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
  activePracticeLocation?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  doctor: DoctorUser | null;
  loading: boolean;
  error: string | null;
  role: string;
}

const initialState: AuthState = {
  isAuthenticated: false,
  token: null,
  doctor: null,
  loading: false,
  error: null,
  role: 'Doctor',
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
      if (action.payload) {
        state.error = null;
      }
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.loading = false;
    },
    setCredentials: (
      state,
      action: PayloadAction<{
        token: string;
        doctor: DoctorUser;
      }>
    ) => {
      state.isAuthenticated = true;
      state.token = action.payload.token;
      state.doctor = action.payload.doctor;
      state.loading = false;
      state.error = null;
    },
    setDoctorProfile: (state, action: PayloadAction<DoctorUser>) => {
      state.doctor = action.payload;
    },
    updateVerificationStatus: (
      state,
      action: PayloadAction<'PENDING' | 'UNDER_REVIEW' | 'VERIFIED' | 'REJECTED'>
    ) => {
      if (state.doctor) {
        state.doctor.verificationStatus = action.payload;
        state.doctor.isVerified = action.payload === 'VERIFIED';
      }
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.token = null;
      state.doctor = null;
      state.loading = false;
      state.error = null;
    },
    resetState: (state) => {
      Object.assign(state, initialState);
    },
  },
});

export const {
  setLoading,
  setError,
  setCredentials,
  setDoctorProfile,
  updateVerificationStatus,
  logout,
  resetState,
} = authSlice.actions;

export default authSlice.reducer;
