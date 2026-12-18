import { configureStore } from '@reduxjs/toolkit';
import authReducer from './auth/authSlice';
import practiceReducer from './practice/practiceSlice';
import patientReducer from './patient/patientSlice';
import admissionReducer from './admission/admissionSlice';
import appointmentReducer from './appointment/appointmentSlice';
import careTeamReducer from './careTeam/careTeamSlice';
import clinicalReducer from './clinical/clinicalSlice';
import consultationReducer from './consultation/consultationSlice';
import financeReducer from './finance/financeSlice';
import subscriptionReducer from './subscription/subscriptionSlice';
import notificationReducer from './notification/notificationSlice';
import accessRequestReducer from './accessRequest/accessRequestSlice';
import consentSimulationReducer from './consentSimulation/consentSimulationSlice';
import prescriptionReducer from './prescription/prescriptionSlice';
import clinicalNotesReducer from './clinicalNotes/clinicalNotesSlice';
import documentsReducer from './documents/documentsSlice';
import roundsReducer from './rounds/roundsSlice';
import proceduresReducer from './procedures/proceduresSlice';
import surgeriesReducer from './surgeries/surgeriesSlice';
import dischargeReducer from './discharge/dischargeSlice';
import aiReducer from './ai/aiSlice';
import marketplaceReducer from './marketplace/marketplaceSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    practice: practiceReducer,
    patient: patientReducer,
    admission: admissionReducer,
    appointment: appointmentReducer,
    careTeam: careTeamReducer,
    clinical: clinicalReducer,
    consultation: consultationReducer,
    finance: financeReducer,
    subscription: subscriptionReducer,
    notification: notificationReducer,
    accessRequest: accessRequestReducer,
    consentSimulation: consentSimulationReducer,
    prescription: prescriptionReducer,
    clinicalNotes: clinicalNotesReducer,
    documents: documentsReducer,
    rounds: roundsReducer,
    procedures: proceduresReducer,
    surgeries: surgeriesReducer,
    discharge: dischargeReducer,
    ai: aiReducer,
    marketplace: marketplaceReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
