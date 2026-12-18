import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  MOCK_PATIENTS,
  MOCK_PATIENT_INVITATIONS,
  MOCK_CLINICAL_SUMMARIES,
  MOCK_TIMELINE_EVENTS,
  MOCK_FOLLOW_UPS,
  PatientInvitation,
  ClinicalSummary,
  TimelineEvent,
  FollowUpItem,
} from '../../api/mock/mockData';

export interface Patient {
  id: string;
  fullName: string;
  age: number;
  gender: string;
  mobile: string;
  email: string;
  dob: string;
  bloodGroup: string;
  allergies?: string;
  primaryDoctor?: string;
  firstVisit?: string;
  lastVisit?: string;
  status: string;
  hasConsent: boolean;
  activeProblems?: string;
  avatarUrl?: string;
  relationshipType?: string;
  invitedViaSms?: boolean;
}

export interface PatientState {
  patients: Patient[];
  selectedPatient: Patient | null;
  searchQuery: string;
  activeFilter: 'All' | 'Recent' | 'Follow-up';
  invitations: PatientInvitation[];
  followUps: FollowUpItem[];
  clinicalSummaries: Record<string, ClinicalSummary>;
  timelineEvents: Record<string, TimelineEvent[]>;
  loading: boolean;
  error: string | null;
}

const initialState: PatientState = {
  patients: MOCK_PATIENTS,
  selectedPatient: null,
  searchQuery: '',
  activeFilter: 'All',
  invitations: MOCK_PATIENT_INVITATIONS,
  followUps: MOCK_FOLLOW_UPS,
  clinicalSummaries: MOCK_CLINICAL_SUMMARIES,
  timelineEvents: MOCK_TIMELINE_EVENTS,
  loading: false,
  error: null,
};

export const patientSlice = createSlice({
  name: 'patient',
  initialState,
  reducers: {
    setPatients: (state, action: PayloadAction<Patient[]>) => {
      state.patients = action.payload;
    },
    addPatient: (state, action: PayloadAction<Patient>) => {
      state.patients.unshift(action.payload);
    },
    setSelectedPatient: (state, action: PayloadAction<Patient | null>) => {
      state.selectedPatient = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setActiveFilter: (state, action: PayloadAction<'All' | 'Recent' | 'Follow-up'>) => {
      state.activeFilter = action.payload;
    },
    // Invitations
    setInvitations: (state, action: PayloadAction<PatientInvitation[]>) => {
      state.invitations = action.payload;
    },
    addInvitation: (state, action: PayloadAction<PatientInvitation>) => {
      state.invitations.unshift(action.payload);
    },
    resendInvitation: (state, action: PayloadAction<string>) => {
      const invite = state.invitations.find((i) => i.id === action.payload);
      if (invite) {
        invite.sentAt = 'Just now';
        invite.expiresInHours = 72;
        invite.status = 'Pending';
      }
    },
    cancelInvitation: (state, action: PayloadAction<string>) => {
      state.invitations = state.invitations.filter((i) => i.id !== action.payload);
    },
    // Follow-ups
    setFollowUps: (state, action: PayloadAction<FollowUpItem[]>) => {
      state.followUps = action.payload;
    },
    completeFollowUp: (state, action: PayloadAction<string>) => {
      state.followUps = state.followUps.filter((f) => f.id !== action.payload);
    },
    rescheduleFollowUp: (
      state,
      action: PayloadAction<{ id: string; newDate: string; relative: string }>
    ) => {
      const item = state.followUps.find((f) => f.id === action.payload.id);
      if (item) {
        item.dueDate = action.payload.newDate;
        item.dueRelative = action.payload.relative;
        item.category = 'Upcoming';
      }
    },
    // Clinical Summaries
    setClinicalSummary: (
      state,
      action: PayloadAction<{ patientId: string; summary: ClinicalSummary }>
    ) => {
      state.clinicalSummaries[action.payload.patientId] = action.payload.summary;
    },
    // Timeline Events
    setTimelineEvents: (
      state,
      action: PayloadAction<{ patientId: string; events: TimelineEvent[] }>
    ) => {
      state.timelineEvents[action.payload.patientId] = action.payload.events;
    },
    addTimelineEvent: (
      state,
      action: PayloadAction<{ patientId: string; event: TimelineEvent }>
    ) => {
      if (!state.timelineEvents[action.payload.patientId]) {
        state.timelineEvents[action.payload.patientId] = [];
      }
      state.timelineEvents[action.payload.patientId].unshift(action.payload.event);
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    resetState: (state) => {
      Object.assign(state, initialState);
    },
  },
});

export const {
  setPatients,
  addPatient,
  setSelectedPatient,
  setSearchQuery,
  setActiveFilter,
  setInvitations,
  addInvitation,
  resendInvitation,
  cancelInvitation,
  setFollowUps,
  completeFollowUp,
  rescheduleFollowUp,
  setClinicalSummary,
  setTimelineEvents,
  addTimelineEvent,
  setLoading,
  setError,
  resetState,
} = patientSlice.actions;

export default patientSlice.reducer;
