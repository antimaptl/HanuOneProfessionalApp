import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import {
  episodesApi,
  EpisodeDetail,
  CreateEpisodePayload,
  EpisodeVitalsPayload,
  EpisodeDiagnosisPayload,
  ICD10Item,
} from '../../api/physician/episodesApi';

interface ConsultationState {
  activeEpisode: EpisodeDetail | null;
  loading: boolean;
  savingDraft: boolean;
  savingVitals: boolean;
  savingDiagnoses: boolean;
  searchingICD: boolean;
  icd10Results: ICD10Item[];
  error: string | null;
  lastSavedAt: string | null;
}

const initialState: ConsultationState = {
  activeEpisode: null,
  loading: false,
  savingDraft: false,
  savingVitals: false,
  savingDiagnoses: false,
  searchingICD: false,
  icd10Results: [],
  error: null,
  lastSavedAt: null,
};

export const startEpisode = createAsyncThunk(
  'consultation/startEpisode',
  async (payload: CreateEpisodePayload, { rejectWithValue }) => {
    try {
      const episode = await episodesApi.createEpisode(payload);
      return episode;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to start care episode');
    }
  }
);

export const fetchEpisodeDetails = createAsyncThunk(
  'consultation/fetchEpisodeDetails',
  async (episodeId: string, { rejectWithValue }) => {
    try {
      const episode = await episodesApi.getEpisodeDetails(episodeId);
      return episode;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to load episode details');
    }
  }
);

export const saveOpdDraft = createAsyncThunk(
  'consultation/saveOpdDraft',
  async (
    { episodeId, payload }: { episodeId: string; payload: { notes?: string; duration_minutes?: number } },
    { rejectWithValue }
  ) => {
    try {
      const result = await episodesApi.updateOpdDraft(episodeId, payload);
      return result;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to save OPD draft');
    }
  }
);

export const saveVitalsAndExamination = createAsyncThunk(
  'consultation/saveVitals',
  async (
    { episodeId, payload }: { episodeId: string; payload: EpisodeVitalsPayload },
    { rejectWithValue }
  ) => {
    try {
      const result = await episodesApi.saveEpisodeVitals(episodeId, payload);
      return { result, payload };
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to save vitals & examination');
    }
  }
);

export const saveDiagnosesAndPlan = createAsyncThunk(
  'consultation/saveDiagnoses',
  async (
    { episodeId, payload }: { episodeId: string; payload: EpisodeDiagnosisPayload },
    { rejectWithValue }
  ) => {
    try {
      const result = await episodesApi.saveEpisodeDiagnoses(episodeId, payload);
      return { result, payload };
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to save diagnosis & treatment plan');
    }
  }
);

export const searchICD10 = createAsyncThunk(
  'consultation/searchICD10',
  async (query: string, { rejectWithValue }) => {
    try {
      const results = await episodesApi.searchDiagnoses(query);
      return results;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to search ICD-10 codes');
    }
  }
);

export const consultationSlice = createSlice({
  name: 'consultation',
  initialState,
  reducers: {
    setActiveEpisode: (state, action: PayloadAction<EpisodeDetail | null>) => {
      state.activeEpisode = action.payload;
    },
    clearConsultationError: (state) => {
      state.error = null;
    },
    resetConsultation: (state) => {
      state.activeEpisode = null;
      state.loading = false;
      state.savingDraft = false;
      state.savingVitals = false;
      state.savingDiagnoses = false;
      state.searchingICD = false;
      state.icd10Results = [];
      state.error = null;
      state.lastSavedAt = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Start Episode
      .addCase(startEpisode.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(startEpisode.fulfilled, (state, action: PayloadAction<EpisodeDetail>) => {
        state.loading = false;
        state.activeEpisode = action.payload;
        state.lastSavedAt = new Date().toLocaleTimeString();
      })
      .addCase(startEpisode.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch Episode Details
      .addCase(fetchEpisodeDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEpisodeDetails.fulfilled, (state, action: PayloadAction<EpisodeDetail>) => {
        state.loading = false;
        state.activeEpisode = action.payload;
        state.lastSavedAt = action.payload.last_saved_at || new Date().toLocaleTimeString();
      })
      .addCase(fetchEpisodeDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Save Draft
      .addCase(saveOpdDraft.pending, (state) => {
        state.savingDraft = true;
      })
      .addCase(saveOpdDraft.fulfilled, (state, action) => {
        state.savingDraft = false;
        state.lastSavedAt = new Date().toLocaleTimeString();
      })
      .addCase(saveOpdDraft.rejected, (state, action) => {
        state.savingDraft = false;
        state.error = action.payload as string;
      })
      // Save Vitals
      .addCase(saveVitalsAndExamination.pending, (state) => {
        state.savingVitals = true;
      })
      .addCase(saveVitalsAndExamination.fulfilled, (state, action) => {
        state.savingVitals = false;
        state.lastSavedAt = new Date().toLocaleTimeString();
        if (state.activeEpisode) {
          state.activeEpisode.draft_data = {
            ...(state.activeEpisode.draft_data || {}),
            complaints: action.payload.payload.complaints,
            vitals: action.payload.payload.vitals,
            systemic_examination: action.payload.payload.systemic_examination,
          };
        }
      })
      .addCase(saveVitalsAndExamination.rejected, (state, action) => {
        state.savingVitals = false;
        state.error = action.payload as string;
      })
      // Save Diagnoses
      .addCase(saveDiagnosesAndPlan.pending, (state) => {
        state.savingDiagnoses = true;
      })
      .addCase(saveDiagnosesAndPlan.fulfilled, (state, action) => {
        state.savingDiagnoses = false;
        state.lastSavedAt = new Date().toLocaleTimeString();
        if (state.activeEpisode) {
          state.activeEpisode.draft_data = {
            ...(state.activeEpisode.draft_data || {}),
            diagnoses: [
              action.payload.payload.primary_diagnosis,
              ...(action.payload.payload.secondary_diagnoses || []),
            ],
            clinical_notes: action.payload.payload.clinical_notes,
            treatment_plan: action.payload.payload.treatment_plan,
            lifestyle_advice: action.payload.payload.lifestyle_advice,
            follow_up_days: action.payload.payload.follow_up_days,
          };
        }
      })
      .addCase(saveDiagnosesAndPlan.rejected, (state, action) => {
        state.savingDiagnoses = false;
        state.error = action.payload as string;
      })
      // Search ICD-10
      .addCase(searchICD10.pending, (state) => {
        state.searchingICD = true;
      })
      .addCase(searchICD10.fulfilled, (state, action: PayloadAction<ICD10Item[]>) => {
        state.searchingICD = false;
        state.icd10Results = action.payload;
      })
      .addCase(searchICD10.rejected, (state) => {
        state.searchingICD = false;
      });
  },
});

export const { setActiveEpisode, clearConsultationError, resetConsultation } = consultationSlice.actions;
export default consultationSlice.reducer;
