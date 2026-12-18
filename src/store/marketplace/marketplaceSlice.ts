import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { servicesApi } from '../../api/professionalServices/servicesApi';
import { participationApi } from '../../api/professionalServices/participationApi';
import { assignmentsApi } from '../../api/professionalServices/assignmentsApi';
import {
  MarketplaceService,
  ServiceParticipation,
  MarketplaceAssignment,
} from '../../api/mock/mockData';

interface MarketplaceState {
  services: MarketplaceService[];
  participations: ServiceParticipation[];
  assignments: MarketplaceAssignment[];
  selectedAssignment: MarketplaceAssignment | null;
  isLoading: boolean;
  error: string | null;
  actionSuccessMessage: string | null;
}

const initialState: MarketplaceState = {
  services: [],
  participations: [],
  assignments: [],
  selectedAssignment: null,
  isLoading: false,
  error: null,
  actionSuccessMessage: null,
};

export const fetchMarketplaceServices = createAsyncThunk(
  'marketplace/fetchServices',
  async (_, { rejectWithValue }) => {
    try {
      const data = await servicesApi.getServices();
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch services');
    }
  }
);

export const applyMarketplaceService = createAsyncThunk(
  'marketplace/applyService',
  async (
    { serviceId, summary }: { serviceId: string; summary?: string },
    { rejectWithValue }
  ) => {
    try {
      const data = await servicesApi.applyForService(serviceId, summary);
      return { ...data, serviceId };
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to apply for service');
    }
  }
);

export const fetchMyParticipations = createAsyncThunk(
  'marketplace/fetchParticipations',
  async (_, { rejectWithValue }) => {
    try {
      const data = await participationApi.getMyParticipations();
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch participations');
    }
  }
);

export const updateMyParticipation = createAsyncThunk(
  'marketplace/updateParticipation',
  async (
    { id, updates }: { id: string; updates: Partial<ServiceParticipation> },
    { rejectWithValue }
  ) => {
    try {
      const data = await participationApi.updateParticipation(id, updates);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to update participation');
    }
  }
);

export const fetchAssignments = createAsyncThunk(
  'marketplace/fetchAssignments',
  async (status: string | undefined, { rejectWithValue }) => {
    try {
      const data = await assignmentsApi.getAssignments(status);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch assignments');
    }
  }
);

export const acceptAssignmentThunk = createAsyncThunk(
  'marketplace/acceptAssignment',
  async (assignmentId: string, { rejectWithValue }) => {
    try {
      const res = await assignmentsApi.acceptAssignment(assignmentId);
      return res.assignment;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to accept assignment');
    }
  }
);

export const declineAssignmentThunk = createAsyncThunk(
  'marketplace/declineAssignment',
  async (
    { assignmentId, reason }: { assignmentId: string; reason?: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await assignmentsApi.declineAssignment(assignmentId, reason);
      return res.assignment;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to decline assignment');
    }
  }
);

export const completeAssignmentThunk = createAsyncThunk(
  'marketplace/completeAssignment',
  async (
    { assignmentId, notes }: { assignmentId: string; notes?: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await assignmentsApi.completeAssignment(assignmentId, notes);
      return res.assignment;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to complete assignment');
    }
  }
);

const marketplaceSlice = createSlice({
  name: 'marketplace',
  initialState,
  reducers: {
    selectAssignment: (state, action: PayloadAction<MarketplaceAssignment | null>) => {
      state.selectedAssignment = action.payload;
    },
    clearActionMessage: (state) => {
      state.actionSuccessMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchMarketplaceServices
      .addCase(fetchMarketplaceServices.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMarketplaceServices.fulfilled, (state, action) => {
        state.isLoading = false;
        state.services = action.payload;
      })
      .addCase(fetchMarketplaceServices.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) || 'Failed to fetch services';
      })
      // applyMarketplaceService
      .addCase(applyMarketplaceService.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(applyMarketplaceService.fulfilled, (state, action) => {
        state.isLoading = false;
        state.actionSuccessMessage = 'Application approved and activated!';
        const s = state.services.find((srv) => srv.id === action.payload.serviceId);
        if (s) {
          s.is_enrolled = true;
          s.enrollment_status = 'ACTIVE';
        }
      })
      .addCase(applyMarketplaceService.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) || 'Application failed';
      })
      // fetchMyParticipations
      .addCase(fetchMyParticipations.fulfilled, (state, action) => {
        state.participations = action.payload;
      })
      // updateMyParticipation
      .addCase(updateMyParticipation.fulfilled, (state, action) => {
        const index = state.participations.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) {
          state.participations[index] = action.payload;
        }
        state.actionSuccessMessage = 'Participation settings updated';
      })
      // fetchAssignments
      .addCase(fetchAssignments.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchAssignments.fulfilled, (state, action) => {
        state.isLoading = false;
        state.assignments = action.payload;
      })
      .addCase(fetchAssignments.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) || 'Failed to fetch assignments';
      })
      // acceptAssignmentThunk
      .addCase(acceptAssignmentThunk.fulfilled, (state, action) => {
        const index = state.assignments.findIndex((a) => a.id === action.payload.id);
        if (index !== -1) {
          state.assignments[index] = action.payload;
        }
        state.selectedAssignment = action.payload;
        state.actionSuccessMessage = 'Assignment accepted!';
      })
      // declineAssignmentThunk
      .addCase(declineAssignmentThunk.fulfilled, (state, action) => {
        const index = state.assignments.findIndex((a) => a.id === action.payload.id);
        if (index !== -1) {
          state.assignments[index] = action.payload;
        }
        state.selectedAssignment = null;
        state.actionSuccessMessage = 'Assignment declined';
      })
      // completeAssignmentThunk
      .addCase(completeAssignmentThunk.fulfilled, (state, action) => {
        const index = state.assignments.findIndex((a) => a.id === action.payload.id);
        if (index !== -1) {
          state.assignments[index] = action.payload;
        }
        state.selectedAssignment = action.payload;
        state.actionSuccessMessage = 'Assignment completed and fee credited!';
      });
  },
});

export const { selectAssignment, clearActionMessage } = marketplaceSlice.actions;

export default marketplaceSlice.reducer;
