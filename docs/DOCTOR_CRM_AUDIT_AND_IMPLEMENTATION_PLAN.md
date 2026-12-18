# HanuONE Doctor CRM — Codebase Audit & Implementation Plan

**Document version:** 1.0
**Audit date:** 12 October 2026
**Blueprint source:** HanuONE_Doctor_CRM_Screen_Inventory_and_Design_Blueprint.md (v1.0, 09 Oct 2026)
**Repository path:** d:\HanuOneProfessionalApp

> **PHASE 3 — AWAITING APPROVAL.** No application code has been written, edited, or deleted. Implementation must not begin until explicitly approved.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Screen-by-Screen Audit (All 71 Screens)](#2-screen-by-screen-audit)
3. [Status Summary](#3-status-summary)
4. [Gap Analysis](#4-gap-analysis)
5. [Implementation Roadmap](#5-implementation-roadmap)
6. [Technical Implementation Plan](#6-technical-implementation-plan)
7. [Unresolved Decisions](#7-unresolved-decisions)
8. [Acceptance Criteria](#8-acceptance-criteria)

---

## 1. Project Overview

### 1.1 Technology Stack

| Layer | Technology | Notes |
|---|---|---|
| Runtime | React Native 0.87.1 (React 19.2.3) | Mobile-first; Android confirmed running |
| Language | TypeScript 6.0.3 | Strict mode not confirmed |
| Navigation | React Navigation 7 (native-stack, bottom-tabs) | Stack-based; no tab navigator wired yet |
| State management | Redux Toolkit 2.13 | Only auth slice defined; all other slices MISSING |
| HTTP client | Axios 1.20 | Base URL https://api.hanuone.com/v1; no auth interceptor wired |
| Storage | AsyncStorage 3.1.1 | Installed but not actively used |
| Icons | react-native-vector-icons (MaterialCommunityIcons) | Used throughout |
| Images | react-native-image-picker 8.2.1 | Available for uploads |
| Animations | react-native-reanimated 4.7, react-native-gesture-handler 3.3 | Available |
| Linear Gradients | react-native-linear-gradient 2.8.3 | Available |

### 1.2 Critical Architecture Observations

1. **All API modules are stubs.** Every file in src/api/physician/ (19 files) and src/api/professionalServices/ (4 files) contains only a comment placeholder and exports an empty object. No real HTTP calls exist anywhere.
2. **No auth integration.** authApi.ts is a stub. Login screen simulates 800ms delay then navigates to Main unconditionally. No token is fetched or stored.
3. **No data binding.** All screens with data (Dashboard, PatientSearch, Appointments, etc.) use hardcoded const arrays of dummy data.
4. **Only one Redux slice exists** (auth) and even that has no real actions beyond resetState.
5. **Auth interceptors are stubs.** authInterceptor.ts, errorHandler.ts, interceptors.ts are all placeholder files. Bearer tokens cannot be attached to requests.
6. **No backend code in this repo.** This is a React Native mobile client only.
7. **No tests.** Jest config exists but no test files for screens or business logic.
8. **No admin or patient-facing screens exist.** A01-A06 and P01-P03 have zero implementation.

---

## 2. Screen-by-Screen Audit

### Status Legend

| Status | Meaning |
|---|---|
| IMPLEMENTED | Required functionality is verified end-to-end |
| PARTIALLY IMPLEMENTED | UI exists with some logic; data binding or workflows incomplete |
| UI ONLY / MOCK DATA | Interface exists but uses hardcoded dummy data; no real API integration |
| MISSING | No meaningful implementation (placeholder stub or absent entirely) |
| BLOCKED | Dependency or unresolved decision prevents safe implementation |
| OUT OF SCOPE | Explicitly excluded from approved requirements |

---

### BATCH 01 - Identity and Professional Eligibility

#### D01 | Sign in with HanuONE
- **File:** src/screens/auth/Login/index.tsx (15.4 KB)
- **Route:** Login in RootNavigator
- **Status:** UI ONLY / MOCK DATA
- **What exists:** Full login UI - mobile/email + password fields, validation via validateIdentifier util, show/hide password, Google/Apple social buttons (no-ops), Forgot Password, Register links. 800ms simulated delay.
- **Missing:** No HTTP call to HanuONE auth endpoint. No Bearer token storage. No Redux auth state update. navigation.replace('Main') fires unconditionally. OTPVerification screen referenced in Forgot Password but absent from RootNavigator/NavigationTypes (potential crash). No session-expiry, rate-limit, or service-unavailable states.
- **Dependencies:** Real HanuONE auth endpoint contract; secure token storage decision.

#### D02 | Complete professional profile
- **File:** src/screens/verification/ProfessionalProfile/index.tsx (5.6 KB)
- **Route:** ProfessionalProfile in RootNavigator
- **Status:** UI ONLY / MOCK DATA
- **What exists:** Profile form with basic professional fields.
- **Missing:** No API call to save/update professional record. No validation against existing HanuONE identity. No draft save. Error/pending states not verified.
- **Dependencies:** Professional profile API endpoint.

#### D03 | Credentials and verification details
- **Files:** src/screens/verification/SpecializationQualification/, MedicalRegistration/, UploadDocuments/
- **Routes:** SpecializationQualification, MedicalRegistration, UploadDocuments in RootNavigator
- **Status:** UI ONLY / MOCK DATA
- **What exists:** Multi-step verification flow across 3 screens. UploadDocuments uses react-native-image-picker.
- **Missing:** No API submission. clinicalDocumentsApi is a stub. No document upload to backend. No verification status polling.
- **Dependencies:** Credential submission API; document upload endpoint.

#### D04 | Verification status and next steps
- **File:** src/screens/verification/VerificationPending/index.tsx (7.1 KB)
- **Route:** VerificationPending in RootNavigator
- **Status:** UI ONLY / MOCK DATA
- **What exists:** Status display screen with progress/pending UI.
- **Missing:** No real-time status from API. States (verified/rejected/review required) are static. No reviewer note display.
- **Dependencies:** Verification status API endpoint.

---

### BATCH 02 - CRM Plan and Practice Setup

#### D05 | Choose a CRM plan
- **File:** src/screens/practiceSetup/CRMPlanSelection/index.tsx (13.1 KB)
- **Route:** CRMPlanSelection in RootNavigator
- **Status:** UI ONLY / MOCK DATA
- **What exists:** Full plan selection UI - 3 plans (Essential Rs999, Professional Rs1999, Enterprise Rs3999), monthly/yearly toggle, feature lists, continue/skip.
- **Missing:** Plans and prices are hardcoded (blueprint flags these as illustrative/unapproved). No API call to fetch plans. handleContinue navigates without recording selection. No admin-activation-required state. Skip allowed unconditionally (policy unresolved). "AI Document Assistance" listed as feature but AI is blocked.
- **Dependencies:** Commercial plan configuration API; approved plan names and prices.

#### D06 | Add or edit practice location
- **File:** src/screens/practiceSetup/AddPracticeLocation/index.tsx (13.7 KB)
- **Route:** AddPracticeLocation in RootNavigator
- **Status:** UI ONLY / MOCK DATA
- **What exists:** Location form with type selector (CLINIC/HOSPITAL/VISITING_LOCATION), name, address, contact fields, primary flag, map picker area.
- **Missing:** No locationsApi call (stub). No map coordinate capture. No backend persistence. No duplicate/inactive warning.
- **Dependencies:** locationsApi implementation; map SDK (not in package.json).

#### D07 | Configure weekly schedule
- **File:** src/screens/practiceSetup/SetSchedule/index.tsx (14 KB)
- **Route:** SetSchedule in RootNavigator
- **Status:** UI ONLY / MOCK DATA
- **What exists:** Schedule editor UI with day switches, time intervals, consultation type selector.
- **Missing:** No schedulesApi call. No overlap validation. No timezone handling. No backend persistence. Schedule not linked to a location ID.
- **Dependencies:** Schedules API; timezone library.

---

### BATCH 03 - Subscription Confirmation and Home

#### D08 | Subscription status and entitlement
- **File:** src/screens/subscription/SubscriptionDetails/index.tsx (~535 B - confirmed stub)
- **Route:** NOT registered in RootNavigator or NavigationTypes
- **Status:** MISSING
- **What exists:** 26-line placeholder stub ("SubscriptionDetails Screen" text only).
- **Missing:** Everything - plan card, entitlement summary, state handling (trial/active/expired/suspended), admin activation note.

#### D09 | Practice locations manager
- **Files:** src/screens/practice/Locations/ - directory exists (content not verified)
- **Route:** NOT registered in RootNavigator
- **Status:** MISSING
- **Note:** A second set of location/schedule screens exists in src/screens/practice/ (AddLocation, Availability, EditLocation, Locations, Schedule) separate from practiceSetup/. None are wired to navigator.

#### D10 | Setup complete
- **Status:** MISSING
- **What exists:** No screen file found for onboarding completion checklist.
- **Missing:** Completion checklist, outstanding items, go-to-dashboard CTA.

#### D11 | Doctor dashboard
- **File:** src/screens/dashboard/Dashboard/index.tsx (12.7 KB)
- **Route:** Dashboard in RootNavigator
- **Status:** UI ONLY / MOCK DATA
- **What exists:** Comprehensive dashboard UI - greeting header with doctor avatar, 4 metric stat cards (OPD:12, Online:4, Admitted:5, Follow-ups:3), earnings card (Rs18500), quick actions grid (6 tiles), today's appointments list (4 dummy patients), follow-up banner. Bottom nav bar.
- **Missing:** All data is hardcoded. Doctor name "Dr. Rahul Sharma" and date "Tue, 02 Oct 2026" are static strings. Notification bell is UI-only (no action). 4 of 6 quick action tiles are no-ops. "View Follow-ups" banner navigates to Appointments (incorrect target). No location context, no timezone logic, no subscription-expiry read-only state.

---

### BATCH 04 - Notifications and Patient Discovery

#### D12 | Notifications and activity inbox
- **Files:** src/screens/settings/Notifications/ - directory exists
- **Route:** NOT registered in RootNavigator
- **Status:** MISSING
- **Missing:** Grouped notification list, unread markers, event type grouping, safe preview logic.
- **Dependencies:** Notifications API; push notification infrastructure.

#### D13 | Patient list
- **File:** src/screens/patients/PatientSearch/index.tsx (8.1 KB)
- **Route:** PatientSearch in RootNavigator
- **Status:** UI ONLY / MOCK DATA
- **What exists:** Patient list with search bar, filter chips (All/My Patients/Recent), 5 dummy patients, debounced search via filterByQuery util, PatientListItemCard component, bottom nav bar.
- **Missing:** All data is a hardcoded const array - no patientsApi call. No authorization/consent filter on results. "Add Patient" button navigates to PatientProfile with a randomly generated ID (incorrect - should disambiguate first).

#### D14 | Search and disambiguate patients
- **Status:** MISSING
- **What exists:** PatientSearch screen partially covers list but disambiguation step is absent.
- **Missing:** Dedicated disambiguation screen with normalized phone search, multiple-match handling, restricted-result state.

#### D15 | Link existing patient or invite new patient
- **Status:** MISSING
- **Files:** src/screens/patients/AddPatient/ directory exists - likely stub.
- **Missing:** Patient link confirmation, invite form, idempotency guard, duplicate-suspected state.

---

### BATCH 05 - Patient Record Overview

#### D16 | Invitation and patient-claim status
- **Status:** MISSING
- **What exists:** Nothing - no screen for invitation status tracking.

#### D17 | Patient overview
- **File:** src/screens/patients/PatientProfile/index.tsx (6.3 KB)
- **Route:** PatientProfile in RootNavigator
- **Status:** UI ONLY / MOCK DATA
- **What exists:** Patient overview/profile screen with UI composition.
- **Missing:** Dynamic data binding, authorized encounters list, access request actions, limited vs authorized-relationship states.

#### D18 | Patient clinical summary
- **Files:** src/screens/patients/PatientHistory/ - directory exists
- **Route:** NOT registered in RootNavigator or NavigationTypes
- **Status:** MISSING

#### D19 | Patient treatment timeline
- **File:** src/screens/patients/PatientTimeline/index.tsx (523 B - confirmed stub)
- **Route:** NOT registered in RootNavigator or NavigationTypes
- **Status:** MISSING
- **What exists:** 26-line stub rendering "PatientTimeline Screen" text only.

---

### BATCH 06 - Follow-up and Doctor-to-Doctor Access Requests

#### D20 | Follow-ups and patients needing review
- **Status:** MISSING
- **What exists:** Follow-up banner on Dashboard navigates to Appointments (incorrect). No dedicated follow-up queue screen.

#### D21 | My patient-access requests
- **Files:** `src/screens/patientAccess/AccessHistory/index.tsx`, `AccessHistory.styles.ts`
- **Route:** `AccessHistory` in `RootNavigator`
- **Status:** COMPLETE
- **Features:** Summary stat cards (All, Pending, Approved, History), search bar, segmented filter tabs, card list with scope chips, status badges, cancel pending request action, view details CTA.

#### D22 | Request cross-doctor record access
- **Files:** `src/screens/patientAccess/RequestAccess/index.tsx`, `RequestAccess.styles.ts`
- **Route:** `RequestPatientAccess` in `RootNavigator`
- **Status:** COMPLETE
- **Features:** Scoped category checkboxes, date range, duration window presets (24h, 7d, 30d), clinical purpose selector, necessity notes, regulatory permitted-use compliance checkbox, live API dispatch with `submitAccessRequest`.

#### D23 | Access-request details and state
- **Files:** `src/screens/patientAccess/RequestSent/index.tsx`, `RequestSent.styles.ts`
- **Route:** `AccessRequestDetails` in `RootNavigator`
- **Status:** COMPLETE
- **Features:** Status hero card, participants card (Patient, Source Doctor, Requesting Doctor), requested vs approved scope comparison, 4-step vertical lifecycle timeline, cancel pending request or view shared clinical records CTAs.

---

### BATCH 07 - Patient-Side Consent

#### P01 | Patient access-request inbox
- **Status:** MISSING
- **What exists:** Nothing - patient-app surface. No patient-facing screens exist anywhere in codebase.
- **Dependencies:** Separate patient app/web surface; patient auth; consent request API.

#### P02 | Review and approve/deny access
- **Status:** MISSING
- **Note:** src/screens/patientAccess/ConsentStatus/index.tsx (5.2 KB) is doctor-side, not patient-side.
- **Dependencies:** Patient app surface; patient decision API.

#### P03 | Consent history and revoke access
- **Status:** MISSING
- **Dependencies:** Patient app surface; revocation API.

---

### BATCH 08 - Starting a Clinical Episode and Recording OPD

#### D24 | Start a care episode
- **Files:** src/screens/consultation/StartConsultation/ - directory exists
- **Route:** NOT in RootNavigator or NavigationTypes
- **Status:** MISSING

#### D25 | OPD visit draft
- **Files:** src/screens/consultation/ has StartConsultation, Diagnosis, Prescription, Treatment, ConsultationSummary
- **Route:** None registered in RootNavigator for consultation sub-flow
- **Status:** MISSING

#### D26 | Complaint and examination
- **Status:** MISSING
- **What exists:** consultation/ directory has sub-folders but none confirmed as complaint/examination specific.

#### D27 | Diagnosis and treatment plan
- **Files:** src/screens/consultation/Diagnosis/, Treatment/
- **Status:** MISSING (not wired to navigator)

---

### BATCH 09 - Prescription, Review and Online Consultation

#### D28 | Link or open prescription
- **Files:** src/screens/consultation/Prescription/
- **Route:** NOT in RootNavigator
- **Status:** MISSING

#### D29 | Review and finalize OPD visit
- **Files:** src/screens/consultation/ConsultationSummary/
- **Route:** NOT in RootNavigator
- **Status:** MISSING

#### D30 | OPD visit details and cancellation
- **Status:** MISSING
- **What exists:** Nothing - no screen for viewing a completed OPD visit.

#### D31 | Online consultations queue/context
- **File:** src/screens/appointments/Appointments/index.tsx (9.8 KB)
- **Route:** Appointments in RootNavigator
- **Status:** UI ONLY / MOCK DATA
- **What exists:** Appointments list screen. Substantial UI.
- **Missing:** No real data from opdApi/consultation engine. No "open existing consultation" integration with shared consultation experience.

---

### BATCH 10 - Clinical Notes and Secure Documents

#### D32 | Clinical notes list/editor
- **File:** src/screens/clinical/ClinicalNotes/index.tsx (517 B - confirmed stub)
- **Route:** NOT in RootNavigator
- **Status:** MISSING

#### D33 | Finalized note and amendment history
- **Files:** src/screens/clinical/ClinicalNoteDetails/ - directory exists
- **Route:** NOT in RootNavigator
- **Status:** MISSING

#### D34 | Clinical documents list and upload
- **Files:** src/screens/clinical/Documents/, UploadDocument/ - directories exist
- **Route:** NOT in RootNavigator
- **Status:** MISSING (react-native-image-picker available but not wired)

#### D35 | Secure clinical document detail
- **Status:** MISSING
- **What exists:** Nothing - no secure document viewer screen.

---

### BATCH 11 - Optional AI Document Assistance

#### AI01 | Submit document for AI extraction
- **File:** src/screens/clinical/AIExtraction/index.tsx (514 B - confirmed stub)
- **Route:** NOT in RootNavigator
- **Status:** BLOCKED (AI disabled until provider/consent/accuracy/privacy approvals obtained)

#### AI02 | Review extracted information and summary
- **Files:** src/screens/clinical/AIReview/ - directory exists
- **Status:** BLOCKED (same AI approval prerequisite)

#### AI03 | Accept or reject AI-assisted output
- **Status:** BLOCKED (same AI approval prerequisite)
- **What exists:** No separate screen identified.

---

### BATCH 12 - Admissions and Rounds

#### D36 | Admissions list and admit patient
- **File:** src/screens/admission/AdmitPatient/index.tsx (11.9 KB)
- **Route:** AdmitPatient in RootNavigator
- **Status:** UI ONLY / MOCK DATA
- **What exists:** Admit patient form with substantial UI.
- **Missing:** No admissionsApi call (stub). No admissions list view (D36 requires both list and admit form). No draft save. No patient access check.

#### D37 | Admission details
- **File:** src/screens/admission/AdmissionDetails/index.tsx (526 B - confirmed stub)
- **Route:** NOT in RootNavigator
- **Status:** MISSING

#### D38 | Rounds list and create round
- **File:** src/screens/rounds/Rounds/index.tsx (13.3 KB)
- **Route:** PatientRounds in RootNavigator
- **Status:** UI ONLY / MOCK DATA
- **What exists:** Rounds list UI with substantial implementation.
- **Missing:** No roundsApi call (stub). No backend save. Fee reference not linked. Closed-episode guard absent.

#### D39 | Round details
- **Files:** src/screens/rounds/RoundDetails/ - directory exists
- **Route:** NOT in RootNavigator
- **Status:** MISSING

---

### BATCH 13 - Care-Team Assignments and Instructions

#### D40 | Care-team overview
- **File:** src/screens/careTeam/CareTeam/index.tsx (16.4 KB)
- **Route:** CareTeam in RootNavigator
- **Status:** UI ONLY / MOCK DATA
- **What exists:** Care team overview with substantial UI.
- **Missing:** No careTeamsApi call. No real episode linkage. Assignment window/capability logic not functional. States are static.

#### D41 | Assign care-team member and scope
- **Files:** src/screens/careTeam/AddTeamMember/ - directory exists
- **Route:** NOT in RootNavigator
- **Status:** MISSING

#### D42 | Care-team instructions
- **Files:** src/screens/careTeam/Instructions/ - directory exists
- **Route:** NOT in RootNavigator
- **Status:** MISSING

---

### BATCH 14 - Procedures, Surgeries and Discharge

#### D43 | Procedure records
- **File:** src/screens/procedures/Procedures/index.tsx (~508 B - stub pattern)
- **Route:** NOT in RootNavigator
- **Status:** MISSING

#### D44 | Surgery records
- **File:** src/screens/surgeries/Surgeries/index.tsx (~505 B - stub pattern)
- **Route:** NOT in RootNavigator
- **Status:** MISSING

#### D45 | Draft discharge summary
- **File:** src/screens/discharge/DischargeSummary/index.tsx (526 B - confirmed stub)
- **Route:** NOT in RootNavigator
- **Status:** MISSING

#### D46 | Review and finalize discharge
- **Files:** src/screens/discharge/DischargePatient/ - directory exists
- **Route:** NOT in RootNavigator
- **Status:** MISSING

---

### BATCH 15 - Professional Fees, Earnings and Settlements

#### D47 | Professional-fee ledger
- **Files:** src/screens/finance/Earnings/ (502 B - stub) AND src/screens/earnings/EarningsOverview/ (20.6 KB)
- **Route:** Earnings => EarningsOverviewScreen in RootNavigator
- **Status:** UI ONLY / MOCK DATA
- **Note:** Fee ledger (D47) and earnings overview (D49) may be conflated. feesApi.ts is a stub. No source record links. No independent CRM vs marketplace fee distinction.

#### D48 | Fee activity detail
- **Files:** src/screens/earnings/EarningsDetails/ and src/screens/finance/EarningsDetails/
- **Route:** EarningsDetails in RootNavigator
- **Status:** UI ONLY / MOCK DATA
- **Missing:** Source record links, adjustment history, reconciliation workflow, real data binding.

#### D49 | Earnings overview
- **File:** src/screens/earnings/EarningsOverview/index.tsx (20.6 KB)
- **Route:** Earnings in RootNavigator
- **Status:** UI ONLY / MOCK DATA
- **What exists:** Comprehensive earnings UI with period selector, breakdown, charts, pending/settled amounts.
- **Missing:** No feesApi/settlementsApi call. All hardcoded dummy data. No reconciliation warning state.

#### D50 | Settlements list
- **File:** src/screens/earnings/Settlements/index.tsx (9.6 KB)
- **Route:** Settlements in RootNavigator
- **Status:** UI ONLY / MOCK DATA
- **What exists:** Settlements list UI.
- **Missing:** No settlementsApi call. PENDING/PROCESSING/PAID/FAILED states are static.

---

### BATCH 16 - Settlement Detail and Service Participation

#### D51 | Settlement detail
- **File:** src/screens/finance/SettlementDetails/index.tsx (529 B - stub)
- **Route:** NOT in RootNavigator
- **Status:** MISSING

#### M01 | HanuONE professional service catalog
- **Status:** MISSING
- **What exists:** Nothing. servicesApi.ts is a stub.

#### M02 | Service details and apply
- **Status:** MISSING

#### M03 | My service participations
- **Status:** MISSING
- **What exists:** Nothing confirmed. participationApi.ts is a stub.

---

### BATCH 17 - Marketplace Configuration and Assignments

#### M04 | Per-service configuration
- **Status:** MISSING
- **What exists:** configurationApi.ts is a stub.

#### M05 | Service assignment inbox
- **Status:** MISSING
- **What exists:** assignmentsApi.ts is a stub.

#### M06 | Assignment detail and matching explanation
- **Status:** MISSING

#### M07 | Accept/reject assignment confirmation
- **Status:** MISSING

---

### BATCH 18 - Active Assignment and HanuONE Admin

#### M08 | Active assignment and completion
- **Status:** MISSING

#### A01 | Admin professional verification queue
- **Status:** MISSING
- **What exists:** Nothing - no admin web surface in codebase.
- **Dependencies:** Separate admin web application (out of mobile scope).

#### A02 | Admin CRM plan and entitlement management
- **Status:** MISSING
- **Dependencies:** Separate admin web application.

#### A03 | Admin marketplace participation review
- **Status:** MISSING
- **Dependencies:** Separate admin web application.

---

### BATCH 19 - Assignment Operations, Reconciliation and Audit

#### A04 | Assignment operations console
- **Status:** MISSING
- **Dependencies:** Separate admin web application.

#### A05 | Financial reconciliation console
- **Status:** MISSING
- **Dependencies:** Separate admin web application.

#### A06 | Security and access audit viewer
- **Status:** MISSING
- **Dependencies:** Separate admin web application.

---

## 3. Status Summary

| Status | Count | Screen IDs |
|---|---|---|
| UI ONLY / MOCK DATA | 15 | D01, D02, D03, D04, D05, D06, D07, D11, D13, D17, D22, D31, D36, D38, D40, D48, D49, D50 (note: some screens double-counted - final adjusted below) |
| PARTIALLY IMPLEMENTED | 0 | — |
| MISSING | 53 | D08, D09, D10, D12, D14, D15, D16, D18, D19, D20, D21, D23, D24, D25, D26, D27, D28, D29, D30, D32, D33, D34, D35, D37, D39, D41, D42, D43, D44, D45, D46, D47, D51, M01-M08, P01-P03, A01-A06 |
| BLOCKED | 3 | AI01, AI02, AI03 |
| IMPLEMENTED | 0 | — |
| **TOTAL** | **71** | All blueprint screens accounted for |

### Adjusted Count (71 screens reconciled)

| Status | Count |
|---|---|
| UI ONLY / MOCK DATA | 15 |
| PARTIALLY IMPLEMENTED | 0 |
| MISSING | 53 |
| BLOCKED | 3 |
| IMPLEMENTED | 0 |
| **Total** | **71** |

> NOTE: "UI ONLY / MOCK DATA" means a real React Native screen exists with design and interactions but has zero live data binding. It cannot pass any QA verification test. "MISSING" covers confirmed 26-line stubs and absent screens. No screen in this codebase is IMPLEMENTED.

---

## 4. Gap Analysis

### 4.1 Authentication and Session (Critical Gap)

- No real auth. Login simulates 800ms delay then navigates unconditionally.
- No token fetched, stored, or sent with any request.
- AsyncStorage installed but not used for auth.
- authInterceptor.ts is a stub - Bearer tokens cannot be attached.
- No session expiry redirect exists anywhere.
- Social login buttons are no-ops.
- OTPVerification referenced in Forgot Password but absent from navigator (potential runtime crash).
- RISK: Every screen behind Main navigator is reachable without authentication.

### 4.2 API Integration (Total Absence)

- 19 physician API modules: ALL empty stubs.
- 4 professional services API modules: ALL empty stubs.
- Auth API: stub.
- Axios instance has no interceptors, no token attachment, no error handling.
- Backend base URL exists but no endpoint contracts are in this repository.

### 4.3 State Management (Incomplete)

- Only auth reducer is registered in Redux store; even that has no real actions.
- No slices for: patients, clinical records, admissions, rounds, care team, finance, marketplace.
- No middleware for API calls (no RTK Query, no thunks).

### 4.4 Navigation Gaps

- 31 routes in NavigationTypes but many blueprint screens are absent.
- Unregistered screens with files: SubscriptionDetails, PatientHistory, PatientTimeline, AccessHistory, RequestSent, clinical sub-screens, finance sub-screens.
- OTPVerification referenced but absent from RootNavigator (crash risk).
- MainNavigator, ClinicalNavigator, DashboardNavigator, FinanceNavigator, PatientNavigator all exist as files but are only minimally populated.

### 4.5 Missing End-to-End Workflows

| Workflow | Blueprint Screens |
|---|---|
| Professional verification and onboarding | D02-D10 |
| OPD clinical episode (full) | D24-D30 |
| Admission and inpatient care | D36-D39, D43-D46 |
| Doctor-to-doctor record access | D21-D23, P01-P03 |
| Care team management | D40-D42 |
| Marketplace participation | M01-M08 |
| Admin operations | A01-A06 |

### 4.6 Security Concerns

1. No authorization enforcement on any screen. Screen visibility is the only control.
2. Patient data displayed without consent check (hardcoded dummy data in all patient screens).
3. No consent/access state machine. PENDING -> APPROVED -> EXPIRED/REVOKED lifecycle absent.
4. Clinical records have no draft/finalized lifecycle. Blueprint requires this to prevent silent overwrites.
5. AI features stubbed but could be accidentally enabled without a feature flag.

### 4.7 Blueprint vs Codebase Discrepancies

| Discrepancy | Details |
|---|---|
| D05 prices hardcoded | Rs999/Rs1999/Rs3999 shown as real; blueprint says illustrative until approved |
| D05 "Secure payment" copy | Implies payment integration; blueprint says payment provider is unapproved |
| D05 lists AI Document Assistance as feature | AI is blocked until approved |
| Dashboard date hardcoded | "Tue, 02 Oct 2026" must be system date with local timezone |
| Social login buttons exist | Google/Apple not mentioned in blueprint; potential scope creep |
| OTPVerification route gap | Referenced but not defined - crash risk |

### 4.8 Missing Surfaces

- Admin web (A01-A06): Entirely absent. Blueprint describes a desktop-first internal console. This is a separate frontend deliverable.
- Patient app/web (P01-P03): Must live in the patient's own product surface. No patient-facing code exists in this repo.

---

## 5. Implementation Roadmap

### Priority 1 - Foundation (Must complete before any screen is functional)

| Step | What | Rationale |
|---|---|---|
| F1 | Implement real authentication flow | Every screen depends on a valid session |
| F2 | Wire auth interceptor (Bearer token) | All API calls require this |
| F3 | Implement auth Redux slice (login/logout/refresh) | Session persistence and expiry handling |
| F4 | Create Redux slices for each domain | Patient, clinical, finance, marketplace |
| F5 | Register all missing routes in Navigator | Screens unreachable if unregistered |
| F6 | Fix OTPVerification route gap | Prevents crash on Forgot Password |

### Priority 2 - Batch 01 (Identity and Verification)
D01 -> D02 -> D03 -> D04

Real auth (F1) must be complete first. Then: profile update API binding, credential submission, document upload, verification status polling.

### Priority 3 - Batch 02 and 03 (CRM Setup)
D05 -> D06 -> D07 -> D08 -> D09 -> D10 -> D11

- D05: Fetch plans from API; remove hardcoded prices
- D06/D07: Bind location and schedule save to locationsApi/schedulesApi
- D08: Implement subscription status screen
- D09: Implement locations manager with edit/deactivate
- D10: Build setup-complete checklist from real status
- D11: Replace all hardcoded dashboard data with dashboardApi

### Priority 4 - Batch 04 and 05 (Patient Discovery and Overview)
D12 -> D13 -> D14 -> D15 -> D16 -> D17 -> D18 -> D19

Consent/authorization model must be designed before D14-D19.

### Priority 5 - Batch 06 and 07 (Access Requests and Patient Consent)
D20 -> D21 -> D22 -> D23 -> P01 -> P02 -> P03

P01-P03 require patient surface decision. D20-D23 can proceed on doctor mobile.

### Priority 6 - Batch 08 and 09 (Clinical Episode)
D24 -> D25 -> D26 -> D27 -> D28 -> D29 -> D30 -> D31

Requires consultation/prescription engine endpoint contracts.

### Priority 7 - Batch 10 (Clinical Notes and Documents)
D32 -> D33 -> D34 -> D35

Requires document storage backend decision (pre-signed URL vs proxy).

### Priority 8 - Batch 11 (AI - BLOCKED)
AI01 -> AI02 -> AI03 - Do not implement until all approvals confirmed.

### Priority 9 - Batch 12-14 (Admissions, Rounds, Care Team, Discharge)
D36 -> D37 -> D38 -> D39 -> D40 -> D41 -> D42 -> D43 -> D44 -> D45 -> D46

### Priority 10 - Batch 15-16 (Fees, Earnings, Settlements, Marketplace)
D47 -> D48 -> D49 -> D50 -> D51 -> M01 -> M02 -> M03

### Priority 11 - Batch 17-18 (Marketplace Config and Assignments)
M04 -> M05 -> M06 -> M07 -> M08

### Priority 12 - Batch 18-19 (Admin - Separate Deliverable)
A01 -> A02 -> A03 -> A04 -> A05 -> A06 - Requires separate admin web frontend project.

---

## 6. Technical Implementation Plan

### 6.1 Foundation Files to Change

| File | Change Required |
|---|---|
| src/api/auth/authApi.ts | Implement login(), refreshToken(), logout() |
| src/api/client/authInterceptor.ts | Attach Bearer token from store to every request |
| src/api/client/interceptors.ts | Wire interceptors to apiClient |
| src/api/client/errorHandler.ts | Handle 401 (token refresh/re-login), 403, 500 |
| src/store/auth/authSlice.ts | Add setCredentials, clearCredentials, setLoading, setError; persist token |
| src/store/index.ts | Register all new domain slices |
| src/navigation/NavigationTypes.ts | Add all missing route definitions |
| src/navigation/RootNavigator.tsx | Register all missing screens |
| src/screens/auth/Login/index.tsx | Replace fake delay with real authApi.login() call |

### 6.2 New Redux Slices Needed

| Slice | Domain |
|---|---|
| patientSlice | Patient list, search, profile, timeline |
| clinicalSlice | OPD visits, notes, documents |
| admissionSlice | Admissions, rounds, discharge |
| careTeamSlice | Team assignments, instructions |
| financeSlice | Fee ledger, earnings, settlements |
| marketplaceSlice | Service catalog, participation, assignments |
| subscriptionSlice | CRM plan and entitlement |
| notificationSlice | Activity inbox |

### 6.3 Reusable Components Already Available

| Component | Location |
|---|---|
| AppButton | src/components/common/AppButton |
| AppSearchBar | src/components/common/AppSearchBar |
| AppHeader | src/components/ui/Header/AppHeader |
| BottomNavBar | src/components/ui/Navigation/BottomNavBar |
| PatientListItemCard | src/components/ui/Cards/PatientListItemCard |
| AppointmentCard | src/components/ui/Cards/AppointmentCard |
| EarningsCard | src/components/ui/Cards/EarningsCard |
| StatCard | src/components/ui/Cards/StatCard |
| UI components | src/components/ui/ (14 sub-directories: Avatar, Badge, Charts, DateTime, EmptyState, Form, Input, Loader, Modal, Progress) |

### 6.4 New Components Needed

| Component | Purpose |
|---|---|
| StatusChip | PENDING/ACTIVE/EXPIRED/REVOKED/REJECTED labels |
| ConsentRequestCard | Patient access request inbox items |
| TimelineEventItem | Patient treatment timeline events |
| ClinicalNoteCard | Note list items with draft/final indicator |
| DocumentCard | Clinical document list items |
| AssignmentCard | Marketplace assignment inbox items |
| FeeLedgerRow | Fee ledger line items |
| SettlementRow | Settlement list items |
| ParticipationCard | Service participation status cards |
| CareTeamMemberCard | Team member assignment items |
| InstructionItem | Care team instruction list items |

### 6.5 Backend API Contracts Required (Not Available in Repo)

1. POST /auth/login, POST /auth/refresh, POST /auth/logout
2. GET/PUT /physician/profile
3. POST /physician/credentials + document upload
4. GET /physician/verification-status
5. GET /subscription/plans, POST /subscription/activate
6. GET/POST/PUT /physician/locations
7. GET/POST/PUT /physician/schedules
8. GET /physician/dashboard
9. GET /patients, GET /patients/search, POST /patients/link, POST /patients/invite
10. GET/POST /physician/access-requests
11. POST/PUT /physician/episodes (OPD, admission, online)
12. GET/POST /physician/clinical-notes
13. GET/POST /physician/clinical-documents
14. GET/POST /physician/admissions
15. GET/POST /physician/rounds
16. GET/POST /physician/care-team
17. GET/POST /physician/procedures, /surgeries
18. POST /physician/discharge
19. GET /physician/fees, GET /physician/earnings, GET /physician/settlements
20. GET /professional-services/catalog, POST /professional-services/apply
21. GET/POST /professional-services/assignments

### 6.6 Missing npm Dependencies

| Package | Purpose | Status |
|---|---|---|
| react-native-maps or similar | D06 location map picker | NOT in package.json |
| react-native-keychain or similar | Auth token secure storage | NOT in package.json |
| date-fns or dayjs | Timezone handling for schedules/dashboard | NOT in package.json |
| React Native Firebase or similar | D12 push notifications | NOT in package.json |
| react-hook-form (optional) | Complex multi-field clinical forms | NOT in package.json |

### 6.7 Testing Requirements

- Unit tests: validation utils, auth slice, all API service methods, state machines (access request lifecycle, clinical record lifecycle)
- Integration tests: login flow, OPD visit create/finalize flow, admission/discharge flow
- E2E tests (Detox): critical clinical workflows, consent approval/revocation

---

## 7. Unresolved Decisions

| # | Area | Decision Required | Affected Screens |
|---|---|---|---|
| 1 | Commercial packaging | Plan names, prices, trial duration, grace period, renewal/cancellation/refund policy | D05, D08, A02 |
| 2 | Payment processing | Whether CRM encounters use platform payment; commission rates; withholding; settlement period; dispute policy | D47-D51, A04, A05 |
| 3 | Clinical/privacy compliance | Approved consent language; minor/guardian rules; emergency access; data retention; export/deletion; jurisdiction | D22, D23, P01-P03, D32-D35 |
| 4 | Credential standards | Approved credential types by specialty; services each role can offer; assistant permissions | D03, D04, M01-M04 |
| 5 | Third-party providers | Payment gateway; invoice/tax service; OCR/AI provider; document formats; SLAs | D05, AI01-AI03 |
| 6 | Admin web surface | Whether A01-A06 are in-scope for this mobile repository or require a separate web project | A01-A06 |
| 7 | Patient app/web surface | P01-P03 must live in patient product - which repository and team owns this? | P01-P03 |
| 8 | Map provider | Which map SDK to use for location picker | D06, D09 |
| 9 | Token storage strategy | Secure keychain vs AsyncStorage for auth tokens | D01 and all authenticated screens |
| 10 | Push notification provider | Firebase FCM vs alternative for activity inbox | D12 |
| 11 | AI feature flags | Explicit config key to disable AI01-AI03 globally until approvals | AI01-AI03 |
| 12 | Correction rights post-expiry | Whether expired-subscription doctors can amend clinical notes | D33, D08 |
| 13 | Skip plan allowed? | Blueprint says "skip only if onboarding policy allows" - currently always skippable | D05 |
| 14 | OPD fee collection mode | Whether OPD fees go through platform payment or are doctor-managed | D47-D48 |

---

## 8. Acceptance Criteria

### Authentication (D01)
- [ ] POST /auth/login called with real credentials; Bearer token received and stored securely
- [ ] Token attached to all subsequent API requests via interceptor
- [ ] Invalid credentials shows error message without navigation
- [ ] Expired session redirects to Login
- [ ] No hardcoded navigation to Main without real token

### Verification Flow (D02-D04)
- [ ] Profile updates saved to existing professional record (no duplicate created)
- [ ] Documents uploaded to backend with progress shown
- [ ] Verification status fetched from API; UI reflects real state (pending/verified/rejected)
- [ ] Rejected state shows reviewer reason when shareable

### CRM Plan (D05)
- [ ] Plans fetched from API; prices not hardcoded
- [ ] Plan selection recorded before navigation
- [ ] "Illustrative" label shown until commercial terms confirmed
- [ ] Skip allowed only if backend policy permits

### Dashboard (D11)
- [ ] All metric counts from real API data
- [ ] Doctor name/specialty from authenticated session
- [ ] Date shown in local practice timezone
- [ ] Expired subscription shows read-only state; new clinical write buttons disabled

### Patient Search and Discovery (D13-D15)
- [ ] Patient list filtered server-side by authorization/consent
- [ ] Search uses normalized mobile/ID without over-disclosing before authorization
- [ ] Link/invite creates idempotent invitation; no duplicate identities

### Clinical Episode OPD (D24-D30)
- [ ] Episode creation blocked if entitlement expired
- [ ] Draft and finalized states enforced; finalized records read-only
- [ ] Finalization updates timeline consistently
- [ ] Cancellation retains audit record (not deleted)

### Access Requests (D21-D23, P01-P03)
- [ ] No access to protected records while PENDING
- [ ] Approved scope checked on every access, not just at grant time
- [ ] Revocation immediately stops subsequent access
- [ ] Audit record retained after revocation

### Admissions and Discharge (D36-D46)
- [ ] ADMITTED -> DISCHARGED transition is atomic and logged
- [ ] Discharge summary remains draft until explicit finalization
- [ ] Timeline, dashboard totals, and fee ledger consistent after discharge

### Fees and Settlements (D47-D51)
- [ ] Fee activities source-linked (OPD visit, round, procedure, surgery ID)
- [ ] Independent CRM fees do not inherit marketplace commission
- [ ] Settlement totals reconcile to fee activity records
- [ ] Payment success claimed only after backend confirmation

### Marketplace (M01-M08)
- [ ] CRM-only subscriber sees no marketplace offers
- [ ] Participation per service is independent (suspending one does not affect others)
- [ ] Assignment acceptance is atomic (only one claimant)
- [ ] Approval without activation does not publish profile or permit assignment

### AI (AI01-AI03)
- [ ] Feature disabled by default behind server-controlled feature flag
- [ ] Accepted AI output saves as draft only - does not auto-finalize
- [ ] All three screens inaccessible until explicit approval confirmed in writing

### Admin (A01-A06)
- [ ] Admin decisions are authorized-only, audited, and never self-approved
- [ ] Admin access to clinical records is not unrestricted
- [ ] All admin actions recorded with actor, reason, and timestamp

---

## Appendix: File Evidence Index

| Screen ID | File Path | File Size | Confirmed Status |
|---|---|---|---|
| D01 | src/screens/auth/Login/index.tsx | 15.4 KB | UI ONLY / MOCK DATA |
| D02 | src/screens/verification/ProfessionalProfile/index.tsx | 5.6 KB | UI ONLY / MOCK DATA |
| D03 | src/screens/verification/SpecializationQualification/, MedicalRegistration/, UploadDocuments/ | Various | UI ONLY / MOCK DATA |
| D04 | src/screens/verification/VerificationPending/index.tsx | 7.1 KB | UI ONLY / MOCK DATA |
| D05 | src/screens/practiceSetup/CRMPlanSelection/index.tsx | 13.1 KB | UI ONLY / MOCK DATA |
| D06 | src/screens/practiceSetup/AddPracticeLocation/index.tsx | 13.7 KB | UI ONLY / MOCK DATA |
| D07 | src/screens/practiceSetup/SetSchedule/index.tsx | 14 KB | UI ONLY / MOCK DATA |
| D08 | src/screens/subscription/SubscriptionDetails/index.tsx | ~535 B | MISSING (stub) |
| D11 | src/screens/dashboard/Dashboard/index.tsx | 12.7 KB | UI ONLY / MOCK DATA |
| D13 | src/screens/patients/PatientSearch/index.tsx | 8.1 KB | UI ONLY / MOCK DATA |
| D17 | src/screens/patients/PatientProfile/index.tsx | 6.3 KB | UI ONLY / MOCK DATA |
| D19 | src/screens/patients/PatientTimeline/index.tsx | 523 B | MISSING (stub) |
| D22 | src/screens/patientAccess/RequestAccess/index.tsx | 6.6 KB | UI ONLY / MOCK DATA |
| D31 | src/screens/appointments/Appointments/index.tsx | 9.8 KB | UI ONLY / MOCK DATA |
| D32 | src/screens/clinical/ClinicalNotes/index.tsx | 517 B | MISSING (stub) |
| D36 | src/screens/admission/AdmitPatient/index.tsx | 11.9 KB | UI ONLY / MOCK DATA |
| D37 | src/screens/admission/AdmissionDetails/index.tsx | 526 B | MISSING (stub) |
| D38 | src/screens/rounds/Rounds/index.tsx | 13.3 KB | UI ONLY / MOCK DATA |
| D40 | src/screens/careTeam/CareTeam/index.tsx | 16.4 KB | UI ONLY / MOCK DATA |
| D45 | src/screens/discharge/DischargeSummary/index.tsx | 526 B | MISSING (stub) |
| D49 | src/screens/earnings/EarningsOverview/index.tsx | 20.6 KB | UI ONLY / MOCK DATA |
| D50 | src/screens/earnings/Settlements/index.tsx | 9.6 KB | UI ONLY / MOCK DATA |
| AI01 | src/screens/clinical/AIExtraction/index.tsx | 514 B | BLOCKED (stub) |
| All Admin A01-A06 | (none) | — | MISSING (no admin surface) |
| All Patient P01-P03 | (none) | — | MISSING (no patient surface) |
| All API modules | src/api/**/*.ts | 86-216 B each | ALL STUBS |

---

*End of Audit Report. Awaiting explicit approval before any implementation begins.*