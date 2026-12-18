import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import {
  surgeriesApi,
  CreateSurgeryPayload,
  SurgeriesFilterParams,
} from '../../api/physician/surgeriesApi';
import { SurgeryRecordItem } from '../../api/mock/mockData';

interface SurgeriesState {
  surgeries: SurgeryRecordItem[];
  selectedSurgery: SurgeryRecordItem | null;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
}

const initialState: SurgeriesState = {
  surgeries: [],
  selectedSurgery: null,
  isLoading: false,
  isSaving: false,
  error: null,
};

export const fetchSurgeries = createAsyncThunk(
  'surgeries/fetchSurgeries',
  async (params: SurgeriesFilterParams | undefined, { rejectWithValue }) => {
    try {
      const res = await surgeriesApi.getSurgeries(params);
      return res.surgeries;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch surgeries');
    }
  }
);

export const fetchSurgeryById = createAsyncThunk(
  'surgeries/fetchSurgeryById',
  async (id: string, { rejectWithValue }) => {
    try {
      const surgery = await surgeriesApi.getSurgeryById(id);
      return surgery;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch surgery details');
    }
  }
);

export const recordSurgery = createAsyncThunk(
  'surgeries/recordSurgery',
  async (payload: CreateSurgeryPayload, { rejectWithValue }) => {
    try {
      const surgery = await surgeriesApi.createSurgery(payload);
      return surgery;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to record surgery');
    }
  }
);

export const surgeriesSlice = createSlice({
  name: 'surgeries',
  initialState,
  reducers: {
    setSelectedSurgery: (state, action: PayloadAction<SurgeryRecordItem | null>) => {
      state.selectedSurgery = action.payload;
    },
    clearSurgeryError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchSurgeries
      .addCase(fetchSurgeries.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchSurgeries.fulfilled, (state, action) => {
        state.isLoading = false;
        state.surgeries = action.payload;
      })
      .addCase(fetchSurgeries.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // fetchSurgeryById
      .addCase(fetchSurgeryById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchSurgeryById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedSurgery = action.payload;
      })
      .addCase(fetchSurgeryById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // recordSurgery
      .addCase(recordSurgery.pending, (state) => {
        state.isSaving = true;
        state.error = null;
      })
      .addCase(recordSurgery.fulfilled, (state, action) => {
        state.isSaving = false;
        state.surgeries.unshift(action.payload);
        state.selectedSurgery = action.payload;
      })
      .addCase(recordSurgery.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload as string;
      });
  },
});

export const { setSelectedSurgery, clearSurgeryError } = surgeriesSlice.actions;
export default surgeriesSlice.reducer;
