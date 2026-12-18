import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screens/Splash/SplashScreen';
import OnboardingScreen from '../screens/Onboarding/OnboardingScreen';
import AuthNavigator from './AuthNavigator';
import MainNavigator from './MainNavigator';
import LoginScreen from '../screens/auth/Login';
import RoleSelectionScreen from '../screens/auth/RoleSelection';
import RegisterStepOneScreen from '../screens/auth/Register/RegisterStepOne';
import ProfessionalProfileScreen from '../screens/verification/ProfessionalProfile';
import SpecializationQualificationScreen from '../screens/verification/SpecializationQualification';
import MedicalRegistrationScreen from '../screens/verification/MedicalRegistration';
import UploadDocumentsScreen from '../screens/verification/UploadDocuments';
import ReviewProfileScreen from '../screens/verification/ReviewProfile';
import VerificationPendingScreen from '../screens/verification/VerificationPending';
import CRMPlanSelectionScreen from '../screens/practiceSetup/CRMPlanSelection';
import AddPracticeLocationScreen from '../screens/practiceSetup/AddPracticeLocation';
import SetScheduleScreen from '../screens/practiceSetup/SetSchedule';
import DashboardScreen from '../screens/dashboard/Dashboard';
import NotificationsScreen from '../screens/settings/Notifications';
import AppointmentsScreen from '../screens/appointments/Appointments';
import PatientListScreen from '../screens/patients/PatientList';
import PatientSearchScreen from '../screens/patients/PatientSearch';
import AddPatientScreen from '../screens/patients/AddPatient';
import PatientProfileScreen from '../screens/patients/PatientProfile';
import PatientInvitationsScreen from '../screens/patients/PatientInvitations';
import PatientClinicalSummaryScreen from '../screens/patients/PatientClinicalSummary';
import PatientTimelineScreen from '../screens/patients/PatientTimeline';
import FollowUpListScreen from '../screens/patients/FollowUpList';
import RequestAccessScreen from '../screens/patientAccess/RequestAccess';
import ConsentStatusScreen from '../screens/patientAccess/ConsentStatus';
import AccessHistoryScreen from '../screens/patientAccess/AccessHistory';
import AccessRequestDetailsScreen from '../screens/patientAccess/RequestSent';
import PatientConsentInboxScreen from '../screens/patientAccess/PatientConsentSimulation/PatientConsentInbox';
import PatientConsentReviewScreen from '../screens/patientAccess/PatientConsentSimulation/PatientConsentReview';
import PatientConsentHistoryScreen from '../screens/patientAccess/PatientConsentSimulation/PatientConsentHistory';
import StartConsultationScreen from '../screens/consultation/StartConsultation';
import OPDVisitDraftScreen from '../screens/consultation/OPDVisitDraft';
import ComplaintExaminationScreen from '../screens/consultation/ComplaintExamination';
import DiagnosisScreen from '../screens/consultation/Diagnosis';
import PrescriptionScreen from '../screens/consultation/Prescription';
import ConsultationSummaryScreen from '../screens/consultation/ConsultationSummary';
import OPDVisitDetailsScreen from '../screens/consultation/OPDVisitDetails';
import OnlineConsultQueueScreen from '../screens/consultation/OnlineConsultQueue';
import ClinicalNotesScreen from '../screens/clinical/ClinicalNotes';
import AddClinicalNoteScreen from '../screens/clinical/AddClinicalNote';
import ClinicalNoteDetailsScreen from '../screens/clinical/ClinicalNoteDetails';
import DocumentsScreen from '../screens/clinical/Documents';
import UploadDocumentScreen from '../screens/clinical/UploadDocument';
import DocumentViewerScreen from '../screens/clinical/DocumentViewer';
import {
  EarningsOverviewScreen,
  EarningsDetailsScreen,
  SettlementsScreen,
  ProfileScreen as EarningsProfileScreen,
  SettingsScreen as EarningsSettingsScreen,
} from '../screens/earnings';
import SettlementDetailsScreen from '../screens/finance/SettlementDetails';
import AdmitPatientScreen from '../screens/admission/AdmitPatient';
import ActivePatientScreen from '../screens/admission/ActivePatient';
import AdmissionHistoryScreen from '../screens/admission/AdmissionHistory';
import AdmissionDetailsScreen from '../screens/admission/AdmissionDetails';
import PatientRoundsScreen from '../screens/rounds/Rounds';
import AddRoundScreen from '../screens/rounds/AddRound';
import RoundDetailsScreen from '../screens/rounds/RoundDetails';
import CareTeamScreen from '../screens/careTeam/CareTeam';
import AddTeamMemberScreen from '../screens/careTeam/AddTeamMember';
import InstructionsScreen from '../screens/careTeam/Instructions';
import ProceduresScreen from '../screens/procedures/Procedures';
import AddProcedureScreen from '../screens/procedures/AddProcedure';
import ProcedureDetailsScreen from '../screens/procedures/ProcedureDetails';
import SurgeriesScreen from '../screens/surgeries/Surgeries';
import AddSurgeryScreen from '../screens/surgeries/AddSurgery';
import SurgeryDetailsScreen from '../screens/surgeries/SurgeryDetails';
import DischargeSummaryScreen from '../screens/discharge/DischargeSummary';
import DischargePatientScreen from '../screens/discharge/DischargePatient';
import AIExtractionScreen from '../screens/clinical/AIExtraction';
import AIReviewScreen from '../screens/clinical/AIReview';
import BankAccountScreen from '../screens/finance/BankAccount';
import MarketplaceCatalogScreen from '../screens/marketplace/MarketplaceCatalog';
import MyParticipationsScreen from '../screens/marketplace/MyParticipations';
import AssignmentInboxScreen from '../screens/marketplace/AssignmentInbox';
import ActiveAssignmentScreen from '../screens/marketplace/ActiveAssignment';
import AdminConsoleScreen from '../screens/admin/AdminConsole';
import SubscriptionDetailsScreen from '../screens/subscription/SubscriptionDetails';
import LocationsScreen from '../screens/practice/Locations';
import SetupCompleteScreen from '../screens/practiceSetup/SetupComplete';
import { RootStackParamList } from './NavigationTypes';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerShown: false,
        animation: 'fade',
      }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen
        name="Onboarding"
        component={OnboardingScreen}
        options={{ animation: 'fade' }}
      />
      <Stack.Screen
        name="RoleSelection"
        component={RoleSelectionScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="Register"
        component={RegisterStepOneScreen}
        options={{ animation: 'slide_from_right' }}
      />

      {/* KYC / Professional Verification Flow Screens */}
      <Stack.Screen
        name="ProfessionalProfile"
        component={ProfessionalProfileScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="SpecializationQualification"
        component={SpecializationQualificationScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="MedicalRegistration"
        component={MedicalRegistrationScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="UploadDocuments"
        component={UploadDocumentsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ReviewProfile"
        component={ReviewProfileScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="VerificationPending"
        component={VerificationPendingScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="CRMPlanSelection"
        component={CRMPlanSelectionScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="AddPracticeLocation"
        component={AddPracticeLocationScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="SetSchedule"
        component={SetScheduleScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="Notifications"
        component={NotificationsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="Appointments"
        component={AppointmentsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="PatientList"
        component={PatientListScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="PatientSearch"
        component={PatientSearchScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="AddPatient"
        component={AddPatientScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="PatientProfile"
        component={PatientProfileScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="PatientInvitations"
        component={PatientInvitationsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="PatientClinicalSummary"
        component={PatientClinicalSummaryScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="PatientTimeline"
        component={PatientTimelineScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="FollowUpList"
        component={FollowUpListScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="RequestPatientAccess"
        component={RequestAccessScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ConsentStatus"
        component={ConsentStatusScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="AccessHistory"
        component={AccessHistoryScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="AccessRequestDetails"
        component={AccessRequestDetailsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      {/* Batch 07: Patient-Side Consent Simulation */}
      <Stack.Screen
        name="PatientConsentInbox"
        component={PatientConsentInboxScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="PatientConsentReview"
        component={PatientConsentReviewScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="PatientConsentHistory"
        component={PatientConsentHistoryScreen}
        options={{ animation: 'slide_from_right' }}
      />

      {/* Batch 08: Clinical Episode & Recording OPD */}
      <Stack.Screen
        name="StartConsultation"
        component={StartConsultationScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="OPDVisitDraft"
        component={OPDVisitDraftScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ComplaintExamination"
        component={ComplaintExaminationScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="DiagnosisTreatment"
        component={DiagnosisScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="PrescriptionScreen"
        component={PrescriptionScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ConsultationSummary"
        component={ConsultationSummaryScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="OPDVisitDetails"
        component={OPDVisitDetailsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="OnlineConsultQueue"
        component={OnlineConsultQueueScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ClinicalNotes"
        component={ClinicalNotesScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="AddClinicalNote"
        component={AddClinicalNoteScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ClinicalNoteDetails"
        component={ClinicalNoteDetailsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="Documents"
        component={DocumentsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="UploadDocument"
        component={UploadDocumentScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="DocumentViewer"
        component={DocumentViewerScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="Earnings"
        component={EarningsOverviewScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="EarningsDetails"
        component={EarningsDetailsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="Settlements"
        component={SettlementsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="SettlementDetails"
        component={SettlementDetailsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="MyProfile"
        component={EarningsProfileScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="Settings"
        component={EarningsSettingsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ActivePatient"
        component={ActivePatientScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="AdmissionHistory"
        component={AdmissionHistoryScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="AdmissionDetails"
        component={AdmissionDetailsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="AdmitPatient"
        component={AdmitPatientScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="PatientRounds"
        component={PatientRoundsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="AddRound"
        component={AddRoundScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="RoundDetails"
        component={RoundDetailsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="CareTeam"
        component={CareTeamScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="AddTeamMember"
        component={AddTeamMemberScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="CareTeamInstructions"
        component={InstructionsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="Procedures"
        component={ProceduresScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="AddProcedure"
        component={AddProcedureScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ProcedureDetails"
        component={ProcedureDetailsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="Surgeries"
        component={SurgeriesScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="AddSurgery"
        component={AddSurgeryScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="SurgeryDetails"
        component={SurgeryDetailsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="DischargeSummary"
        component={DischargeSummaryScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="DischargePatient"
        component={DischargePatientScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="AIExtraction"
        component={AIExtractionScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="AIReview"
        component={AIReviewScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="BankAccount"
        component={BankAccountScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="MarketplaceCatalog"
        component={MarketplaceCatalogScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="MyParticipations"
        component={MyParticipationsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="AssignmentInbox"
        component={AssignmentInboxScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ActiveAssignment"
        component={ActiveAssignmentScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="AdminConsole"
        component={AdminConsoleScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="SubscriptionDetails"
        component={SubscriptionDetailsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="Locations"
        component={LocationsScreen}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="SetupComplete"
        component={SetupCompleteScreen}
        options={{ animation: 'slide_from_right' }}
      />

      <Stack.Screen
        name="Auth"
        component={AuthNavigator}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="Main"
        component={MainNavigator}
        options={{ animation: 'fade' }}
      />
    </Stack.Navigator>
  );
};

export default RootNavigator;
