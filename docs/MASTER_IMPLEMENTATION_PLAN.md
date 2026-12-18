# HanuONE Doctor CRM — Master Implementation Plan

**Document Version:** 1.0  
**Effective Date:** 12 October 2026  
**Source Blueprint:** HanuONE_Doctor_CRM_Screen_Inventory_and_Design_Blueprint.md (v1.0, 09 Oct 2026)  
**Audit Reference:** docs/DOCTOR_CRM_AUDIT_AND_IMPLEMENTATION_PLAN.md  
**Repository:** `d:/HanuOneProfessionalApp`  
**Target Platform:** React Native 0.87 (Android & iOS)

---

## 1. Executive Summary & Purpose

This document serves as the **operational master roadmap** for transforming the HanuONE Doctor CRM mobile codebase from a prototype with UI shells and stubs into a fully functional, production-ready healthcare application.

It establishes an interactive, batch-by-batch delivery contract between the engineer/agent and the product reviewer. Every batch is systematically planned, implemented, verified in the emulator, and reviewed before advancing to the next batch.

---

## 2. Interactive "Next" Execution Protocol

To ensure rigorous quality control, zero code regression, and continuous alignment, all development follows this deterministic cycle:

```
+-------------------------------------------------------------------------+
|                              USER: "Next"                              |
+-------------------------------------------------------------------------+
                                    |
                                    v
+-------------------------------------------------------------------------+
| PHASE A: BATCH SPECIFICATION & PRE-FLIGHT                               |
| - Present targeted scope for Batch X (screens, files, models, UI specs) |
| - Define Redux state slices, actions, and selectors                     |
| - Define API endpoints & mock simulation schemas                        |
| - Review acceptance criteria and dependencies                           |
+-------------------------------------------------------------------------+
                                    |
                                    v
+-------------------------------------------------------------------------+
| PHASE B: ATOMIC IMPLEMENTATION                                          |
| - Implement reusable UI components according to design tokens           |
| - Create/update Redux slices and async thunks                           |
| - Implement API services with mock fallback                             |
| - Implement/refactor target screens with real state binding             |
| - Register screens in navigation stacks with strict route params        |
+-------------------------------------------------------------------------+
                                    |
                                    v
+-------------------------------------------------------------------------+
| PHASE C: VERIFICATION & COMPILATION CHECK                               |
| - Run TypeScript compiler (`npx tsc --noEmit`)                          |
| - Validate React Native bundling and emulator execution                 |
| - Ensure zero regressions in previously implemented batches             |
+-------------------------------------------------------------------------+
                                    |
                                    v
+-------------------------------------------------------------------------+
| PHASE D: BATCH REVIEW & SIGN-OFF                                        |
| - Present implementation summary and file diff manifest                 |
| - Provide step-by-step verification guide for emulator testing          |
| - Update Master Tracking Table to [x] Completed                         |
| - Await user review and prompt: "Next"                                |
+-------------------------------------------------------------------------+
```

---

## 3. Architecture Foundation Strategy (Batch 00)

Before screen-level workflows can operate reliably without crashes or mock leakage, the core infrastructure must be established in **Batch 00**:

1. **Storage Layer (`src/services/storage.ts`):**
   - Resilient key-value storage wrapper over `@react-native-async-storage/async-storage`.
   - Methods: `getToken()`, `setToken(token, refreshToken)`, `clearAuth()`, `getUserProfile()`, `setCache(key, val, ttl)`.

2. **Network Client with Dual-Mode Mock Interceptor (`src/api/client/`):**
   - Real Axios instance pointing to `baseURL`.
   - **Mock Service Interceptor:** When backend endpoints return 404 or when offline mode `USE_MOCK_API = true` is set, intercepts requests and serves high-fidelity fixture data with realistic network latency (300ms) and status codes (200, 201, 400, 401).
   - Authorization bearer token automatic injection.
   - Global 401 token refresh and redirect to login.

3. **Central Store Architecture (`src/store/`):**
   - Root reducer combining auth, physician, practice, patient, episode, clinical, rounds, billing, and settings.
   - Typed Redux hooks (`useAppDispatch`, `useAppSelector`).

4. **Design System & Base UI Primitives (`src/theme/`, `src/components/common/`):**
   - Palette: Primary `#1B4DFF`, Secondary `#00C2A8`, Dark Background `#0F172A`, Surface `#1E293B`, Borders `#334155`, Error `#EF4444`, Success `#10B981`.
   - Primitives: `Button`, `Input`, `Select`, `Card`, `Badge`, `Avatar`, `Header`, `Modal`, `StatusTag`, `EmptyState`, `SkeletonLoader`.

5. **Type-Safe Navigation Stacks (`src/navigation/`):**
   - Unified `RootStackParamList`, `AuthStackParamList`, `MainTabParamList`, `ClinicalStackParamList`.
   - Deep link schema and screen transition animations.

---

## 4. Master Batch Roadmap & Tracking Table

| Batch | Scope & Name | Screens Included | Status | Dependency |
|---|---|---|---|---|
| **Batch 00** | **Foundation & Core Architecture** | Core API, Storage, Store, Theme, Navigation | `[x] Completed` | None |
| **Batch 01** | **Identity & Professional Eligibility** | `D01`, `D02`, `D03`, `D04` | `[x] Completed` | Batch 00 |
| **Batch 02** | **CRM Plan & Practice Setup** | `D05`, `D06`, `D07` | `[x] Completed` | Batch 01 |
| **Batch 03** | **Subscription Confirmation & Home** | `D08`, `D09`, `D10` | `[x] Completed` | Batch 02 |
| **Batch 04** | **Notifications & Patient Discovery** | `D11`, `D12`, `D13`, `D14`, `D15` | `[x] Completed` | Batch 03 |
| **Batch 05** | **Patient Record Overview** | `D16`, `D17`, `D18`, `D19`, `D20` | `[x] Completed` | Batch 04 |
| **Batch 06** | **Doctor-to-Doctor Access Requests** | `D21`, `D22`, `D23` | `[x] Completed` | Batch 05 |
| **Batch 07** | **Patient-Side Consent Simulation** | `P01`, `P02`, `P03` | `[x] Completed` | Batch 06 |
| **Batch 08** | **Clinical Episode & Recording OPD** | `D24`, `D25`, `D26`, `D27` | `[x] Completed` | Batch 05 |
| **Batch 09** | **Prescription, Review & Teleconsult** | `D28`, `D29`, `D30`, `D31` | `[x] Completed` | Batch 08 |
| **Batch 10** | **Clinical Notes & Secure Documents** | `D32`, `D33`, `D34`, `D35` | `[x] Completed` | Batch 09 |
| **Batch 11** | **AI Document Assistant (Gated)** | `AI01`, `AI02`, `AI03` | `[x] Completed` | Batch 10 |
| **Batch 12** | **Admissions & Inpatient Rounds** | `D36`, `D37`, `D38`, `D39` | `[x] Completed` | Batch 05 |
| **Batch 13** | **Care-Team Assignments & Tasks** | `D40`, `D41`, `D42` | `[x] Completed` | Batch 12 |
| **Batch 14** | **Procedures, Surgeries & Discharge** | `D43`, `D44`, `D45`, `D46` | `[x] Completed` | Batch 13 |
| **Batch 15** | **Professional Fees & Earnings** | `D47`, `D48`, `D49`, `D50`, `D51` | `[x] Completed` | Batch 03, 08 |
| **Batch 16** | **Settlement Detail & Payouts** | `D52`, `D53`, `D54`, `D55`, `D56`, `D57` | `[x] Completed` | Batch 15 |
| **Batch 17** | **Marketplace Services & Enrollment**| `M01`, `M02`, `M03`, `M04` | `[x] Completed` | Batch 01, 15 |
| **Batch 18** | **Marketplace Assignment Operations** | `M05`, `M06`, `M07`, `M08` | `[x] Completed` | Batch 17 |
| **Batch 19** | **HanuONE Admin Operations & Audit** | `A01`, `A02`, `A03`, `A04`, `A05`, `A06` | `[x] Completed` | Batch 01, 18 |

---

## 5. Detailed Batch Specifications

### Batch 00: Foundation & Core Infrastructure
* **Objective:** Establish the foundational network, persistence, typing, and UI component layer that all 71 screens depend upon.
* **Key Deliverables:**
  - `src/services/storage.ts`: Secure local storage with AsyncStorage wrapper.
  - `src/api/client/apiClient.ts`: Base Axios client with request/response interceptors.
  - `src/api/mock/mockAdapter.ts`: Local mock interceptor router with realistic latency, fixtures, and failure handlers.
  - `src/theme/`: Comprehensive Design System (Colors, Typography, Spacing, Shadows).
  - `src/components/common/`: 10 core atomic UI components (`Button`, `Input`, `Header`, `Card`, `Badge`, `Avatar`, `Modal`, `EmptyState`, `Toast`, `Spinner`).
  - `src/store/`: Unified store configuration, typed `hooks.ts`, root reducer.
  - `src/navigation/NavigationTypes.ts`: Full route parameter mapping for all stacks.
* **Acceptance Criteria:**
  - TypeScript passes without errors.
  - App launches without crashes on emulator.
  - Common components render cleanly across screens.

---

### Batch 01: Identity & Professional Eligibility
* **Screens:**
  - `D01`: Sign in with HanuONE (Mobile/Email, OTP, Password, Biometric prompt).
  - `D02`: Complete professional profile (Personal info, medical title, bio, contact).
  - `D03`: Credentials and verification details (Medical council registration, degrees, certifications, document upload).
  - `D04`: Verification status and next steps (Pending approval, verified badge, resubmission banner).
* **State & API:**
  - Slices: `authSlice`, `verificationSlice`.
  - Endpoints: `POST /auth/login`, `POST /auth/verify-otp`, `GET /doctor/profile`, `PUT /doctor/profile`, `POST /doctor/credentials`, `GET /doctor/verification-status`.
* **Business Rules:**
  - Unverified doctors cannot access active clinical write actions; restricted to viewing verification status and practice setup preview.
  - File uploads validate max size (10MB) and format (PDF, JPG, PNG).

---

### Batch 02: CRM Plan & Practice Setup
* **Screens:**
  - `D05`: Choose a CRM plan (Starter, Professional, Enterprise tier cards, billing toggle, feature comparison).
  - `D06`: Add or edit practice location (Clinic/Hospital name, address, coordinates, consultation fee, facilities).
  - `D07`: Configure weekly schedule (Operating days, slot duration, break times, max patient cap).
* **State & API:**
  - Slices: `subscriptionSlice`, `practiceSlice`.
  - Endpoints: `GET /crm/plans`, `POST /crm/subscribe`, `GET /practice/locations`, `POST /practice/locations`, `PUT /practice/locations/:id`, `GET /practice/schedule`, `PUT /practice/schedule`.
* **Business Rules:**
  - At least one practice location and one schedule slot required to activate booking readiness.
  - Free trial logic auto-applied if eligible.

---

### Batch 03: Subscription Confirmation & Home
* **Screens:**
  - `D08`: Subscription status and entitlement (Active plan, renewal date, quota usage, upgrade CTA).
  - `D09`: Practice locations manager (List of clinics, toggle active/inactive, set primary).
  - `D10`: Setup complete (Success celebration screen, summary card, "Go to Dashboard" CTA).
* **State & API:**
  - Slices: `subscriptionSlice`, `practiceSlice`.
  - Endpoints: `GET /doctor/subscription`, `DELETE /practice/locations/:id`, `POST /doctor/onboarding-complete`.
* **Business Rules:**
  - Prevents returning to onboarding wizard once marked complete in Redux and local storage.

---

### Batch 04: Notifications & Patient Discovery `[x] Completed`
* **Screens:**
  - `D11`: Doctor dashboard (`src/screens/dashboard/Dashboard/index.tsx`) - Bound to Redux `auth.doctor` (Dr. Mohammed Kaif), active CRM subscription card with entitlement status, 6 quick actions grid (New OPD Visit, Patient Search, Add Patient, Today's Schedule, Admissions, Earnings), 2x2 today's overview counters, upcoming appointments list with patient navigation.
  - `D12`: Notifications and activity inbox (`src/screens/settings/Notifications/index.tsx`) - Categorized alerts (All, Urgent, Access Requests, Lab Results, System), mark all read action, unread counter pill, plus notification channel preferences toggle view matching the UI storyboard.
  - `D13`: Patient list (`src/screens/patients/PatientList/index.tsx`) - "My Patients" screen matching Screen 3 in visual storyboard. Filter pills (All, Recent, Follow-up), patient cards with status pills (Follow-up Due, OPD, Admissions, Procedure, Discharged), last visit dates, context action menus, and "+ Add / Invite Patient" floating CTA.
  - `D14`: Search and disambiguate patients (`src/screens/patients/PatientSearch/index.tsx`) - Disambiguation tabs (All, Exact Match, Similar), debounced search input by name, mobile (+91), or HanuONE ID (PAT-XXXXXX), and fallback "+ Add / Invite Patient" card.
  - `D15`: Link existing patient or invite new patient (`src/screens/patients/AddPatient/index.tsx`) - Segmented mode (Invite Existing vs Create New), mobile number verification with country code, full name, DOB, gender chips, customized SMS invitation preview card with character count, relationship type picker, blue consent callout notice, and Redux patient registration.
* **State & API:**
  - Slices: `authSlice`, `subscriptionSlice`, `notificationSlice`, `patientSlice`.
  - Endpoints: `GET /doctor/dashboard-summary`, `GET /notifications`, `POST /notifications/:id/read`, `POST /notifications/read-all`, `GET /patients`, `GET /patients/search`, `POST /patients/invite`, `POST /patients`.
* **Verification:**
  - `npx tsc --noEmit` passing with 0 errors.
  - Metro dev server responding with `HTTP 200 OK` on Android bundle.

---

### Batch 05: Patient Record Overview `[x] Completed`
* **Screens:**
  - `D16`: Invitation and patient-claim status (`src/screens/patients/PatientInvitations/index.tsx`) - Top 4 stats counters (Total 4, Pending 2, Claimed 1, Expired 1), segmented tabs (All, Pending, Claimed, Expired), claim code copy link, expiration countdown timer, Resend SMS action, Cancel invite modal.
  - `D17`: Patient overview (`src/screens/patients/PatientProfile/index.tsx`) - Pixel-perfect match for Screen 5 in `HanuONE Doctor CRM Workflow.png`. 4 quick action circular buttons (New Visit, Timeline, Documents, More), 4 subtabs (Overview, Timeline, Documents, Consent), Key Information card with edit link, amber Consent & Access card with View link, Active Care card with Follow-up Due badge, Medical Summary card, sticky dual action footer (`Start New Visit` & `View Full History`).
  - `D18`: Patient clinical summary (`src/screens/patients/PatientClinicalSummary/index.tsx`) - Critical allergy alert banner (Penicillin - Anaphylaxis risk), 6-tile vitals biometrics grid, chronic conditions with ICD-10 codes, active medication dosages & frequencies, past surgeries, family and social histories.
  - `D19`: Patient treatment timeline (`src/screens/patients/PatientTimeline/index.tsx`) - Interactive vertical connected timeline with category filter chips (All, Consultation, Investigation, Prescription, Admission, Procedure), icon nodes with vertical connector line, date/location/doctor metadata, and full clinical visit notes.
  - `D20`: Follow-ups and patients needing review (`src/screens/patients/FollowUpList/index.tsx`) - Match for Screen 4 in Batch 9/10 visual storyboard. Segmented counter tabs (`Due (5)`, `Upcoming (2)`, `Overdue (1)`), search bar by patient/condition, patient cards with relative due dates, reason tags, and direct telephone dialer integration.
* **State & API:**
  - Slices: `patientSlice` (invitations, followUps, clinicalSummaries, timelineEvents).
  - Endpoints: `GET /patients/invitations`, `POST /patients/invitations/:id/resend`, `DELETE /patients/invitations/:id`, `GET /patients/:id/summary`, `GET /patients/:id/timeline`, `GET /patients/follow-ups`.
* **Verification:**
  - `npx tsc --noEmit` passing with 0 errors.
  - Live Android emulator verified across D16, D17, D18, D19, and D20 screens.

---

### Batch 06: Doctor-to-Doctor Access Requests
* **Screens:**
  - `D21`: My patient-access requests (Outbound requests to view external doctor's records, status badges).
  - `D22`: Request cross-doctor record access (Access reason, duration picker: 24h/7d/30d, clinical necessity note).
  - `D23`: Access-request details and state (Approved/Pending/Expired status, audit trail, view records CTA).
* **State & API:**
  - Slices: `accessRequestSlice`.
  - Endpoints: `GET /access-requests`, `POST /access-requests`, `GET /access-requests/:id`.

---

### Batch 07: Patient-Side Consent Simulation
* **Screens & Simulators:**
  - `P01`: Patient access-request inbox (Simulated patient push notification & pending approval list).
  - `P02`: Review and approve/deny access (Granular consent toggles: full history vs specific episode, OTP verification).
  - `P03`: Consent history and revoke access (Audit of granted consents, 1-click revocation).
* **Scope Architecture:**
  - Implemented as a Developer/Simulation Modal or dedicated Dev Tools drawer inside the Doctor CRM app so developers and QA can instantly simulate the two-party consent handshake without switching devices.

---

### Batch 08: Clinical Episode & Recording OPD
* **Screens:**
  - `D24`: Start a care episode (Select patient, appointment type, chief complaint category).
  - `D25`: OPD visit draft (Visit metadata, visit timer, autosave status indicator).
  - `D26`: Complaint and examination (Vitals entry: BP, HR, Temp, SpO2, systemic examination tabs).
  - `D27`: Diagnosis and treatment plan (ICD-10 search, provisional vs differential diagnosis, management plan).
* **State & API:**
  - Slices: `clinicalEpisodeSlice`.
  - Endpoints: `POST /episodes`, `PUT /episodes/:id/draft`, `POST /episodes/:id/vitals`, `POST /episodes/:id/diagnoses`.

---

### Batch 09: Prescription, Review & Teleconsult
* **Screens:**
  - `D28`: Link or open prescription (Drug search, dosage, route, frequency, duration, food relation).
  - `D29`: Review and finalize OPD visit (Summary preview, digital signature, PDF generation trigger).
  - `D30`: OPD visit details and cancellation (Historical view, immutable lock, cancellation reason modal).
  - `D31`: Online consultations queue/context (Telehealth waiting room, video call launcher, patient chat context).
* **State & API:**
  - Slices: `prescriptionSlice`, `consultationSlice`.
  - Endpoints: `GET /medications/search`, `POST /episodes/:id/prescriptions`, `POST /episodes/:id/finalize`, `GET /consultations/queue`.

---

### Batch 10: Clinical Notes & Secure Documents
* **Screens:**
  - `D32`: Clinical notes list/editor (SOAP note templates, rich-text markdown editor, draft manager).
  - `D33`: Finalized note and amendment history (Lock banner, append amendment with timestamp & reason).
  - `D34`: Clinical documents list and upload (Lab reports, radiology, camera capture, categorization).
  - `D35`: Secure clinical document detail (Pinch-to-zoom image viewer, multi-page PDF reader, share securely).
* **State & API:**
  - Slices: `clinicalNotesSlice`, `documentSlice`.
  - Endpoints: `GET /clinical-notes`, `POST /clinical-notes`, `POST /clinical-notes/:id/amend`, `POST /documents/upload`, `GET /documents/:id`.

---

### Batch 11: AI Document Assistant (Gated & Compliant)
* **Screens:**
  - `AI01`: Submit document for AI extraction (OCR scan trigger, target document selection).
  - `AI02`: Review extracted information and summary (Side-by-side comparison of original scan vs AI parsed fields).
  - `AI03`: Accept or reject AI-assisted output (Doctor verification checkbox, field-level edit before committing to EHR).
* **Compliance:**
  - Strict feature flag `FEATURE_AI_ASSISTANT = true/false`.
  - Mandatory disclaimer: "AI assistance is non-diagnostic; physician verification required".

---

### Batch 12: Admissions & Inpatient Rounds
* **Screens:**
  - `D36`: Admissions list and admit patient (Bed/ward assignment, admitting diagnosis, estimated stay).
  - `D37`: Admission details (Inpatient board, daily progress notes, nursing chart link).
  - `D38`: Rounds list and create round (Scheduled daily rounds list, patient bed sequence).
  - `D39`: Round details (Bedside observation, medication adjustments, daily order sheet).
* **State & API:**
  - Slices: `admissionSlice`, `roundsSlice`.
  - Endpoints: `GET /admissions`, `POST /admissions`, `GET /admissions/:id`, `GET /rounds`, `POST /rounds`.

---

### Batch 13: Care-Team Assignments & Tasks
* **Screens:**
  - `D40`: Care-team overview (Attending physician, consulting specialists, resident doctors, assigned nurses).
  - `D41`: Assign care-team member and scope (Search staff directory, assign clinical scope, set primary contact).
  - `D42`: Care-team instructions (Structured orders: Vitals frequency, diet orders, stat medication orders).
* **State & API:**
  - Slices: `careTeamSlice`.
  - Endpoints: `GET /admissions/:id/care-team`, `POST /admissions/:id/care-team`, `POST /admissions/:id/instructions`.

---

### Batch 14: Procedures, Surgeries & Discharge
* **Screens:**
  - `D43`: Procedure records (Minor OPD procedures, OT scheduling, local anesthesia records).
  - `D44`: Surgery records (Operative notes, surgical team, implants logged, post-op instructions).
  - `D45`: Draft discharge summary (Auto-compiled summary of admission, course in hospital, discharge advice).
  - `D46`: Review and finalize discharge (Discharge sign-off, medicine reconciliation, follow-up scheduling).
* **State & API:**
  - Slices: `procedureSlice`, `dischargeSlice`.
  - Endpoints: `GET /procedures`, `POST /procedures`, `GET /surgeries`, `POST /surgeries`, `POST /admissions/:id/discharge`.

---

### Batch 15: Professional Fees, Earnings & Settlements
* **Screens:**
  - `D47`: Professional-fee ledger (Itemized breakdown of OPD, IPD, and procedure professional fees).
  - `D48`: Fee activity detail (Individual fee voucher, invoice number, payment mode, tax deduction).
  - `D49`: Earnings overview (Monthly income charts, collected vs pending balance, breakdown by location).
  - `D50`: Settlements list (Weekly/monthly payout batches, reference ID, status: Paid/Processing).
  - `D51`: Settlement detail (Payout breakdown, platform deductions, net credited bank amount).
* **State & API:**
  - Slices: `financeSlice`.
  - Endpoints: `GET /finance/ledger`, `GET /finance/earnings-summary`, `GET /finance/settlements`, `GET /finance/settlements/:id`.

---

### Batch 16: Settlement Detail & Service Participation
* **Screens:**
  - `D52`: Bank account and payout configuration (Account holder, IFSC, penny drop verification).
  - `D53`: Tax and invoice configuration (GSTIN, PAN details, automated tax invoice toggle).
  - `D54`: Dispute resolution for fees (Raise dispute on deductions, attach evidence, dispute chat).
  - `D55`: Historical statements & tax reports (Download monthly P&L statement, Form 16A download).
  - `D56`: Practice revenue comparison (Multi-clinic comparative metrics, patient volume vs revenue).
  - `D57`: Financial export and ledger download (CSV/PDF export of transaction history).
* **State & API:**
  - Slices: `financeSlice`, `payoutSlice`.
  - Endpoints: `POST /finance/bank-details`, `GET /finance/statements`, `POST /finance/disputes`.

---

### Batch 17: Marketplace Configuration & Assignments
* **Screens:**
  - `M01`: HanuONE professional service catalog (On-demand teleconsult, emergency on-call, second opinion).
  - `M02`: Service details and apply (Eligibility criteria, compensation terms, enrollment application).
  - `M03`: My service participations (Active marketplace services, availability toggle, performance rating).
  - `M04`: Per-service configuration (Custom pricing, active hours, auto-accept toggle).
* **State & API:**
  - Slices: `marketplaceSlice`.
  - Endpoints: `GET /marketplace/services`, `POST /marketplace/apply`, `GET /marketplace/my-services`, `PUT /marketplace/my-services/:id`.

---

### Batch 18: Marketplace Assignment Operations
* **Screens:**
  - `M05`: Service assignment inbox (Real-time incoming job offers with timer count-down).
  - `M06`: Assignment detail and matching explanation (Patient requirement, specialty match score, remuneration).
  - `M07`: Accept/reject assignment confirmation (Confirm acceptance or provide rejection reason).
  - `M08`: Active assignment and completion (In-progress consultation, complete milestone, mark done).
* **State & API:**
  - Slices: `marketplaceSlice`.
  - Endpoints: `GET /marketplace/assignments`, `POST /marketplace/assignments/:id/accept`, `POST /marketplace/assignments/:id/complete`.

---

### Batch 19: HanuONE Admin Portal Integration / Simulation
* **Screens & Operations:**
  - `A01`: Admin professional verification queue (Review uploaded licenses, approve/reject doctor KYC).
  - `A02`: Admin CRM plan and entitlement management (Configure plan pricing, grant custom quotas).
  - `A03`: Admin marketplace participation review (Vet doctor applications for marketplace programs).
  - `A04`: Assignment operations console (Monitor live marketplace assignment fulfillment).
  - `A05`: Financial reconciliation console (Trigger batch payouts, reconcile gateway discrepancies).
  - `A06`: Security and access audit viewer (Immutable log of who accessed which patient record and when).
* **Delivery Scope:**
  - Implemented as an Admin Simulator Sandbox module within the app for local debugging and QA verification, while documenting REST contracts for the standalone Admin Web Portal.

---

## 6. Development Rules & Engineering Standards

1. **Strict TypeScript:**
   - Every interface must be typed. Zero `any` in Redux actions, API payloads, or navigation route params.
2. **Offline-First Mock Interceptor:**
   - Every API call must seamlessly return typed fixture data when no live backend is available.
   - The app must never freeze, crash, or show an unhandled rejection because of a network error.
3. **Design System & Aesthetics:**
   - Modern, high-contrast, clean healthcare UI adhering to design tokens.
   - Smooth transitions, clear visual hierarchies, accessible touch targets (minimum 44x44pt).
4. **State Normalization:**
   - Store normalized entities in Redux (`byId`, `allIds`) for complex entities (patients, appointments, episodes).
5. **Continuous Verification:**
   - Every batch must be verified with `npx tsc --noEmit` and running in the active emulator before sign-off.

---

## 7. Starting Execution

* **Next Step:** Prompt **"Next"** or confirm to begin **Batch 00: Foundation & Core Infrastructure** (Storage, API Client & Mock Adapter, Store Hooks, Theme, Base Components, Navigation Types).
