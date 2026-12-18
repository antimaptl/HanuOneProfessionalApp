import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import {
  careTeamsApi,
  AssignTeamMemberPayload,
  CreateInstructionPayload,
} from '../../api/physician/careTeamsApi';
import {
  CareTeamMemberItem,
  CareTeamInstructionItem,
  StaffDirectoryItem,
} from '../../api/mock/mockData';

export interface CareTeamState {
  members: CareTeamMemberItem[];
  instructions: CareTeamInstructionItem[];
  staffDirectory: StaffDirectoryItem[];
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
}

const initialState: CareTeamState = {
  members: [],
  instructions: [],
  staffDirectory: [],
  isLoading: false,
  isSaving: false,
  error: null,
};

export const fetchCareTeam = createAsyncThunk(
  'careTeam/fetchCareTeam',
  async (admissionId: string | undefined, { rejectWithValue }) => {
    try {
      const res = await careTeamsApi.getCareTeam(admissionId ? { admission_id: admissionId } : undefined);
      return res.members;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch care team');
    }
  }
);

export const assignMember = createAsyncThunk(
  'careTeam/assignMember',
  async (payload: AssignTeamMemberPayload, { rejectWithValue }) => {
    try {
      const member = await careTeamsApi.assignCareTeamMember(payload);
      return member;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to assign team member');
    }
  }
);

export const removeMember = createAsyncThunk(
  'careTeam/removeMember',
  async (id: string, { rejectWithValue }) => {
    try {
      await careTeamsApi.removeCareTeamMember(id);
      return id;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to remove team member');
    }
  }
);

export const fetchStaffDirectory = createAsyncThunk(
  'careTeam/fetchStaffDirectory',
  async (_, { rejectWithValue }) => {
    try {
      const staff = await careTeamsApi.getStaffDirectory();
      return staff;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch staff directory');
    }
  }
);

export const fetchCareTeamInstructions = createAsyncThunk(
  'careTeam/fetchCareTeamInstructions',
  async (
    params: { admissionId?: string; category?: string } | undefined,
    { rejectWithValue }
  ) => {
    try {
      const res = await careTeamsApi.getInstructions({
        admission_id: params?.admissionId,
        category: params?.category,
      });
      return res.instructions;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch instructions');
    }
  }
);

export const createCareTeamInstruction = createAsyncThunk(
  'careTeam/createCareTeamInstruction',
  async (payload: CreateInstructionPayload, { rejectWithValue }) => {
    try {
      const instruction = await careTeamsApi.createInstruction(payload);
      return instruction;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to create instruction');
    }
  }
);

export const updateInstructionStatus = createAsyncThunk(
  'careTeam/updateInstructionStatus',
  async (
    { id, status }: { id: string; status: 'PENDING' | 'EXECUTED' | 'CANCELLED' },
    { rejectWithValue }
  ) => {
    try {
      const updated = await careTeamsApi.updateInstructionStatus(id, status);
      return updated;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to update instruction');
    }
  }
);

export const careTeamSlice = createSlice({
  name: 'careTeam',
  initialState,
  reducers: {
    clearCareTeamError: (state) => {
      state.error = null;
    },
    resetState: (state) => {
      state.members = [];
      state.instructions = [];
      state.staffDirectory = [];
      state.isLoading = false;
      state.isSaving = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // fetchCareTeam
    builder
      .addCase(fetchCareTeam.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCareTeam.fulfilled, (state, action: PayloadAction<CareTeamMemberItem[]>) => {
        state.isLoading = false;
        state.members = action.payload;
      })
      .addCase(fetchCareTeam.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // assignMember
    builder
      .addCase(assignMember.pending, (state) => {
        state.isSaving = true;
        state.error = null;
      })
      .addCase(assignMember.fulfilled, (state, action: PayloadAction<CareTeamMemberItem>) => {
        state.isSaving = false;
        state.members.unshift(action.payload);
      })
      .addCase(assignMember.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload as string;
      });

    // removeMember
    builder.addCase(removeMember.fulfilled, (state, action: PayloadAction<string>) => {
      state.members = state.members.filter((m) => m.id !== action.payload);
    });

    // fetchStaffDirectory
    builder
      .addCase(fetchStaffDirectory.fulfilled, (state, action: PayloadAction<StaffDirectoryItem[]>) => {
        state.staffDirectory = action.payload;
      });

    // fetchCareTeamInstructions
    builder
      .addCase(fetchCareTeamInstructions.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        fetchCareTeamInstructions.fulfilled,
        (state, action: PayloadAction<CareTeamInstructionItem[]>) => {
          state.isLoading = false;
          state.instructions = action.payload;
        }
      )
      .addCase(fetchCareTeamInstructions.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // createCareTeamInstruction
    builder
      .addCase(createCareTeamInstruction.pending, (state) => {
        state.isSaving = true;
        state.error = null;
      })
      .addCase(
        createCareTeamInstruction.fulfilled,
        (state, action: PayloadAction<CareTeamInstructionItem>) => {
          state.isSaving = false;
          state.instructions.unshift(action.payload);
        }
      )
      .addCase(createCareTeamInstruction.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload as string;
      });

    // updateInstructionStatus
    builder
      .addCase(
        updateInstructionStatus.fulfilled,
        (state, action: PayloadAction<CareTeamInstructionItem>) => {
          const idx = state.instructions.findIndex((i) => i.id === action.payload.id);
          if (idx >= 0) {
            state.instructions[idx] = action.payload;
          }
        }
      );
  },
});

export const { clearCareTeamError, resetState } = careTeamSlice.actions;
export default careTeamSlice.reducer;
