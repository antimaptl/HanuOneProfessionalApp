import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import {
  patientConsentApi,
  PatientConsentRequestItem,
  ActiveConsentItem,
  ConsentDecisionPayload,
} from '../../api/patient/patientConsentApi';
import { fetchAccessRequests } from '../accessRequest/accessRequestSlice';

interface ConsentSimulationState {
  requests: PatientConsentRequestItem[];
  activeConsents: ActiveConsentItem[];
  loading: boolean;
  submittingDecision: boolean;
  revoking: boolean;
  error: string | null;
  lastDecisionResult: any | null;
}

const initialState: ConsentSimulationState = {
  requests: [],
  activeConsents: [],
  loading: false,
  submittingDecision: false,
  revoking: false,
  error: null,
  lastDecisionResult: null,
};

export const fetchPatientConsentRequests = createAsyncThunk(
  'consentSimulation/fetchRequests',
  async (status: string | undefined, { rejectWithValue }) => {
    try {
      const data = await patientConsentApi.getConsentRequests(status);
      return data.requests;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch consent requests');
    }
  }
);

export const fetchActiveConsents = createAsyncThunk(
  'consentSimulation/fetchActiveConsents',
  async (_, { rejectWithValue }) => {
    try {
      const data = await patientConsentApi.getActiveConsents();
      return data.consents;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch active consents');
    }
  }
);

export const submitPatientConsentDecision = createAsyncThunk(
  'consentSimulation/submitDecision',
  async (
    { requestId, payload }: { requestId: string; payload: ConsentDecisionPayload },
    { dispatch, rejectWithValue }
  ) => {
    try {
      const result = await patientConsentApi.submitConsentDecision(requestId, payload);
      // Re-fetch doctor's access requests so the two-party state stays completely synced
      dispatch(fetchAccessRequests());
      dispatch(fetchPatientConsentRequests());
      dispatch(fetchActiveConsents());
      return result;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to record consent decision');
    }
  }
);

export const revokeConsentAction = createAsyncThunk(
  'consentSimulation/revokeConsent',
  async ({ consentId, reason }: { consentId: string; reason?: string }, { dispatch, rejectWithValue }) => {
    try {
      const result = await patientConsentApi.revokeConsent(consentId, reason);
      dispatch(fetchActiveConsents());
      dispatch(fetchAccessRequests());
      return result;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to revoke consent');
    }
  }
);

export const consentSimulationSlice = createSlice({
  name: 'consentSimulation',
  initialState,
  reducers: {
    clearConsentError: (state) => {
      state.error = null;
    },
    resetConsentSimulation: (state) => {
      state.requests = [];
      state.activeConsents = [];
      state.lastDecisionResult = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Requests
      .addCase(fetchPatientConsentRequests.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPatientConsentRequests.fulfilled, (state, action: PayloadAction<PatientConsentRequestItem[]>) => {
        state.loading = false;
        state.requests = action.payload;
      })
      .addCase(fetchPatientConsentRequests.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch Active Consents
      .addCase(fetchActiveConsents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchActiveConsents.fulfilled, (state, action: PayloadAction<ActiveConsentItem[]>) => {
        state.loading = false;
        state.activeConsents = action.payload;
      })
      .addCase(fetchActiveConsents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Submit Decision
      .addCase(submitPatientConsentDecision.pending, (state) => {
        state.submittingDecision = true;
        state.error = null;
      })
      .addCase(submitPatientConsentDecision.fulfilled, (state, action) => {
        state.submittingDecision = false;
        state.lastDecisionResult = action.payload;
      })
      .addCase(submitPatientConsentDecision.rejected, (state, action) => {
        state.submittingDecision = false;
        state.error = action.payload as string;
      })
      // Revoke Consent
      .addCase(revokeConsentAction.pending, (state) => {
        state.revoking = true;
        state.error = null;
      })
      .addCase(revokeConsentAction.fulfilled, (state, action) => {
        state.revoking = false;
        state.activeConsents = state.activeConsents.filter((c) => c.consent_id !== action.payload.consent_id);
      })
      .addCase(revokeConsentAction.rejected, (state, action) => {
        state.revoking = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearConsentError, resetConsentSimulation } = consentSimulationSlice.actions;
export default consentSimulationSlice.reducer;
