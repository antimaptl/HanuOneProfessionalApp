import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import {
  admissionsApi,
  CreateAdmissionPayload,
  AdmissionsFilterParams,
} from '../../api/physician/admissionsApi';
import { InpatientAdmissionItem } from '../../api/mock/mockData';

export interface AdmissionState {
  admissions: InpatientAdmissionItem[];
  selectedAdmission: InpatientAdmissionItem | null;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
}

const initialState: AdmissionState = {
  admissions: [],
  selectedAdmission: null,
  isLoading: false,
  isSaving: false,
  error: null,
};

export const fetchAdmissions = createAsyncThunk(
  'admission/fetchAdmissions',
  async (params: AdmissionsFilterParams | undefined, { rejectWithValue }) => {
    try {
      const res = await admissionsApi.getAdmissions(params);
      return res.admissions;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch admissions');
    }
  }
);

export const fetchAdmissionById = createAsyncThunk(
  'admission/fetchAdmissionById',
  async (id: string, { rejectWithValue }) => {
    try {
      const admission = await admissionsApi.getAdmissionById(id);
      return admission;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch admission details');
    }
  }
);

export const createInpatientAdmission = createAsyncThunk(
  'admission/createInpatientAdmission',
  async (payload: CreateAdmissionPayload, { rejectWithValue }) => {
    try {
      const admission = await admissionsApi.createAdmission(payload);
      return admission;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to create admission');
    }
  }
);

export const updateInpatientAdmission = createAsyncThunk(
  'admission/updateInpatientAdmission',
  async ({ id, payload }: { id: string; payload: Partial<InpatientAdmissionItem> }, { rejectWithValue }) => {
    try {
      const admission = await admissionsApi.updateAdmission(id, payload);
      return admission;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to update admission');
    }
  }
);

export const admissionSlice = createSlice({
  name: 'admission',
  initialState,
  reducers: {
    clearSelectedAdmission: (state) => {
      state.selectedAdmission = null;
    },
    clearAdmissionsError: (state) => {
      state.error = null;
    },
    resetState: (state) => {
      state.admissions = [];
      state.selectedAdmission = null;
      state.isLoading = false;
      state.isSaving = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // fetchAdmissions
    builder
      .addCase(fetchAdmissions.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAdmissions.fulfilled, (state, action: PayloadAction<InpatientAdmissionItem[]>) => {
        state.isLoading = false;
        state.admissions = action.payload;
      })
      .addCase(fetchAdmissions.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // fetchAdmissionById
    builder
      .addCase(fetchAdmissionById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAdmissionById.fulfilled, (state, action: PayloadAction<InpatientAdmissionItem>) => {
        state.isLoading = false;
        state.selectedAdmission = action.payload;
      })
      .addCase(fetchAdmissionById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // createInpatientAdmission
    builder
      .addCase(createInpatientAdmission.pending, (state) => {
        state.isSaving = true;
        state.error = null;
      })
      .addCase(createInpatientAdmission.fulfilled, (state, action: PayloadAction<InpatientAdmissionItem>) => {
        state.isSaving = false;
        state.admissions.unshift(action.payload);
        state.selectedAdmission = action.payload;
      })
      .addCase(createInpatientAdmission.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload as string;
      });

    // updateInpatientAdmission
    builder
      .addCase(updateInpatientAdmission.pending, (state) => {
        state.isSaving = true;
        state.error = null;
      })
      .addCase(updateInpatientAdmission.fulfilled, (state, action: PayloadAction<InpatientAdmissionItem>) => {
        state.isSaving = false;
        state.selectedAdmission = action.payload;
        const idx = state.admissions.findIndex((a) => a.id === action.payload.id);
        if (idx >= 0) {
          state.admissions[idx] = action.payload;
        }
      })
      .addCase(updateInpatientAdmission.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearSelectedAdmission, clearAdmissionsError, resetState } = admissionSlice.actions;
export default admissionSlice.reducer;
