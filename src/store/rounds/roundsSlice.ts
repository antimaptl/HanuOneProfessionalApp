import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import {
  roundsApi,
  CreateRoundPayload,
  RoundsFilterParams,
} from '../../api/physician/roundsApi';
import { InpatientRoundItem } from '../../api/mock/mockData';

interface RoundsState {
  rounds: InpatientRoundItem[];
  selectedRound: InpatientRoundItem | null;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
}

const initialState: RoundsState = {
  rounds: [],
  selectedRound: null,
  isLoading: false,
  isSaving: false,
  error: null,
};

export const fetchRounds = createAsyncThunk(
  'rounds/fetchRounds',
  async (params: RoundsFilterParams | undefined, { rejectWithValue }) => {
    try {
      const res = await roundsApi.getRounds(params);
      return res.rounds;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch inpatient rounds');
    }
  }
);

export const fetchRoundById = createAsyncThunk(
  'rounds/fetchRoundById',
  async (id: string, { rejectWithValue }) => {
    try {
      const round = await roundsApi.getRoundById(id);
      return round;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch round details');
    }
  }
);

export const createInpatientRound = createAsyncThunk(
  'rounds/createInpatientRound',
  async (payload: CreateRoundPayload, { rejectWithValue }) => {
    try {
      const round = await roundsApi.createRound(payload);
      return round;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to create inpatient round');
    }
  }
);

const roundsSlice = createSlice({
  name: 'rounds',
  initialState,
  reducers: {
    clearSelectedRound: (state) => {
      state.selectedRound = null;
    },
    clearRoundsError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // fetchRounds
    builder
      .addCase(fetchRounds.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRounds.fulfilled, (state, action: PayloadAction<InpatientRoundItem[]>) => {
        state.isLoading = false;
        state.rounds = action.payload;
      })
      .addCase(fetchRounds.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // fetchRoundById
    builder
      .addCase(fetchRoundById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRoundById.fulfilled, (state, action: PayloadAction<InpatientRoundItem>) => {
        state.isLoading = false;
        state.selectedRound = action.payload;
      })
      .addCase(fetchRoundById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // createInpatientRound
    builder
      .addCase(createInpatientRound.pending, (state) => {
        state.isSaving = true;
        state.error = null;
      })
      .addCase(createInpatientRound.fulfilled, (state, action: PayloadAction<InpatientRoundItem>) => {
        state.isSaving = false;
        state.rounds.unshift(action.payload);
        state.selectedRound = action.payload;
      })
      .addCase(createInpatientRound.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearSelectedRound, clearRoundsError } = roundsSlice.actions;
export default roundsSlice.reducer;
