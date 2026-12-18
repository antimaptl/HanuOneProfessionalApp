import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  prescriptionsApi,
  PrescriptionRecord,
  SavePrescriptionPayload,
  FinalizeEpisodePayload,
} from '../../api/physician/prescriptionsApi';
import { teleconsultApi, TeleconsultQueueItem } from '../../api/physician/teleconsultApi';
import { MedicationMasterItem } from '../../api/mock/mockData';

interface PrescriptionState {
  currentPrescription: PrescriptionRecord | null;
  medicationSearchResults: MedicationMasterItem[];
  teleconsultQueue: TeleconsultQueueItem[];
  activeTeleconsultSession: TeleconsultQueueItem | null;
  isSearchingMeds: boolean;
  isSavingRx: boolean;
  isFinalizing: boolean;
  isLoadingQueue: boolean;
  error: string | null;
  finalizedEncounter: any | null;
}

const initialState: PrescriptionState = {
  currentPrescription: null,
  medicationSearchResults: [],
  teleconsultQueue: [],
  activeTeleconsultSession: null,
  isSearchingMeds: false,
  isSavingRx: false,
  isFinalizing: false,
  isLoadingQueue: false,
  error: null,
  finalizedEncounter: null,
};

export const searchMedications = createAsyncThunk(
  'prescription/searchMedications',
  async (query: string, { rejectWithValue }) => {
    try {
      const results = await prescriptionsApi.searchMedications(query);
      return results;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to search medications');
    }
  }
);

export const savePrescription = createAsyncThunk(
  'prescription/savePrescription',
  async (
    { episodeId, payload }: { episodeId: string; payload: SavePrescriptionPayload },
    { rejectWithValue }
  ) => {
    try {
      const rx = await prescriptionsApi.savePrescription(episodeId, payload);
      return rx;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to save prescription');
    }
  }
);

export const fetchPrescription = createAsyncThunk(
  'prescription/fetchPrescription',
  async (episodeId: string, { rejectWithValue }) => {
    try {
      const rx = await prescriptionsApi.getPrescriptionByEpisode(episodeId);
      return rx;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to load prescription');
    }
  }
);

export const finalizeEpisode = createAsyncThunk(
  'prescription/finalizeEpisode',
  async (
    { episodeId, payload }: { episodeId: string; payload: FinalizeEpisodePayload },
    { rejectWithValue }
  ) => {
    try {
      const result = await prescriptionsApi.finalizeEpisode(episodeId, payload);
      return result;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to finalize encounter');
    }
  }
);

export const fetchTeleconsultQueue = createAsyncThunk(
  'prescription/fetchTeleconsultQueue',
  async (_, { rejectWithValue }) => {
    try {
      const queue = await teleconsultApi.getQueue();
      return queue;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch teleconsult queue');
    }
  }
);

export const startTeleconsultCall = createAsyncThunk(
  'prescription/startTeleconsultCall',
  async (sessionId: string, { rejectWithValue }) => {
    try {
      const result = await teleconsultApi.startCall(sessionId);
      return { sessionId, ...result };
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to start teleconsult call');
    }
  }
);

export const endTeleconsultCall = createAsyncThunk(
  'prescription/endTeleconsultCall',
  async ({ sessionId, notes }: { sessionId: string; notes?: string }, { rejectWithValue }) => {
    try {
      const result = await teleconsultApi.endCall(sessionId, notes);
      return { sessionId, ...result };
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to end teleconsult call');
    }
  }
);

export const prescriptionSlice = createSlice({
  name: 'prescription',
  initialState,
  reducers: {
    clearMedSearchResults: (state) => {
      state.medicationSearchResults = [];
    },
    setActiveTeleconsultSession: (state, action) => {
      state.activeTeleconsultSession = action.payload;
    },
    resetPrescriptionState: (state) => {
      state.currentPrescription = null;
      state.finalizedEncounter = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Search meds
      .addCase(searchMedications.pending, (state) => {
        state.isSearchingMeds = true;
      })
      .addCase(searchMedications.fulfilled, (state, action) => {
        state.isSearchingMeds = false;
        state.medicationSearchResults = action.payload;
      })
      .addCase(searchMedications.rejected, (state, action) => {
        state.isSearchingMeds = false;
        state.error = action.payload as string;
      })
      // Save prescription
      .addCase(savePrescription.pending, (state) => {
        state.isSavingRx = true;
      })
      .addCase(savePrescription.fulfilled, (state, action) => {
        state.isSavingRx = false;
        state.currentPrescription = action.payload;
      })
      .addCase(savePrescription.rejected, (state, action) => {
        state.isSavingRx = false;
        state.error = action.payload as string;
      })
      // Fetch prescription
      .addCase(fetchPrescription.fulfilled, (state, action) => {
        state.currentPrescription = action.payload;
      })
      // Finalize episode
      .addCase(finalizeEpisode.pending, (state) => {
        state.isFinalizing = true;
      })
      .addCase(finalizeEpisode.fulfilled, (state, action) => {
        state.isFinalizing = false;
        state.finalizedEncounter = action.payload;
        if (state.currentPrescription) {
          state.currentPrescription.status = 'FINALIZED';
          state.currentPrescription.signature_hash = action.payload.signature_hash;
          state.currentPrescription.pdf_url = action.payload.pdf_url;
        }
      })
      .addCase(finalizeEpisode.rejected, (state, action) => {
        state.isFinalizing = false;
        state.error = action.payload as string;
      })
      // Teleconsult queue
      .addCase(fetchTeleconsultQueue.pending, (state) => {
        state.isLoadingQueue = true;
      })
      .addCase(fetchTeleconsultQueue.fulfilled, (state, action) => {
        state.isLoadingQueue = false;
        state.teleconsultQueue = action.payload;
      })
      .addCase(fetchTeleconsultQueue.rejected, (state, action) => {
        state.isLoadingQueue = false;
        state.error = action.payload as string;
      })
      // Start call
      .addCase(startTeleconsultCall.fulfilled, (state, action) => {
        const item = state.teleconsultQueue.find((q) => q.session_id === action.payload.sessionId);
        if (item) {
          item.status = 'IN_CALL';
          state.activeTeleconsultSession = item;
        }
      })
      // End call
      .addCase(endTeleconsultCall.fulfilled, (state, action) => {
        const item = state.teleconsultQueue.find((q) => q.session_id === action.payload.sessionId);
        if (item) {
          item.status = 'COMPLETED';
        }
        state.activeTeleconsultSession = null;
      });
  },
});

export const { clearMedSearchResults, setActiveTeleconsultSession, resetPrescriptionState } = prescriptionSlice.actions;
export default prescriptionSlice.reducer;
