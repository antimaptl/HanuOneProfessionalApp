import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface SubscriptionInvoice {
  id: string;
  date: string;
  planName: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Failed';
}

export interface SubscriptionUsage {
  patients: number;
  maxPatients: number;
  storageGb: number;
  maxStorageGb: number;
  locations: number;
  maxLocations: number;
  teamMembers: number;
  maxTeamMembers: number;
}

export interface SubscriptionDetails {
  planId: string;
  planName: string;
  status: 'Active' | 'Trial' | 'Expired' | 'Suspended' | 'Activation Pending';
  renewalDate: string;
  billingCycle: 'monthly' | 'yearly';
  monthlyPrice: number;
  usage: SubscriptionUsage;
  features: string[];
  invoices: SubscriptionInvoice[];
}

export interface SubscriptionState {
  details: SubscriptionDetails;
  loading: boolean;
  error: string | null;
}

const initialDetails: SubscriptionDetails = {
  planId: 'plan_professional',
  planName: 'Professional Plan',
  status: 'Active',
  renewalDate: '28 Feb 2027',
  billingCycle: 'monthly',
  monthlyPrice: 1999,
  usage: {
    patients: 320,
    maxPatients: 1000,
    storageGb: 2.4,
    maxStorageGb: 10.0,
    locations: 2,
    maxLocations: 5,
    teamMembers: 3,
    maxTeamMembers: 10,
  },
  features: [
    'Patient management',
    'Clinical records (SOAP & Notes)',
    'Admissions & Inpatient Rounds',
    'Care Team Management',
    'Multiple practice locations',
    'Advanced analytics & reports',
    'Priority physician support',
  ],
  invoices: [
    {
      id: 'INV-2026-10-001',
      date: '12 Oct 2026',
      planName: 'Professional Plan',
      amount: 4500,
      status: 'Paid',
    },
    {
      id: 'INV-2026-09-001',
      date: '12 Sep 2026',
      planName: 'Professional Plan',
      amount: 4500,
      status: 'Paid',
    },
    {
      id: 'INV-2026-08-001',
      date: '12 Aug 2026',
      planName: 'Professional Plan',
      amount: 4500,
      status: 'Paid',
    },
  ],
};

const initialState: SubscriptionState = {
  details: initialDetails,
  loading: false,
  error: null,
};

export const subscriptionSlice = createSlice({
  name: 'subscription',
  initialState,
  reducers: {
    setSubscription: (state, action: PayloadAction<SubscriptionDetails>) => {
      state.details = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    resetState: (state) => {
      state.details = initialDetails;
      state.loading = false;
      state.error = null;
    },
  },
});

export const { setSubscription, setLoading, setError, resetState } =
  subscriptionSlice.actions;

export default subscriptionSlice.reducer;
