import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  clinicalNotesApi,
  CreateClinicalNotePayload,
  AmendClinicalNotePayload,
} from '../../api/physician/clinicalNotesApi';
import { ClinicalNoteItem } from '../../api/mock/mockData';

interface ClinicalNotesState {
  notes: ClinicalNoteItem[];
  selectedNote: ClinicalNoteItem | null;
  isLoading: boolean;
  isSaving: boolean;
  isAmending: boolean;
  error: string | null;
}

const initialState: ClinicalNotesState = {
  notes: [],
  selectedNote: null,
  isLoading: false,
  isSaving: false,
  isAmending: false,
  error: null,
};

export const fetchNotesByPatient = createAsyncThunk(
  'clinicalNotes/fetchNotesByPatient',
  async (patientId: string, { rejectWithValue }) => {
    try {
      const notes = await clinicalNotesApi.getNotesByPatient(patientId);
      return notes;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch clinical notes');
    }
  }
);

export const fetchNoteById = createAsyncThunk(
  'clinicalNotes/fetchNoteById',
  async (noteId: string, { rejectWithValue }) => {
    try {
      const note = await clinicalNotesApi.getNoteById(noteId);
      return note;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch note details');
    }
  }
);

export const createClinicalNote = createAsyncThunk(
  'clinicalNotes/createClinicalNote',
  async (payload: CreateClinicalNotePayload, { rejectWithValue }) => {
    try {
      const newNote = await clinicalNotesApi.createNote(payload);
      return newNote;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to create clinical note');
    }
  }
);

export const amendClinicalNote = createAsyncThunk(
  'clinicalNotes/amendClinicalNote',
  async (
    { noteId, payload }: { noteId: string; payload: AmendClinicalNotePayload },
    { rejectWithValue }
  ) => {
    try {
      const updatedNote = await clinicalNotesApi.amendNote(noteId, payload);
      return updatedNote;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to amend clinical note');
    }
  }
);

export const clinicalNotesSlice = createSlice({
  name: 'clinicalNotes',
  initialState,
  reducers: {
    setSelectedNote: (state, action) => {
      state.selectedNote = action.payload;
    },
    clearSelectedNote: (state) => {
      state.selectedNote = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch notes
      .addCase(fetchNotesByPatient.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchNotesByPatient.fulfilled, (state, action) => {
        state.isLoading = false;
        state.notes = action.payload;
      })
      .addCase(fetchNotesByPatient.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch note by id
      .addCase(fetchNoteById.fulfilled, (state, action) => {
        state.selectedNote = action.payload;
      })
      // Create note
      .addCase(createClinicalNote.pending, (state) => {
        state.isSaving = true;
      })
      .addCase(createClinicalNote.fulfilled, (state, action) => {
        state.isSaving = false;
        state.notes.unshift(action.payload);
        state.selectedNote = action.payload;
      })
      .addCase(createClinicalNote.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload as string;
      })
      // Amend note
      .addCase(amendClinicalNote.pending, (state) => {
        state.isAmending = true;
      })
      .addCase(amendClinicalNote.fulfilled, (state, action) => {
        state.isAmending = false;
        const idx = state.notes.findIndex((n) => n.note_id === action.payload.note_id);
        if (idx >= 0) {
          state.notes[idx] = action.payload;
        }
        state.selectedNote = action.payload;
      })
      .addCase(amendClinicalNote.rejected, (state, action) => {
        state.isAmending = false;
        state.error = action.payload as string;
      });
  },
});

export const { setSelectedNote, clearSelectedNote } = clinicalNotesSlice.actions;
export default clinicalNotesSlice.reducer;
