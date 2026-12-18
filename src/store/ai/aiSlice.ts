import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { aiExtractionApi, AICommitPayload } from '../../api/physician/aiExtractionApi';
import { AIExtractionResult, ExtractedMedication, ExtractedVital } from '../../api/mock/mockData';

interface AIState {
  currentExtraction: AIExtractionResult | null;
  isLoading: boolean;
  error: string | null;
  isCommitted: boolean;
  committedNoteId: string | null;
}

const initialState: AIState = {
  currentExtraction: null,
  isLoading: false,
  error: null,
  isCommitted: false,
  committedNoteId: null,
};

export const extractDocumentThunk = createAsyncThunk(
  'ai/extractDocument',
  async (documentId: string, { rejectWithValue }) => {
    try {
      const data = await aiExtractionApi.extractDocument(documentId);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'AI document extraction failed');
    }
  }
);

export const verifyAndCommitThunk = createAsyncThunk(
  'ai/verifyAndCommit',
  async (payload: AICommitPayload, { rejectWithValue }) => {
    try {
      const res = await aiExtractionApi.verifyAndCommit(payload);
      return res;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Verification and EHR commit failed');
    }
  }
);

const aiSlice = createSlice({
  name: 'ai',
  initialState,
  reducers: {
    clearAIState: (state) => {
      state.currentExtraction = null;
      state.isLoading = false;
      state.error = null;
      state.isCommitted = false;
      state.committedNoteId = null;
    },
    updateSummary: (state, action: PayloadAction<string>) => {
      if (state.currentExtraction) {
        state.currentExtraction.summary = action.payload;
      }
    },
    removeDiagnosis: (state, action: PayloadAction<number>) => {
      if (state.currentExtraction) {
        state.currentExtraction.diagnoses.splice(action.payload, 1);
      }
    },
    addDiagnosis: (state, action: PayloadAction<string>) => {
      if (state.currentExtraction) {
        state.currentExtraction.diagnoses.push(action.payload);
      }
    },
    removeMedication: (state, action: PayloadAction<number>) => {
      if (state.currentExtraction) {
        state.currentExtraction.medications.splice(action.payload, 1);
      }
    },
    updateVital: (
      state,
      action: PayloadAction<{ index: number; value: string }>
    ) => {
      if (state.currentExtraction && state.currentExtraction.vitals[action.payload.index]) {
        state.currentExtraction.vitals[action.payload.index].value = action.payload.value;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // extractDocumentThunk
      .addCase(extractDocumentThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.isCommitted = false;
      })
      .addCase(extractDocumentThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentExtraction = action.payload;
      })
      .addCase(extractDocumentThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) || 'AI extraction failed';
      })
      // verifyAndCommitThunk
      .addCase(verifyAndCommitThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(verifyAndCommitThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isCommitted = true;
        state.committedNoteId = action.payload.noteId;
      })
      .addCase(verifyAndCommitThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) || 'Commit failed';
      });
  },
});

export const {
  clearAIState,
  updateSummary,
  removeDiagnosis,
  addDiagnosis,
  removeMedication,
  updateVital,
} = aiSlice.actions;

export default aiSlice.reducer;
