import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import {
  proceduresApi,
  CreateProcedurePayload,
  ProceduresFilterParams,
} from '../../api/physician/proceduresApi';
import { ClinicalProcedureItem } from '../../api/mock/mockData';

interface ProceduresState {
  procedures: ClinicalProcedureItem[];
  selectedProcedure: ClinicalProcedureItem | null;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
}

const initialState: ProceduresState = {
  procedures: [],
  selectedProcedure: null,
  isLoading: false,
  isSaving: false,
  error: null,
};

export const fetchProcedures = createAsyncThunk(
  'procedures/fetchProcedures',
  async (params: ProceduresFilterParams | undefined, { rejectWithValue }) => {
    try {
      const res = await proceduresApi.getProcedures(params);
      return res.procedures;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch procedures');
    }
  }
);

export const fetchProcedureById = createAsyncThunk(
  'procedures/fetchProcedureById',
  async (id: string, { rejectWithValue }) => {
    try {
      const procedure = await proceduresApi.getProcedureById(id);
      return procedure;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch procedure details');
    }
  }
);

export const recordProcedure = createAsyncThunk(
  'procedures/recordProcedure',
  async (payload: CreateProcedurePayload, { rejectWithValue }) => {
    try {
      const procedure = await proceduresApi.createProcedure(payload);
      return procedure;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to record procedure');
    }
  }
);

export const proceduresSlice = createSlice({
  name: 'procedures',
  initialState,
  reducers: {
    setSelectedProcedure: (state, action: PayloadAction<ClinicalProcedureItem | null>) => {
      state.selectedProcedure = action.payload;
    },
    clearProcedureError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchProcedures
      .addCase(fetchProcedures.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProcedures.fulfilled, (state, action) => {
        state.isLoading = false;
        state.procedures = action.payload;
      })
      .addCase(fetchProcedures.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // fetchProcedureById
      .addCase(fetchProcedureById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProcedureById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedProcedure = action.payload;
      })
      .addCase(fetchProcedureById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // recordProcedure
      .addCase(recordProcedure.pending, (state) => {
        state.isSaving = true;
        state.error = null;
      })
      .addCase(recordProcedure.fulfilled, (state, action) => {
        state.isSaving = false;
        state.procedures.unshift(action.payload);
        state.selectedProcedure = action.payload;
      })
      .addCase(recordProcedure.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload as string;
      });
  },
});

export const { setSelectedProcedure, clearProcedureError } = proceduresSlice.actions;
export default proceduresSlice.reducer;
