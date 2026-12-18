import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  documentsApi,
  UploadDocumentPayload,
} from '../../api/physician/documentsApi';
import { PatientDocumentItem } from '../../api/mock/mockData';

interface DocumentsState {
  documents: PatientDocumentItem[];
  selectedDocument: PatientDocumentItem | null;
  activeShareLink: { share_url: string; expires_at: string } | null;
  isLoading: boolean;
  isUploading: boolean;
  isSharing: boolean;
  error: string | null;
}

const initialState: DocumentsState = {
  documents: [],
  selectedDocument: null,
  activeShareLink: null,
  isLoading: false,
  isUploading: false,
  isSharing: false,
  error: null,
};

export const fetchDocumentsByPatient = createAsyncThunk(
  'documents/fetchDocumentsByPatient',
  async (patientId: string, { rejectWithValue }) => {
    try {
      const docs = await documentsApi.getDocumentsByPatient(patientId);
      return docs;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch patient documents');
    }
  }
);

export const fetchDocumentById = createAsyncThunk(
  'documents/fetchDocumentById',
  async (docId: string, { rejectWithValue }) => {
    try {
      const doc = await documentsApi.getDocumentById(docId);
      return doc;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch document');
    }
  }
);

export const uploadClinicalDocument = createAsyncThunk(
  'documents/uploadClinicalDocument',
  async (payload: UploadDocumentPayload, { rejectWithValue }) => {
    try {
      const doc = await documentsApi.uploadDocument(payload);
      return doc;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to upload document');
    }
  }
);

export const generateDocumentShareLink = createAsyncThunk(
  'documents/generateDocumentShareLink',
  async (
    { docId, durationMinutes }: { docId: string; durationMinutes?: number },
    { rejectWithValue }
  ) => {
    try {
      const result = await documentsApi.generateShareLink(docId, durationMinutes);
      return result;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to generate share link');
    }
  }
);

export const deleteClinicalDocument = createAsyncThunk(
  'documents/deleteClinicalDocument',
  async (docId: string, { rejectWithValue }) => {
    try {
      const result = await documentsApi.deleteDocument(docId);
      return result;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to delete document');
    }
  }
);

export const documentsSlice = createSlice({
  name: 'documents',
  initialState,
  reducers: {
    setSelectedDocument: (state, action) => {
      state.selectedDocument = action.payload;
    },
    clearSelectedDocument: (state) => {
      state.selectedDocument = null;
      state.activeShareLink = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch documents
      .addCase(fetchDocumentsByPatient.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchDocumentsByPatient.fulfilled, (state, action) => {
        state.isLoading = false;
        state.documents = action.payload;
      })
      .addCase(fetchDocumentsByPatient.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch doc by id
      .addCase(fetchDocumentById.fulfilled, (state, action) => {
        state.selectedDocument = action.payload;
      })
      // Upload
      .addCase(uploadClinicalDocument.pending, (state) => {
        state.isUploading = true;
      })
      .addCase(uploadClinicalDocument.fulfilled, (state, action) => {
        state.isUploading = false;
        state.documents.unshift(action.payload);
        state.selectedDocument = action.payload;
      })
      .addCase(uploadClinicalDocument.rejected, (state, action) => {
        state.isUploading = false;
        state.error = action.payload as string;
      })
      // Share link
      .addCase(generateDocumentShareLink.pending, (state) => {
        state.isSharing = true;
      })
      .addCase(generateDocumentShareLink.fulfilled, (state, action) => {
        state.isSharing = false;
        state.activeShareLink = action.payload;
      })
      .addCase(generateDocumentShareLink.rejected, (state, action) => {
        state.isSharing = false;
        state.error = action.payload as string;
      })
      // Delete
      .addCase(deleteClinicalDocument.fulfilled, (state, action) => {
        state.documents = state.documents.filter((d) => d.document_id !== action.payload.document_id);
        if (state.selectedDocument?.document_id === action.payload.document_id) {
          state.selectedDocument = null;
        }
      });
  },
});

export const { setSelectedDocument, clearSelectedDocument } = documentsSlice.actions;
export default documentsSlice.reducer;
