import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import {
  accessRequestsApi,
  CreateAccessRequestPayload,
  AccessRequestSummary,
  AccessRequestDetailResponse,
} from '../../api/physician/accessRequestsApi';
import {
  AccessRequestItem,
  MOCK_ACCESS_REQUESTS,
} from '../../api/mock/mockData';

export type AccessFilterType = 'ALL' | 'PENDING' | 'APPROVED' | 'HISTORY';

export interface AccessRequestState {
  requests: AccessRequestItem[];
  selectedRequest: AccessRequestDetailResponse | null;
  summary: AccessRequestSummary;
  activeFilter: AccessFilterType;
  searchQuery: string;
  loading: boolean;
  submitting: boolean;
  cancelling: boolean;
  error: string | null;
  successMessage: string | null;
}

const computeSummary = (items: AccessRequestItem[]): AccessRequestSummary => {
  return {
    total: items.length,
    pending: items.filter((r) => r.status === 'PENDING').length,
    approved: items.filter((r) => r.status === 'APPROVED').length,
    history: items.filter((r) =>
      ['DENIED', 'EXPIRED', 'CANCELLED', 'REVOKED'].includes(r.status)
    ).length,
  };
};

const initialState: AccessRequestState = {
  requests: MOCK_ACCESS_REQUESTS,
  selectedRequest: null,
  summary: computeSummary(MOCK_ACCESS_REQUESTS),
  activeFilter: 'ALL',
  searchQuery: '',
  loading: false,
  submitting: false,
  cancelling: false,
  error: null,
  successMessage: null,
};

// Async Thunks
export const fetchAccessRequests = createAsyncThunk(
  'accessRequest/fetchAccessRequests',
  async (
    params: { status?: string; search?: string; page?: number; limit?: number } | undefined = undefined,
    { rejectWithValue }
  ) => {
    try {
      const data = await accessRequestsApi.getAccessRequests(params);
      return data;
    } catch (err: any) {
      const msg = err.response?.data?.message || err.message || 'Failed to fetch access requests';
      return rejectWithValue(msg);
    }
  }
);

export const fetchAccessRequestDetails = createAsyncThunk(
  'accessRequest/fetchAccessRequestDetails',
  async (requestId: string, { rejectWithValue }) => {
    try {
      const data = await accessRequestsApi.getAccessRequestDetails(requestId);
      return data;
    } catch (err: any) {
      const msg = err.response?.data?.message || err.message || 'Failed to fetch request details';
      return rejectWithValue(msg);
    }
  }
);

export const submitAccessRequest = createAsyncThunk(
  'accessRequest/submitAccessRequest',
  async (payload: CreateAccessRequestPayload, { rejectWithValue }) => {
    try {
      const data = await accessRequestsApi.createAccessRequest(payload);
      return { data, payload };
    } catch (err: any) {
      const msg = err.response?.data?.message || err.message || 'Failed to submit access request';
      return rejectWithValue(msg);
    }
  }
);

export const cancelAccessRequestAction = createAsyncThunk(
  'accessRequest/cancelAccessRequest',
  async (requestId: string, { rejectWithValue }) => {
    try {
      const data = await accessRequestsApi.cancelAccessRequest(requestId);
      return { requestId, data };
    } catch (err: any) {
      const msg = err.response?.data?.message || err.message || 'Failed to cancel access request';
      return rejectWithValue(msg);
    }
  }
);

export const accessRequestSlice = createSlice({
  name: 'accessRequest',
  initialState,
  reducers: {
    setActiveFilter: (state, action: PayloadAction<AccessFilterType>) => {
      state.activeFilter = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    clearSelectedRequest: (state) => {
      state.selectedRequest = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearSuccessMessage: (state) => {
      state.successMessage = null;
    },
    // Optimistic / local manual add fallback
    addLocalRequest: (state, action: PayloadAction<AccessRequestItem>) => {
      state.requests.unshift(action.payload);
      state.summary = computeSummary(state.requests);
    },
  },
  extraReducers: (builder) => {
    // Fetch Requests List
    builder.addCase(fetchAccessRequests.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchAccessRequests.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload?.requests) {
        state.requests = action.payload.requests;
        state.summary = action.payload.summary || computeSummary(action.payload.requests);
      }
    });
    builder.addCase(fetchAccessRequests.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Fetch Details
    builder.addCase(fetchAccessRequestDetails.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchAccessRequestDetails.fulfilled, (state, action) => {
      state.loading = false;
      state.selectedRequest = action.payload;
    });
    builder.addCase(fetchAccessRequestDetails.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Submit Request
    builder.addCase(submitAccessRequest.pending, (state) => {
      state.submitting = true;
      state.error = null;
      state.successMessage = null;
    });
    builder.addCase(submitAccessRequest.fulfilled, (state, action) => {
      state.submitting = false;
      const { data, payload } = action.payload;
      state.successMessage = 'Access request dispatched successfully';

      // Insert new request item into active list
      const newItem: AccessRequestItem = {
        id: data.request_id || `REQ-2026-${Date.now().toString().slice(-4)}`,
        patientId: payload.patient_id,
        patientName: 'Priya Sharma', // default or resolved
        patientAge: 32,
        patientGender: 'Female',
        sourceDoctorId: payload.source_doctor_id || 'DOC-9921',
        sourceDoctorName: payload.source_doctor_name,
        sourceDoctorSpecialty: payload.source_doctor_specialty || 'Cardiologist',
        sourceDoctorClinic: payload.source_doctor_clinic || 'Sharma Heart Care Clinic',
        requestingDoctorId: 'DOC-10294',
        requestingDoctorName: 'Dr. Mohammed Kaif',
        recordCategories: payload.record_categories,
        dateFrom: payload.date_from,
        dateTo: payload.date_to,
        purpose: payload.purpose,
        expiryDays: payload.expiry_days,
        expiresAt: new Date(Date.now() + payload.expiry_days * 86400000).toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        expiresInText: `Expires in ${payload.expiry_days} days`,
        status: 'PENDING',
        requestedAt: new Date().toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        timeline: [
          {
            step: 'REQUEST_DISPATCHED',
            title: 'Access Request Dispatched',
            timestamp: 'Just now',
            status: 'COMPLETED',
            description: `Dispatched to ${payload.source_doctor_name} and patient for consent verification.`,
          },
          {
            step: 'AWAITING_CONSENT',
            title: 'Awaiting Patient Consent',
            timestamp: null,
            status: 'ACTIVE',
            description: 'Notification dispatched to patient. Valid for ' + payload.expiry_days + ' days.',
          },
          {
            step: 'DECISION_RECORDED',
            title: 'Decision Recorded',
            timestamp: null,
            status: 'PENDING',
          },
          {
            step: 'RECORD_ACCESS',
            title: 'Start Viewing Records',
            timestamp: null,
            status: 'PENDING',
          },
        ],
      };

      state.requests.unshift(newItem);
      state.summary = computeSummary(state.requests);
    });
    builder.addCase(submitAccessRequest.rejected, (state, action) => {
      state.submitting = false;
      state.error = action.payload as string;
    });

    // Cancel Request
    builder.addCase(cancelAccessRequestAction.pending, (state) => {
      state.cancelling = true;
      state.error = null;
    });
    builder.addCase(cancelAccessRequestAction.fulfilled, (state, action) => {
      state.cancelling = false;
      const { requestId } = action.payload;
      state.requests = state.requests.map((r) =>
        r.id === requestId ? { ...r, status: 'CANCELLED' as const, expiresInText: 'Cancelled by you' } : r
      );
      if (state.selectedRequest && state.selectedRequest.request_id === requestId) {
        state.selectedRequest.status = 'CANCELLED';
      }
      state.summary = computeSummary(state.requests);
      state.successMessage = 'Access request cancelled successfully';
    });
    builder.addCase(cancelAccessRequestAction.rejected, (state, action) => {
      state.cancelling = false;
      state.error = action.payload as string;
    });
  },
});

export const {
  setActiveFilter,
  setSearchQuery,
  clearSelectedRequest,
  clearError,
  clearSuccessMessage,
  addLocalRequest,
} = accessRequestSlice.actions;

export default accessRequestSlice.reducer;
