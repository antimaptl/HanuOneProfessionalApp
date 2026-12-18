import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface PhysicianState {
  data: any | null;
  loading: boolean;
  error: string | null;
}

const initialState: PhysicianState = {
  data: null,
  loading: false,
  error: null,
};

export const physicianSlice = createSlice({
  name: 'physician',
  initialState,
  reducers: {
    resetState: (state) => {
      state.data = null;
      state.loading = false;
      state.error = null;
    },
  },
});

export const { resetState } = physicianSlice.actions;
export default physicianSlice.reducer;
