import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { MOCK_CRM_PLANS, MOCK_LOCATIONS, MOCK_SCHEDULE } from '../../api/mock/mockData';

export interface PracticeLocation {
  id: string;
  name: string;
  type: 'Clinic' | 'Hospital' | 'Visiting Location';
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  contactPhone: string;
  latitude?: number;
  longitude?: number;
  isPrimary: boolean;
  consultationTypes: string[];
  active: boolean;
}

export interface DaySchedule {
  day: string;
  enabled: boolean;
  slots: { startTime: string; endTime: string }[];
}

export interface PracticeSchedule {
  locationId: string;
  locationName: string;
  consultationType: string;
  slotDurationMinutes: number;
  days: DaySchedule[];
}

export interface PracticeState {
  plans: typeof MOCK_CRM_PLANS;
  selectedPlanId: string;
  billingCycle: 'monthly' | 'yearly';
  locations: PracticeLocation[];
  activeLocationId: string | null;
  schedule: PracticeSchedule | null;
  onboardingStep: number;
  loading: boolean;
  error: string | null;
}

const initialState: PracticeState = {
  plans: MOCK_CRM_PLANS,
  selectedPlanId: 'plan_professional',
  billingCycle: 'monthly',
  locations: MOCK_LOCATIONS,
  activeLocationId: 'loc_001',
  schedule: MOCK_SCHEDULE,
  onboardingStep: 1,
  loading: false,
  error: null,
};

export const practiceSlice = createSlice({
  name: 'practice',
  initialState,
  reducers: {
    setSelectedPlan: (state, action: PayloadAction<string>) => {
      state.selectedPlanId = action.payload;
    },
    setBillingCycle: (state, action: PayloadAction<'monthly' | 'yearly'>) => {
      state.billingCycle = action.payload;
    },
    addLocation: (state, action: PayloadAction<PracticeLocation>) => {
      if (action.payload.isPrimary) {
        state.locations.forEach((loc) => (loc.isPrimary = false));
      }
      state.locations.push(action.payload);
      if (!state.activeLocationId || action.payload.isPrimary) {
        state.activeLocationId = action.payload.id;
      }
    },
    updateLocation: (state, action: PayloadAction<PracticeLocation>) => {
      const idx = state.locations.findIndex((l) => l.id === action.payload.id);
      if (idx !== -1) {
        if (action.payload.isPrimary) {
          state.locations.forEach((loc) => (loc.isPrimary = false));
        }
        state.locations[idx] = action.payload;
      }
    },
    setActiveLocation: (state, action: PayloadAction<string>) => {
      state.activeLocationId = action.payload;
    },
    setSchedule: (state, action: PayloadAction<PracticeSchedule>) => {
      state.schedule = action.payload;
    },
    setOnboardingStep: (state, action: PayloadAction<number>) => {
      state.onboardingStep = action.payload;
    },
    resetState: (state) => {
      Object.assign(state, initialState);
    },
  },
});

export const {
  setSelectedPlan,
  setBillingCycle,
  addLocation,
  updateLocation,
  setActiveLocation,
  setSchedule,
  setOnboardingStep,
  resetState,
} = practiceSlice.actions;

export default practiceSlice.reducer;
