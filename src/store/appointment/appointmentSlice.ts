import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AppointmentState {
  data: any | null;
  loading: boolean;
  error: string | null;
}

const initialState: AppointmentState = {
  data: null,
  loading: false,
  error: null,
};

export const appointmentSlice = createSlice({
  name: 'appointment',
  initialState,
  reducers: {
    resetState: (state) => {
      state.data = null;
      state.loading = false;
      state.error = null;
    },
  },
});

export const { resetState } = appointmentSlice.actions;
export default appointmentSlice.reducer;
