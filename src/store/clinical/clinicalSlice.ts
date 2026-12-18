import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ClinicalState {
  data: any | null;
  loading: boolean;
  error: string | null;
}

const initialState: ClinicalState = {
  data: null,
  loading: false,
  error: null,
};

export const clinicalSlice = createSlice({
  name: 'clinical',
  initialState,
  reducers: {
    resetState: (state) => {
      state.data = null;
      state.loading = false;
      state.error = null;
    },
  },
});

export const { resetState } = clinicalSlice.actions;
export default clinicalSlice.reducer;
