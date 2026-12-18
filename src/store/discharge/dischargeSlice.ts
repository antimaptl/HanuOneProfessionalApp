import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import {
  dischargeApi,
  FinalizeDischargePayload,
} from '../../api/physician/dischargeApi';
import { DischargeSummaryItem } from '../../api/mock/mockData';

interface DischargeState {
  dischargeSummaries: DischargeSummaryItem[];
  selectedDischargeSummary: DischargeSummaryItem | null;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
}

const initialState: DischargeState = {
  dischargeSummaries: [],
  selectedDischargeSummary: null,
  isLoading: false,
  isSaving: false,
  error: null,
};

export const fetchDischargeSummaries = createAsyncThunk(
  'discharge/fetchDischargeSummaries',
  async (params: { admission_id?: string } | undefined, { rejectWithValue }) => {
    try {
      const res = await dischargeApi.getDischargeSummaries(params);
      return res.discharge_summaries;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch discharge summaries');
    }
  }
);

export const fetchDischargeSummaryById = createAsyncThunk(
  'discharge/fetchDischargeSummaryById',
  async (id: string, { rejectWithValue }) => {
    try {
      const summary = await dischargeApi.getDischargeSummaryById(id);
      return summary;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch discharge summary');
    }
  }
);

export const finalizeDischargePatient = createAsyncThunk(
  'discharge/finalizeDischargePatient',
  async (payload: FinalizeDischargePayload, { rejectWithValue }) => {
    try {
      const summary = await dischargeApi.finalizeDischarge(payload);
      return summary;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to finalize patient discharge');
    }
  }
);

export const dischargeSlice = createSlice({
  name: 'discharge',
  initialState,
  reducers: {
    setSelectedDischargeSummary: (state, action: PayloadAction<DischargeSummaryItem | null>) => {
      state.selectedDischargeSummary = action.payload;
    },
    clearDischargeError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchDischargeSummaries
      .addCase(fetchDischargeSummaries.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchDischargeSummaries.fulfilled, (state, action) => {
        state.isLoading = false;
        state.dischargeSummaries = action.payload;
      })
      .addCase(fetchDischargeSummaries.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // fetchDischargeSummaryById
      .addCase(fetchDischargeSummaryById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchDischargeSummaryById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedDischargeSummary = action.payload;
      })
      .addCase(fetchDischargeSummaryById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // finalizeDischargePatient
      .addCase(finalizeDischargePatient.pending, (state) => {
        state.isSaving = true;
        state.error = null;
      })
      .addCase(finalizeDischargePatient.fulfilled, (state, action) => {
        state.isSaving = false;
        state.dischargeSummaries.unshift(action.payload);
        state.selectedDischargeSummary = action.payload;
      })
      .addCase(finalizeDischargePatient.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload as string;
      });
  },
});

export const { setSelectedDischargeSummary, clearDischargeError } = dischargeSlice.actions;
export default dischargeSlice.reducer;
