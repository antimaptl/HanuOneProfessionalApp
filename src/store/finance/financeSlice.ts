import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import {
  feesApi,
  LedgerFilterParams,
  EarningsSummary,
} from '../../api/physician/feesApi';
import {
  settlementsApi,
  SettlementsFilterParams,
} from '../../api/physician/settlementsApi';
import {
  ProfessionalFeeEntry,
  SettlementBatchItem,
  PhysicianBankDetails,
} from '../../api/mock/mockData';

interface FinanceState {
  earningsSummary: EarningsSummary | null;
  ledgerEntries: ProfessionalFeeEntry[];
  ledgerSummary: { total_gross: number; total_net: number; count: number } | null;
  settlements: SettlementBatchItem[];
  selectedSettlement: SettlementBatchItem | null;
  bankDetails: PhysicianBankDetails | null;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
}

const initialState: FinanceState = {
  earningsSummary: null,
  ledgerEntries: [],
  ledgerSummary: null,
  settlements: [],
  selectedSettlement: null,
  bankDetails: null,
  isLoading: false,
  isSaving: false,
  error: null,
};

export const fetchEarningsSummary = createAsyncThunk(
  'finance/fetchEarningsSummary',
  async (period: string | undefined, { rejectWithValue }) => {
    try {
      const summary = await feesApi.getEarningsSummary(period);
      return summary;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch earnings summary');
    }
  }
);

export const fetchLedgerEntries = createAsyncThunk(
  'finance/fetchLedgerEntries',
  async (params: LedgerFilterParams | undefined, { rejectWithValue }) => {
    try {
      const res = await feesApi.getLedger(params);
      return res;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch fee ledger');
    }
  }
);

export const fetchSettlements = createAsyncThunk(
  'finance/fetchSettlements',
  async (params: SettlementsFilterParams | undefined, { rejectWithValue }) => {
    try {
      const res = await settlementsApi.getSettlements(params);
      return res.settlements;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch settlements');
    }
  }
);

export const fetchSettlementById = createAsyncThunk(
  'finance/fetchSettlementById',
  async (id: string, { rejectWithValue }) => {
    try {
      const settlement = await settlementsApi.getSettlementById(id);
      return settlement;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch settlement details');
    }
  }
);

export const fetchBankDetails = createAsyncThunk(
  'finance/fetchBankDetails',
  async (_, { rejectWithValue }) => {
    try {
      const bank = await settlementsApi.getBankDetails();
      return bank;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to fetch bank details');
    }
  }
);

export const updateBankDetailsThunk = createAsyncThunk(
  'finance/updateBankDetails',
  async (payload: Partial<PhysicianBankDetails>, { rejectWithValue }) => {
    try {
      const bank = await settlementsApi.updateBankDetails(payload);
      return bank;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message || 'Failed to update bank details');
    }
  }
);

export const financeSlice = createSlice({
  name: 'finance',
  initialState,
  reducers: {
    setSelectedSettlement: (state, action: PayloadAction<SettlementBatchItem | null>) => {
      state.selectedSettlement = action.payload;
    },
    clearFinanceError: (state) => {
      state.error = null;
    },
    resetState: (state) => {
      state.earningsSummary = null;
      state.ledgerEntries = [];
      state.settlements = [];
      state.selectedSettlement = null;
      state.bankDetails = null;
      state.isLoading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchEarningsSummary
      .addCase(fetchEarningsSummary.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchEarningsSummary.fulfilled, (state, action) => {
        state.isLoading = false;
        state.earningsSummary = action.payload;
      })
      .addCase(fetchEarningsSummary.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // fetchLedgerEntries
      .addCase(fetchLedgerEntries.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchLedgerEntries.fulfilled, (state, action) => {
        state.isLoading = false;
        state.ledgerEntries = action.payload.entries;
        state.ledgerSummary = action.payload.summary;
      })
      .addCase(fetchLedgerEntries.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // fetchSettlements
      .addCase(fetchSettlements.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchSettlements.fulfilled, (state, action) => {
        state.isLoading = false;
        state.settlements = action.payload;
      })
      .addCase(fetchSettlements.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // fetchSettlementById
      .addCase(fetchSettlementById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchSettlementById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedSettlement = action.payload;
      })
      .addCase(fetchSettlementById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // fetchBankDetails
      .addCase(fetchBankDetails.fulfilled, (state, action) => {
        state.bankDetails = action.payload;
      })
      // updateBankDetailsThunk
      .addCase(updateBankDetailsThunk.pending, (state) => {
        state.isSaving = true;
      })
      .addCase(updateBankDetailsThunk.fulfilled, (state, action) => {
        state.isSaving = false;
        state.bankDetails = action.payload;
      })
      .addCase(updateBankDetailsThunk.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload as string;
      });
  },
});

export const { setSelectedSettlement, clearFinanceError, resetState } = financeSlice.actions;
export default financeSlice.reducer;
