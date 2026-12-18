**HANUONE  /  DOCTOR CRM** 

#### **PRODUCT DESIGN BLUEPRINT** 

# **HanuONE Doctor CRM** 

Screen Inventory, Sequence & Functional Specification 

##### **Purpose** 

A complete, sequence-based screen plan for creating the HanuONE Doctor CRM mobile and web layouts in batches of 3-5 screens per image. It translates the supplied business model into screen-level design requirements; it is not an implementation authorization. 

Version 1.0  |  Prepared 09 October 2026 Primary source: DOCTOR_CRM_BUSINESS_MODEL.pdf, proposal dated 30 September 2026. 

Audience: Product design, UX/UI, frontend, backend, QA, clinical operations and HanuONE administration. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 1 

**HANUONE  /  DOCTOR CRM** 

## **1. How to use this blueprint** 

Use this document before generating UI mockups. Each batch groups 3-5 related screens that can be rendered together in a single image. Mockups should follow this screen order, use consistent shared components, and show plausible dummy records without treating illustrative commercial values as approved terms. 

##### **Source fidelity rule** 

The PDF is a proposal, not proof that features already exist. Business rules below are source-derived unless explicitly labelled as a design recommendation or open decision. Exact field-level clinical forms, commercial prices, consent language, and admin permission matrices remain unresolved where the source does not specify them. 

### **Evidence labels** 

|**Label**|**Meaning**|**How designers should use it**|
|---|---|---|
|Source requirement|Behavior explicitly stated in the supplied<br>business model.|Treat it as a must-cover rule in the screen<br>flow and show relevant states.|
|Design recommendation|A suggested screen composition or<br>navigation element needed to present the<br>source behavior.|Use as a practical starting point; validate<br>with product/design stakeholders.|
|Open decision|The PDF says the policy, contract,<br>provider or exact interface remains to be<br>approved.|Use neutral placeholders; do not imply a<br>final policy or price.|



### **Product boundaries** 

- Separate Doctor CRM frontend and physician domain under /api/v1/physician; reuse the existing HanuONE backend and identity infrastructure. 

- One professional identity across multiple practice locations; one shared patient identity across locations and doctors. 

- CRM subscription, marketplace participation, and patient recurring-service subscription are independent commercial relationships. 

- Clinical access is enforced on every backend request; screen visibility is not authorization. 

- Reuse existing consultation and prescription engines. Do not create duplicates. 

- Out of scope: full hospital bed inventory, theatre/stock management, internal pharmacy, procurement, payroll, hospital ERP/accounting, duplicate patient master or second authentication system. 

## **2. Scope at a glance** 

The planned inventory contains 71 screens across 19 mockup batches. The bulk of the design is doctor-facing. Three screens cover patient-owned access consent because the source explicitly identifies missing patient-side approval/revocation controls. Six operations screens cover admin and finance workflows needed to operate the business model. 

|**Surface / role**|**What it covers**|**Design treatment**|
|---|---|---|
|Doctor mobile app|Onboarding, practice setup, dashboard,<br>patients, clinical work, care teams, fees<br>and service assignments.|Primary visual mockup target; mobile-<br>first layouts.|



HanuONE Doctor CRM  |  Screen Blueprint  |  Page 2 

**HANUONE  /  DOCTOR CRM** 

|**Surface / role**|**What it covers**|**Design treatment**|
|---|---|---|
|Doctor web portal|Same clinical/business workflows with<br>room for denser tables, timelines and<br>multi-column forms.|Responsive adaptation of the same<br>permissions and rules.|
|Patient app/web (adjacent shared<br>product)|Access-request inbox, approve/deny,<br>consent history and revocation.|Design as patient-owned screens, not as<br>doctor CRM screens.|
|HanuONE admin web|Verification, subscription entitlement,<br>participation approval, assignment<br>operations, reconciliation and audits.|Desktop-first internal console with<br>restricted role-based access.|



## **3. Screen navigation and cross-cutting rules** 

### **Primary doctor navigation (design proposal)** 

|**Navigation area**|**Core destinations**|
|---|---|
|Home|Dashboard, notifications, today’s activity, quick actions.|
|Patients|Patient list/search, overview, summary, timeline,<br>consent/access requests.|
|Clinical work|Start episode, OPD, consultation, notes, documents, admissions,<br>rounds, procedures, surgeries, discharge.|
|Practice|Locations, schedules, profile and credentials.|
|Earnings|Fee ledger, earnings breakdown, settlements.|
|HanuONE services|Service catalog, participations, service configuration and<br>assignments.|
|Account|Subscription/entitlement, profile and existing HanuONE<br>account/session settings.|



### **Common screen behaviors** 

- Use explicit loading, empty, failure, validation, read-only/restricted and success states where applicable. 

- Display patient and clinical details only when the current doctor, care-team assignment, source record and consent rules permit access. 

- Clinical screens distinguish draft from finalized. Corrections must be attributed, dated and append-only; finalized records are not silently overwritten. 

- Use the local practice date/timezone for schedules, daily dashboard metrics and timeline ordering. 

- Use confirmations for consequential transitions such as finalizing a visit, discharging an admission, revoking consent or accepting an assignment. 

- Use safe notification previews and minimal pre-consent patient information. 

- Every actionable screen needs server-side permission, entitlement, state-transition and audit checks. Do not design client-side buttons as the security boundary. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 3 

**HANUONE  /  DOCTOR CRM** 

## **4. Shared visual system for subsequent mockups** 

|**Element**|**Guideline**|
|---|---|
|Visual direction|Clean healthcare interface; white and very pale mint surfaces;<br>deep teal primary actions; navy headings; muted slate helper<br>text; modest soft shadows.|
|Typography|Readable sans-serif; short headings; form labels above inputs;<br>error text close to the field.|
|Cards|Rounded corners and consistent spacing. Use cards for plan<br>choices, locations, patient summaries, fee rows and<br>assignments.|
|Status chips|Use clear text labels for pending, active, expired, revoked,<br>rejected, completed and failed; never rely on color alone.|
|Buttons|One primary action per screen where possible. Secondary<br>actions should not resemble the primary CTA.|
|Data display|Use realistic but fictional patient/professional names and IDs.<br>Do not use real patient data.|
|Prices and plan names|Illustrative only until plan, tax, billing and commercial terms<br>are approved.|
|Clinical content|Use plausible placeholder copy, not medical advice or a final<br>clinical recommendation. Do not imply AI content is<br>automatically final.|
|Responsive web|Keep the same business logic; use wider tables and split panels<br>when useful. Do not broaden permissions on web compared<br>with mobile.|



## **5. Mockup batch plan (3-5 screens per image)** 

Generate one image per batch. Each image should show the specified screens side-by-side in a consistent device frame. Arrows may show progression where useful. Do not reproduce an earlier reference image exactly; use it for palette and visual direction, then create new screen compositions following this inventory. 

|**Batch**|**Flow**|**Count**|**Screen IDs**|**Screens in sequence**|
|---|---|---|---|---|
|BATCH 01|Identity and professional<br>eligibility|4 screens|D01 / D02 / D03 / D04|Sign in with HanuONE;<br>Complete professional<br>profile; Credentials and<br>verification details;<br>Verification status and<br>next steps|
|BATCH 02|CRM plan and practice<br>setup|3 screens|D05 / D06 / D07|Choose a CRM plan; Add<br>or edit practice location;<br>Configure weekly<br>schedule|
|BATCH 03|Subscription<br>confirmation and home|4 screens|D08 / D09 / D10 / D11|Subscription status and<br>entitlement; Practice<br>locations manager; Setup<br>complete; Doctor|



HanuONE Doctor CRM  |  Screen Blueprint  |  Page 4 

**HANUONE  /  DOCTOR CRM** 

|**Batch**|**Flow**|**Count**|**Screen IDs**|**Screens in sequence**|
|---|---|---|---|---|
|||||dashboard|
|BATCH 04|Notifications and patient<br>discovery|4 screens|D12 / D13 / D14 / D15|Notifications and activity<br>inbox; Patient list;<br>Search and disambiguate<br>patients; Link existing<br>patient or invite new<br>patient|
|BATCH 05|Patient record overview|4 screens|D16 / D17 / D18 / D19|Invitation and patient-<br>claim status; Patient<br>overview; Patient clinical<br>summary; Patient<br>treatment timeline|
|BATCH 06|Follow-up and doctor-to-<br>doctor access requests|4 screens|D20 / D21 / D22 / D23|Follow-ups and patients<br>needing review; My<br>patient-access requests;<br>Request cross-doctor<br>record access; Access-<br>request details and state|
|BATCH 07|Patient-side consent|3 screens|P01 / P02 / P03|Patient access-request<br>inbox; Review and<br>approve/deny access;<br>Consent history and<br>revoke access|
|BATCH 08|Starting a clinical<br>episode and recording<br>OPD|4 screens|D24 / D25 / D26 / D27|Start a care episode; OPD<br>visit draft; Complaint<br>and examination;<br>Diagnosis and treatment<br>plan|
|BATCH 09|Prescription, review and<br>online consultation|4 screens|D28 / D29 / D30 / D31|Link or open<br>prescription; Review and<br>finalize OPD visit; OPD<br>visit details and<br>cancellation; Online<br>consultations<br>queue/context|
|BATCH 10|Clinical notes and secure<br>documents|4 screens|D32 / D33 / D34 / D35|Clinical notes list/editor;<br>Finalized note and<br>amendment history;<br>Clinical documents list<br>and upload; Secure<br>clinical document detail|
|BATCH 11|Optional AI document<br>assistance|3 screens|AI01 / AI02 / AI03|Submit document for AI<br>extraction; Review<br>extracted information<br>and summary; Accept or<br>reject AI-assisted output|
|BATCH 12|Admissions and rounds|4 screens|D36 / D37 / D38 / D39|Admissions list and<br>admit patient; Admission<br>details; Rounds list and<br>create round; Round<br>details|
|BATCH 13|Care-team assignments|3 screens|D40 / D41 / D42|Care-team overview;|



HanuONE Doctor CRM  |  Screen Blueprint  |  Page 5 

**HANUONE  /  DOCTOR CRM** 

|**Batch**|**Flow**|**Count**|**Screen IDs**|**Screens in sequence**|
|---|---|---|---|---|
||and instructions|||Assign care-team<br>member and scope;<br>Care-team instructions|
|BATCH 14|Procedures, surgeries<br>and discharge|4 screens|D43 / D44 / D45 / D46|Procedure records;<br>Surgery records; Draft<br>discharge summary;<br>Review and finalize<br>discharge|
|BATCH 15|Professional fees,<br>earnings and settlements|4 screens|D47 / D48 / D49 / D50|Professional-fee ledger;<br>Fee activity detail;<br>Earnings overview;<br>Settlements list|
|BATCH 16|Settlement detail and<br>service participation|4 screens|D51 / M01 / M02 / M03|Settlement detail;<br>HanuONE professional<br>service catalog; Service<br>details and apply; My<br>service participations|
|BATCH 17|Marketplace<br>configuration and<br>assignments|4 screens|M04 / M05 / M06 / M07|Per-service<br>configuration; Service<br>assignment inbox;<br>Assignment detail and<br>matching explanation;<br>Accept/reject assignment<br>confirmation|
|BATCH 18|Active assignment and<br>HanuONE admin|4 screens|M08 / A01 / A02 / A03|Active assignment and<br>completion; Admin<br>professional verification<br>queue; Admin CRM plan<br>and entitlement<br>management; Admin<br>marketplace<br>participation review|
|BATCH 19|Assignment operations,<br>reconciliation and audit|3 screens|A04 / A05 / A06|Assignment operations<br>console; Financial<br>reconciliation console;<br>Security and access audit<br>viewer|



## **6. Screen-by-screen specifications** 

The detailed sequence below is the reference for designing each screen. Screen IDs are stable identifiers for feedback and mockup revisions. Any exact route names, field-level DTOs or clinical vocabulary not supplied by the source must be confirmed with product/clinical owners before implementation. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 6 

**HANUONE  /  DOCTOR CRM** 

## **BATCH 01 - Identity and professional eligibility** 

_Surface: Doctor mobile + responsive web  |  Mockup size: 4 screens_ 

### **D01  |  Sign in with HanuONE** 

**Purpose:** Enter the existing HanuONE identity system; do not create a second authentication service. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Brand/header; existing sign-in form or hand-off; help link; session/security message. 

**Data and fields:** Existing HanuONE login fields and verification steps as supported by the shared auth flow. Do not invent a separate Doctor CRM password. 

**Primary actions:** Sign in; continue through the existing identity flow; recover access through existing account support. 

**Business rules and validation:** Use the existing Bearer access token and active-session model. The CRM must reuse authentication and session infrastructure. 

**States to design:** Default; loading; invalid credentials; expired session; locked/rate-limited; service unavailable. 

### **D02  |  Complete professional profile** 

**Purpose:** Capture missing professional profile information on the existing professional identity. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Progress header; personal/professional identity summary; specialty; qualifications; registration; supported consultation modes; save action. 

**Data and fields:** Existing professional profile fields, qualifications, specialty, registration details and supported modes. Exact required fields depend on specialty and policy. 

**Primary actions:** Save and continue; save draft if permitted; return to profile. 

**Business rules and validation:** Edit the existing professional record. Do not create a separate doctor master. Profile completion is distinct from verification and CRM subscription. 

**States to design:** Incomplete; saved; required field missing; validation error; submission pending verification. 

### **D03  |  Credentials and verification details** 

**Purpose:** Collect or display evidence needed for professional verification. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Credential list; registration number; issuing body; specialty; expiry/evidence where applicable; document upload area if supported; verification notice. 

**Data and fields:** Qualifications, specialty, registration and supporting information. Credential standards and exact document requirements remain to be approved by specialty. 

**Primary actions:** Submit/update details; view verification status; replace requested evidence. 

**Business rules and validation:** Only validated credentials establish relevant clinical privileges. A subscription or role label cannot grant clinical privileges. 

**States to design:** Not submitted; under review; verified; rejected/needs correction; expired or suspended if policy supports it. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 7 

**HANUONE  /  DOCTOR CRM** 

### **D04  |  Verification status and next steps** 

**Purpose:** Explain what the professional can do now and what remains blocked. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Status banner; submitted credential checklist; reviewer note/reason if shareable; next-step guidance; links to profile and plan setup. 

**Data and fields:** Current verification state and the professional data already held by HanuONE. 

**Primary actions:** Correct details; review submitted information; proceed to CRM setup where allowed. 

**Business rules and validation:** Verification remains independent of subscription. Do not imply that an active CRM plan makes the doctor verified or marketplace eligible. 

**States to design:** Pending; verified; rejected; review required; restricted. 

## **BATCH 02 - CRM plan and practice setup** 

_Surface: Doctor mobile + responsive web  |  Mockup size: 3 screens_ 

### **D05  |  Choose a CRM plan** 

**Purpose:** Select a CRM entitlement plan or trial where offered. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Monthly/yearly selector only if commercial terms are approved; plan cards; included capabilities; current selection; continuation CTA. 

**Data and fields:** Plan name, billing period, price, included feature limits and terms. Any prices in mockups must be marked illustrative until approved. 

**Primary actions:** Select plan; continue; skip only if the approved onboarding policy allows it. 

**Business rules and validation:** Plan names, prices, taxes, trial/grace rules and renewal terms are unresolved in the source. Plan selection does not grant partner status or verification. 

**States to design:** Available plans; selected plan; no plans available; admin-activation required; terms not finalized. 

### **D06  |  Add or edit practice location** 

**Purpose:** Create a site where the doctor provides care. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Location type selector; name; address/contact fields; map picker; coordinates; primarylocation toggle; save CTA. 

**Data and fields:** CLINIC / HOSPITAL / VISITING_LOCATION; name; address; city/state/pincode; contact; map coordinates; primary flag. 

**Primary actions:** Save location; cancel; mark as primary; edit later. 

**Business rules and validation:** The location records where care happened; it does not own patient identity/history. Inactive sites must not be offered for new work where rules prohibit it. 

**States to design:** New; editing; saved; invalid address; duplicate/warning; inactive. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 8 

**HANUONE  /  DOCTOR CRM** 

### **D07  |  Configure weekly schedule** 

**Purpose:** Set location-specific OPD and/or online availability. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Selected location card; consultation type OPD/online/both; weekday switches; one or more time intervals; copy-to-days; leave/inactive controls; online slot duration when relevant. **Data and fields:** Day, enabled flag, time intervals, timezone, supported consultation mode, online slot duration. The 30-minute value in the reference image is illustrative. 

**Primary actions:** Add/remove time interval; copy schedule; save schedule. 

**Business rules and validation:** Validate overlaps, slot conflicts, inactive locations, leave and local timezone. CRM schedules do not automatically become marketplace availability. 

**States to design:** No hours; valid schedule; overlapping intervals; location inactive; schedule saved. 

## **BATCH 03 - Subscription confirmation and home** 

_Surface: Doctor mobile + responsive web  |  Mockup size: 4 screens_ 

### **D08  |  Subscription status and entitlement** 

**Purpose:** Show current CRM access and its limits. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Plan/status card; start/end dates; entitlement summary; admin activation note; billing/renewal area only if implemented. 

**Data and fields:** Trial/active/grace-if-approved/expired/suspended/cancelled state; plan; start/end dates; entitlement features. 

**Primary actions:** View plan; contact admin; renew/manage billing only after payment provider and policy are approved. 

**Business rules and validation:** Initially, plans and dates are admin-managed with audit history. Expiry permits authorized own-record read/export but blocks new clinical writes. Consent revocation still applies. 

**States to design:** Trial; active; expired/read-only; suspended; cancelled; activation pending. 

### **D09  |  Practice locations manager** 

**Purpose:** Review and manage all the doctor's practice sites. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Location cards; type/status; address; primary indicator; schedule summary; add-location CTA. 

**Data and fields:** Saved locations and their schedule/status summaries. 

**Primary actions:** Add; edit; make primary; deactivate/reactivate where policy allows; open schedule editor. **Business rules and validation:** One professional can have multiple sites. Do not create site-specific patient masters. Marketplace availability requires separate service configuration. 

**States to design:** No locations; one or more locations; inactive site; save failure. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 9 

**HANUONE  /  DOCTOR CRM** 

### **D10  |  Setup complete** 

**Purpose:** Summarize onboarding completion and guide the doctor to the dashboard. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Completion checklist for profile, verification, plan, location and schedule; outstanding items; go-to-dashboard CTA. 

**Data and fields:** Actual profile/verification/entitlement/location/schedule status. 

**Primary actions:** Open dashboard; finish missing setup item. 

**Business rules and validation:** Do not show setup as fully complete if required credentials or admin activation remain pending. A setup-complete state does not imply marketplace enrollment. **States to design:** Complete; partially complete; pending review; CRM activation pending. 

### **D11  |  Doctor dashboard** 

**Purpose:** Provide a truthful daily view of practice operations and earnings. 

**Surface:** Doctor mobile + responsive web **Layout and components:** Today date/location context; OPD, online, follow-up, admitted and review-needed counts; rounds/procedures/surgeries; locations and care-team assignments; today's fees; shortcuts. 

**Data and fields:** Derived counts and ledger totals for the doctor's authorized scope and local practice timezone. **Primary actions:** Open patient/visit lists; view admissions; review follow-ups; open fee/earnings view. 

**Business rules and validation:** All metrics derive from source records, obey permissions and timezone, and reconcile to the fee ledger. No hard-coded counters. 

**States to design:** Populated; empty day; partial data/error; expired subscription with read-only access. 

## **BATCH 04 - Notifications and patient discovery** 

_Surface: Doctor mobile + responsive web  |  Mockup size: 4 screens_ 

### **D12  |  Notifications and activity inbox** 

**Purpose:** Surface relevant care, access, assignment and operational events. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Grouped notification list; timestamp; event type; minimal safe preview; unread marker; filter if needed. 

**Data and fields:** Notification type, source reference, status, timestamp, safe summary. 

**Primary actions:** Open related record; mark read if supported; adjust preferences only if implemented. **Business rules and validation:** Do not expose protected medical details in notification previews beyond the recipient's authorization. Assignment and consent decisions should generate notifications. **States to design:** Unread/read; empty; loading; related record no longer accessible. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 10 

**HANUONE  /  DOCTOR CRM** 

### **D13  |  Patient list** 

**Purpose:** Show only patients the doctor may access. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Search bar; filters such as active relationship/recent care where useful; patient rows with minimal identifiers and latest authorized event; add/link CTA. 

**Data and fields:** Patient ID, name and minimal identifying data, relationship status and authorized summary fields. **Primary actions:** Open patient; search; add/link patient. 

**Business rules and validation:** List results must be filtered by an authorized relationship or consent. Do not reveal other doctors' protected notes through list summaries. 

**States to design:** Empty; populated; loading; permission-filtered; connection error. 

### **D14  |  Search and disambiguate patients** 

**Purpose:** Find an existing identity before creating an invitation or link. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Search by normalized mobile, HanuONE Patient ID or name; limited match results; explicit selection for ambiguous matches. 

**Data and fields:** Normalized mobile, patient ID, name, minimal disambiguating information. **Primary actions:** Select existing patient; refine search; begin safe review for uncertain match. 

**Business rules and validation:** Minimize disclosure before authorization. Search before adding; uncertain matches must go through a privacy-preserving review/merge process. 

**States to design:** No match; single match; multiple matches; invalid search; restricted result. 

### **D15  |  Link existing patient or invite new patient** 

**Purpose:** Connect the doctor to the canonical patient identity or start a pending-claim invitation. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Selected match confirmation or invite form; destination/identity field; relationship purpose/context; clear verification and consent explanation. 

**Data and fields:** Patient match reference or invitation details; invitation source; doctor/location relationship context. **Primary actions:** Link existing patient; send invitation; cancel; review potential duplicate. 

**Business rules and validation:** Do not create a usable account or infer consent from a supplied phone number. Invitation creation must be idempotent and claim requires patient verification. 

**States to design:** Linked; invitation pending; verification required; duplicate suspected; invitation failure. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 11 

**HANUONE  /  DOCTOR CRM** 

## **BATCH 05 - Patient record overview** 

_Surface: Doctor mobile + responsive web  |  Mockup size: 4 screens_ 

### **D16  |  Invitation and patient-claim status** 

**Purpose:** Track whether an invited patient has verified and claimed the shared identity. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Invitation status; sent date/channel if known; minimal patient identifier; next steps; resend/cancel controls only if approved. 

**Data and fields:** Pending-claim identity, invitation and verification status, source and timestamps. 

**Primary actions:** View status; resend or cancel invitation if permitted; return to patient list. 

**Business rules and validation:** Retries must not create duplicate identities/invitations. Until identity verification, do not imply a verified account or broad consent. 

**States to design:** Pending; claimed/verified; expired; failed; cancelled. 

### **D17  |  Patient overview** 

**Purpose:** Give a compact entry point to the patient's authorized care at this doctor. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Patient identity card; relationship/context; recent authorized encounters; active admission/follow-up indicators; actions to start episode, view timeline or access requests. 

**Data and fields:** Canonical patient identity, treating relationship status, own authorized source records. 

**Primary actions:** Start episode; view summary; timeline; notes; request access to another doctor's records. 

**Business rules and validation:** Display only authorized data. Relationship access covers the doctor's relevant history, not every record authored by others. 

**States to design:** Authorized relationship; limited identity-only view; consent pending; access denied/revoked. 

### **D18  |  Patient clinical summary** 

**Purpose:** Summarize the doctor's relevant patient history without bypassing record permissions. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Demographics as permitted; recent visits, diagnoses/treatment summaries, prescriptions, investigations, admissions and follow-ups as authorized. 

**Data and fields:** Only fields already supported by approved clinical records and access rights. 

**Primary actions:** Open source record; view timeline; start a new encounter. 

**Business rules and validation:** Summary sections must be independently permission-filtered. Do not copy protected notes from other doctors into a wider summary. 

**States to design:** Available; partial/no history; some sections withheld; consent expired. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 12 

**HANUONE  /  DOCTOR CRM** 

### **D19  |  Patient treatment timeline** 

**Purpose:** Show chronological clinical events with links to source records. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Chronological grouped events: OPD, consultation/prescription, admission, round, procedure, surgery, discharge, follow-up. 

**Data and fields:** Event date/time, type, source record ID/link, safe label and status. 

**Primary actions:** Open authorized source record; filter by event type/date if implemented. 

**Business rules and validation:** Timeline entries reference source records and do not duplicate full protected notes. Each event visibility follows its source permission. 

**States to design:** Timeline populated; empty; filtered; events withheld by permission; source unavailable. 

## **BATCH 06 - Follow-up and doctor-to-doctor access requests** 

_Surface: Doctor mobile + responsive web  |  Mockup size: 4 screens_ 

### **D20  |  Follow-ups and patients needing review** 

**Purpose:** Help the doctor find patients requiring review based on source records. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Due/overdue/upcoming groups; patient; due date; source visit/discharge; authorized status summary. 

**Data and fields:** Follow-up date, source episode/discharge/visit, patient and status. 

**Primary actions:** Open patient/source; record follow-up through a valid clinical workflow. 

**Business rules and validation:** Queue entries must be derived from underlying records and respect timezone and access rules. Do not let the queue itself expose protected information. 

**States to design:** No follow-ups; due today; overdue; completed; permission-limited. 

### **D21  |  My patient-access requests** 

**Purpose:** Track requests made to view another doctor's protected records. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Request list with patient-safe identifier, source doctor, scope summary, purpose, date, expiry and state. 

**Data and fields:** Recipient, source doctor, record categories, date range, purpose, expiry, request state. 

**Primary actions:** Open request; cancel while pending if permitted; view approved scope or rejection/expiry result. **Business rules and validation:** States include pending, approved, denied, cancelled, expired and revoked. No access while pending or after revocation/expiry. 

**States to design:** Empty; pending; approved; denied; cancelled; expired; revoked. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 13 

**HANUONE  /  DOCTOR CRM** 

### **D22  |  Request cross-doctor record access** 

**Purpose:** Ask for a specific, bounded scope of another doctor's records. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Patient/source doctor selector; category checkboxes; date range; purpose; expiry; permitted-use acknowledgement; submit review. 

**Data and fields:** Recipient doctor, source doctor, categories, date range, purpose, expiry and any approved permitteduse statement. 

**Primary actions:** Submit request; save/cancel if drafts are supported. 

**Business rules and validation:** Request must be explicit and scoped. The patient or authorized representative decides; request submission does not grant access. 

**States to design:** Validation error; submitted/pending; duplicate request; patient not eligible/identity uncertain. 

### **D23  |  Access-request details and state** 

**Purpose:** Explain the request lifecycle and exactly what is authorized. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Request timeline; participants; status; requested versus approved scope; decision and expiry details; cancel/re-request path as applicable. 

**Data and fields:** Immutable request history, decision, scope, purpose and timestamps. 

**Primary actions:** Cancel pending request; open permitted records when approved; request a new scope after expiry/revocation. 

**Business rules and validation:** Actual accessible scope must match granted scope, not merely the originally requested scope. 

**States to design:** Pending; approved; denied; cancelled; expired; revoked. 

## **BATCH 07 - Patient-side consent** 

_Surface: Patient app/web surface; adjacent to CRM, not doctor-owned UI  |  Mockup size: 3 screens_ 

### **P01  |  Patient access-request inbox** 

**Purpose:** Let the patient see requests to share records with another doctor. 

**Surface:** Patient app/web surface; adjacent to CRM, not doctor-owned UI 

**Layout and components:** Request cards with requesting doctor, source doctor, categories, period, purpose, expiry and status; notification entry. 

**Data and fields:** Request metadata needed for an informed decision, without disclosing the protected records themselves. 

**Primary actions:** Review request; approve/deny; open consent history. 

**Business rules and validation:** This patient-owned inbox is an explicit gap identified by the source model; pending requests grant no record access. 

**States to design:** No requests; pending; decided; expired; invalid requester. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 14 

**HANUONE  /  DOCTOR CRM** 

### **P02  |  Review and approve/deny access** 

**Purpose:** Give the patient a clear decision on the exact access scope. 

**Surface:** Patient app/web surface; adjacent to CRM, not doctor-owned UI 

**Layout and components:** Doctor identity; requested record categories; date range; purpose; expiry; implications; approve and deny actions. 

**Data and fields:** Exact recipient, source, scope, purpose, period, expiry and authorized representative proof where applicable. 

**Primary actions:** Approve; deny; return without decision. 

**Business rules and validation:** Only the patient or an appropriately authorized representative may decide. Decisions must be logged and trigger notifications. 

**States to design:** Pending decision; approved; denied; expired before decision; representative authorization required. 

### **P03  |  Consent history and revoke access** 

**Purpose:** Show granted permissions and allow subsequent access to be revoked. 

**Surface:** Patient app/web surface; adjacent to CRM, not doctor-owned UI 

**Layout and components:** Active/ended consent groups; doctor; scope; purpose; validity; decision history; revoke action with confirmation. 

**Data and fields:** Consent record, source/request, scope, decision and timestamps. 

**Primary actions:** View history; revoke a live consent; confirm revocation. 

**Business rules and validation:** Revocation must stop subsequent access regardless of the doctor's subscription. Retain the consent/access audit record. 

**States to design:** Active; expired; revoked; no consents; revocation processing/error. 

## **BATCH 08 - Starting a clinical episode and recording OPD** 

_Surface: Doctor mobile + responsive web  |  Mockup size: 4 screens_ 

### **D24  |  Start a care episode** 

**Purpose:** Choose the clinical context before recording care. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Patient context; episode type choices: OPD, admission, online or follow-up; location and source context; continue. 

**Data and fields:** Patient, episode type, location where relevant, relationship/appointment context. **Primary actions:** Start selected episode; cancel. 

**Business rules and validation:** Creation requires applicable authentication, role, entitlement, patient access and source-context checks. New writes are blocked for expired CRM entitlement. 

**States to design:** Eligible; access restricted; no active location; subscription expired; duplicate/current episode warning if rules support it. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 15 

**HANUONE  /  DOCTOR CRM** 

### **D25  |  OPD visit draft** 

**Purpose:** Create the initial OPD encounter record. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Patient and location summary; visit number; date/time; complaint field; initial assessment; draft status. 

**Data and fields:** Complaint, examination, diagnosis, treatment, location, fee and unique visit/encounter number across the full workflow. 

**Primary actions:** Save draft; continue to clinical details; cancel draft per policy. 

**Business rules and validation:** Draft/finalized lifecycle must be explicit. Finalization/cancellation obey state rules, and cancellation retains audit information. 

**States to design:** Draft; saved; validation error; cancelled; duplicate-submit guard. 

### **D26  |  Complaint and examination** 

**Purpose:** Record the patient's presenting complaint and examination findings. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Structured complaint/history fields and examination notes; autosave/status indicator only if implemented; navigation to diagnosis/treatment. 

**Data and fields:** Clinical complaint and examination content appropriate to the specialty; no undocumented fixed field set assumed. 

**Primary actions:** Save draft; continue; return to patient/visit summary. 

**Business rules and validation:** Must preserve author and episode linkage. Only authorized clinicians may enter or amend clinical content; drafts must not be shown as finalized. 

**States to design:** Draft; saved; missing required data; session expired; permission lost. 

### **D27  |  Diagnosis and treatment plan** 

**Purpose:** Record the encounter's diagnosis and treatment. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Diagnosis entry; treatment plan; relevant instructions; link to prescription workflow; draft/final status. 

**Data and fields:** Diagnosis, treatment and supported structured fields defined by the clinical implementation. **Primary actions:** Save draft; continue to prescription; return to examination. 

**Business rules and validation:** Use source clinical records, validate professional scope, and preserve finalization/audit rules. This is not an AI-autofinalized screen. 

**States to design:** Draft; saved; validation issue; permission denied; not finalized. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 16 

**HANUONE  /  DOCTOR CRM** 

## **BATCH 09 - Prescription, review and online consultation** 

_Surface: Doctor mobile + responsive web; existing clinical engine reused  |  Mockup size: 4 screens_ 

### **D28  |  Link or open prescription** 

**Purpose:** Use the existing prescription engine and associate its record with the encounter. 

**Surface:** Doctor mobile + responsive web; existing clinical engine reused 

**Layout and components:** Prescription entry/open action or existing prescription summary; patient/doctor/episode context; return link. 

**Data and fields:** Existing prescription fields and identifiers, not a parallel CRM schema or duplicated prescription engine. 

**Primary actions:** Open existing engine; save/complete prescription there; link/return to encounter. 

**Business rules and validation:** Canonical patient and doctor mapping plus record-level authorization are prerequisites. Existing prescription routes are preserved. 

**States to design:** No prescription; draft; finalized; unable to link legacy identity; access denied. 

### **D29  |  Review and finalize OPD visit** 

**Purpose:** Review clinical content, fee and source links before finalizing the visit. 

**Surface:** Doctor mobile + responsive web; existing clinical engine reused 

**Layout and components:** Encounter summary; complaint/exam; diagnosis/treatment; prescription reference; location; fee; finalization confirmation. 

**Data and fields:** All encounter data and referenced records accumulated in the prior steps. 

**Primary actions:** Return to edit draft; finalize; cancel under permitted rules. 

**Business rules and validation:** Finalized records cannot be silently overwritten. Finalization should update the encounter and timeline consistently; record author/time. 

**States to design:** Ready to finalize; missing required fields; finalized; cancellation path; save conflict. 

### **D30  |  OPD visit details and cancellation** 

**Purpose:** View the source encounter and permit only valid follow-on actions. 

**Surface:** Doctor mobile + responsive web; existing clinical engine reused 

**Layout and components:** Visit status, patient/location, clinical summary according to permissions, prescription reference, fee and audit/version history. 

**Data and fields:** Saved encounter and its source links. 

**Primary actions:** Open linked records; cancel if transition rules permit; add a correction/amendment through an approved workflow. 

**Business rules and validation:** Cancelled visits keep audit information; finalized clinical content is not silently overwritten. 

**States to design:** Draft; finalized; cancelled; access limited; record unavailable. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 17 

**HANUONE  /  DOCTOR CRM** 

### **D31  |  Online consultations queue/context** 

**Purpose:** Access current HanuONE online consultation work without introducing a second consultation engine. 

**Surface:** Doctor mobile + responsive web; existing clinical engine reused 

**Layout and components:** Authorized online consultations/appointments; status and safe patient summary; openconsultation action that launches or reuses the current shared consultation experience. 

**Data and fields:** Existing appointment/consultation records and their canonical patient/professional context. 

**Primary actions:** Open existing consultation; review permitted source history; return to dashboard. 

**Business rules and validation:** Reuse the existing consultation engine. Marketplace assignment eligibility is separate from CRM online schedule configuration. 

**States to design:** No consultations; awaiting/active/completed as supported by existing system; record mapping issue; access denied. 

## **BATCH 10 - Clinical notes and secure documents** 

_Surface: Doctor mobile + responsive web  |  Mockup size: 4 screens_ 

### **D32  |  Clinical notes list/editor** 

**Purpose:** Create or continue notes linked to a patient and source episode. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Patient/episode header; note list or editor; draft/final status; author/source metadata; save/finalize actions. 

**Data and fields:** Note content, author, patient, episode/source, timestamps and version metadata. 

**Primary actions:** Create draft; edit draft; save; finalize through approved transition. 

**Business rules and validation:** Finalized notes must not be silently overwritten. Corrections are append-only, attributed and dated. 

**States to design:** No notes; draft; finalized; save conflict; read-only/permission-limited. 

### **D33  |  Finalized note and amendment history** 

**Purpose:** Read a finalized note and create a traceable correction if permitted. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Read-only finalized content; author/date/source; version/amendment history; explicit correction action. 

**Data and fields:** Final record and append-only amendment records. 

**Primary actions:** View history; create attributed amendment if role, entitlement and clinical policy allow. 

**Business rules and validation:** Do not expose another doctor's protected note without consent. Clinical correction rights after expiry remain a policy decision. 

**States to design:** Finalized; amendment available; read-only; permission denied; record retained under legal hold. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 18 

**HANUONE  /  DOCTOR CRM** 

### **D34  |  Clinical documents list and upload** 

**Purpose:** Manage secure files associated with a patient/episode. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Document list by type/date/source; upload picker; patient and episode context; upload progress and validation. 

**Data and fields:** Patient, uploader, document type, storage key, MIME type, file size and source context. 

**Primary actions:** Upload; open permitted document; retry failed upload. 

**Business rules and validation:** Document access is checked at retrieval. Public URLs or possession of a storage URL never constitute authorization. 

**States to design:** Empty; uploading; uploaded; invalid type/size; upload failed; access limited. 

### **D35  |  Secure clinical document detail** 

**Purpose:** View authorized document metadata and content. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Document preview/download where safe; metadata; uploader; linked patient/episode; permission state. 

**Data and fields:** Private document object reference and metadata, not public access URL. 

**Primary actions:** View/download if authorized; return to record; report unavailable/corrupt file. 

**Business rules and validation:** Authorize every download and view. Apply retention and access policy; do not bypass consent via a direct URL. 

**States to design:** Available; unsupported preview; download denied; source removed/retained; expired access. 

## **BATCH 11 - Optional AI document assistance** 

_Surface: Doctor mobile + responsive web; disabled until approved  |  Mockup size: 3 screens_ 

### **AI01  |  Submit document for AI extraction** 

**Purpose:** Start optional OCR/extraction for an eligible document. 

**Surface:** Doctor mobile + responsive web; disabled until approved 

**Layout and components:** Selected document; purpose/consent notice; processing expectations; provider/policy notice once approved; submit/cancel. 

**Data and fields:** Source document reference, patient/episode context, consent/policy flags and processing status. **Primary actions:** Start extraction; cancel before processing if supported. 

**Business rules and validation:** AI stays disabled until provider, consent, accuracy, privacy and retention requirements are approved. No implicit clinical consent. 

**States to design:** Disabled feature; eligible to submit; processing; failure; consent required. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 19 

**HANUONE  /  DOCTOR CRM** 

### **AI02  |  Review extracted information and summary** 

**Purpose:** Let a doctor inspect and edit output before accepting it. 

**Surface:** Doctor mobile + responsive web; disabled until approved 

**Layout and components:** Source document reference/preview; extracted fields and summary; warning that output may be inaccurate; edit controls; source traceability. 

**Data and fields:** AI extraction record, generated text, source document, model/provider metadata if approved. **Primary actions:** Edit; reject; proceed to acceptance. 

**Business rules and validation:** Generated content remains a draft and cannot become a final note or prescription automatically. 

**States to design:** Processing; ready for review; failed; rejected; data missing; provider unavailable. 

### **AI03  |  Accept or reject AI-assisted output** 

**Purpose:** Record the clinician's explicit decision on generated content. 

**Surface:** Doctor mobile + responsive web; disabled until approved 

**Layout and components:** Final review; accept/save-as-draft action; reject action; attribution and audit confirmation. **Data and fields:** Accepted/rejected decision, reviewing doctor, timestamp, original extraction reference and final saved draft reference. 

**Primary actions:** Accept as draft/appropriate record; reject; return to edit. 

**Business rules and validation:** Doctor action is required. Acceptance must not silently bypass normal clinical finalization or prescription workflow. 

**States to design:** Accepted as draft; rejected; saved; authorization/retention issue. 

## **BATCH 12 - Admissions and rounds** 

_Surface: Doctor mobile + responsive web  |  Mockup size: 4 screens_ 

### **D36  |  Admissions list and admit patient** 

**Purpose:** View admissions and start a new admission at a practice location. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Current/recent admissions; patient search/link; admission CTA; admission form with diagnosis and treatment plan. 

**Data and fields:** Patient, treating context, location, admission date/time, diagnosis, treatment plan, ward/room/bed as context. 

**Primary actions:** Start admission; open admission; save draft where supported. 

**Business rules and validation:** Ward/room/bed are clinical context, not hospital bed inventory. Patient access, entitlement and authorization apply. 

**States to design:** No admissions; draft; admitted; ineligible patient; inactive location. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 20 

**HANUONE  /  DOCTOR CRM** 

### **D37  |  Admission details** 

**Purpose:** Manage one admission's clinical context and workflow. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Admission state and summary; diagnosis/treatment plan; location; rounds; care team; procedures/surgeries; discharge status. 

**Data and fields:** Admission source record and linked clinical records. 

**Primary actions:** Add round; manage care team; add procedure/surgery; start discharge when appropriate. **Business rules and validation:** Admission transition must be controlled. Closing an episode ends time-bound careteam access. 

**States to design:** Admitted; discharged; permission-limited; linked record unavailable. 

### **D38  |  Rounds list and create round** 

**Purpose:** Document a clinical round for an authorized admission/episode. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Rounds timeline/list; create-round form; assigned professional; date/time; status; notes and instructions. 

**Data and fields:** Admission/episode, author, round date/time, status, clinical documentation, instructions and professional fee source. 

**Primary actions:** Create round; open existing round; save draft/final state as defined. 

**Business rules and validation:** Only assigned and appropriately authorized clinical personnel document rounds. Fee entries must reference the round source. 

**States to design:** No rounds; draft; documented; invalid assignment; closed episode. 

### **D39  |  Round details** 

**Purpose:** Review round documentation and its instructions/fee references. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Round content; author/time; linked admission; status; instructions; audit/version history. **Data and fields:** Existing round record and related source links. **Primary actions:** View; amend under clinical version rules; open admission; review instructions. **Business rules and validation:** Respect care-team scope and immutable finalized record rules. **States to design:** Available; finalized; amended; access denied; admission closed. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 21 

**HANUONE  /  DOCTOR CRM** 

## **BATCH 13 - Care-team assignments and instructions** 

_Surface: Doctor mobile + responsive web  |  Mockup size: 3 screens_ 

### **D40  |  Care-team overview** 

**Purpose:** See members assigned to a specific episode and their access state. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Episode header; team members; role; assignment window; capability summary; status and instruction count. 

**Data and fields:** Team, member identity/role, episode, time window, capabilities and status. 

**Primary actions:** Assign member; remove assignment; open member's scoped instructions. 

**Business rules and validation:** Team assignment is episode-specific and does not grant full longitudinal history. Removal/episode closure ends access. 

**States to design:** No team; active team; expired assignment; removed member; episode closed. 

### **D41  |  Assign care-team member and scope** 

**Purpose:** Grant limited, time-bound access to a duty doctor, nurse or clinical assistant. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Member selection; professional role/scope display; episode; start/end window; named capabilities; confirmation. 

**Data and fields:** Assigned member, episode, role, start/end, allowed capabilities and author. 

**Primary actions:** Assign; edit scope only if permitted; cancel. 

**Business rules and validation:** Only authorized clinical personnel may perform licensed actions. Access ends when assignment is removed or episode closes. 

**States to design:** Valid assignment; role insufficient; overlap/conflict; assignment expired; save error. 

### **D42  |  Care-team instructions** 

**Purpose:** Create and track instructions addressed to specific team members. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Instruction list; author/recipients; message; linked episode; status; due/timestamp if supported. 

**Data and fields:** Explicit author, recipients, instruction text, episode and status. 

**Primary actions:** Create; view; update status; close/complete per available workflow. 

**Business rules and validation:** Instruction visibility follows episode and assignment scope. Do not turn instructions into unrestricted access to other clinical records. 

**States to design:** Open; completed; cancelled if supported; no instructions; recipient no longer assigned. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 22 

**HANUONE  /  DOCTOR CRM** 

## **BATCH 14 - Procedures, surgeries and discharge** 

_Surface: Doctor mobile + responsive web  |  Mockup size: 4 screens_ 

### **D43  |  Procedure records** 

**Purpose:** Record a procedure as its own clinical source record. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Procedure list; create form; patient/episode/admission/location; date; clinical note; status; fee field/reference. 

**Data and fields:** Patient, treating professional, episode/admission, location, clinical note, date, status and professional fee. 

**Primary actions:** Create; open; amend with history; link to timeline. 

**Business rules and validation:** A procedure is a distinct record and source for fee/timeline. Do not implement theatre or stock management. 

**States to design:** Draft; recorded/finalized as defined; cancelled; permission denied. 

### **D44  |  Surgery records** 

**Purpose:** Record surgery as a distinct clinical source record. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Surgery list; create form; patient/episode/admission/location; date; clinical note; status; professional fee. 

**Data and fields:** Patient, treating professional, episode/admission, location, clinical note, date, status and fee. **Primary actions:** Create; view; amend under audit rules; link to timeline/discharge. 

**Business rules and validation:** No hospital theatre or stock inventory. Financial activity and timeline reference this source record. 

**States to design:** Draft; recorded/finalized as defined; cancelled; permission denied. 

### **D45  |  Draft discharge summary** 

**Purpose:** Prepare the clinical discharge information for an admission. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Admission header; final diagnosis; treatment summary; significant procedures/surgeries; final prescription reference; instructions; follow-up date. 

**Data and fields:** All discharge content specified in the source model and linked source references. 

**Primary actions:** Save draft; review; return to admission. 

**Business rules and validation:** Discharge remains a draft until explicit finalization. Validate linked records and authorized clinician scope. 

**States to design:** Draft; missing information; ready for review; admission already discharged. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 23 

**HANUONE  /  DOCTOR CRM** 

### **D46  |  Review and finalize discharge** 

**Purpose:** Complete discharge and keep admission, discharge record and timeline consistent. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Read-only summary of all final fields; linked prescription; instructions; follow-up date; confirmation. 

**Data and fields:** Draft discharge, admission source, final diagnosis, treatment, relevant procedures/surgeries and follow-up. 

**Primary actions:** Return to draft; finalize discharge. 

**Business rules and validation:** Finalization transitions ADMITTED to DISCHARGED and updates timeline consistently. Do not silently overwrite after finalization. 

**States to design:** Ready to finalize; validation failure; finalized; concurrency/state conflict. 

## **BATCH 15 - Professional fees, earnings and settlements** 

_Surface: Doctor mobile + responsive web  |  Mockup size: 4 screens_ 

### **D47  |  Professional-fee ledger** 

**Purpose:** Review source-linked fee activities. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Date range/filter; type; source patient/episode/location; gross; applicable HanuONE fee; taxes/deductions; adjustments; net. 

**Data and fields:** OPD, ONLINE, FOLLOW_UP, ROUND, PROCEDURE, SURGERY, OTHER; source references; currency and financial components. 

**Primary actions:** Open fee activity; filter; export if approved. 

**Business rules and validation:** Independent CRM encounters must not inherit marketplace commission by default. Subscription billing is a separate ledger. Activities are immutable/idempotent. 

**States to design:** No activity; pending; adjusted; reconciled; export not available. 

### **D48  |  Fee activity detail** 

**Purpose:** Explain one professional fee and its source and calculations. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Source record link; currency; gross; applicable fee; taxes/deductions; adjustment; net; transaction/reconciliation references. 

**Data and fields:** Immutable fee activity and permitted financial metadata. 

**Primary actions:** Open source encounter; view adjustment history; raise a reconciliation issue if workflow exists. 

**Business rules and validation:** Corrections should be traceable adjustments, not silent overwrites. Commission only applies where contractually agreed. 

**States to design:** Recorded; adjusted; pending settlement; settled; disputed if such status is later approved. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 24 

**HANUONE  /  DOCTOR CRM** 

### **D49  |  Earnings overview** 

**Purpose:** Summarize earnings by activity and settlement state. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Date period; gross/net; OPD/online/follow-up/round/procedure/surgery split; pending/settled amounts. 

**Data and fields:** Aggregated fee ledger and settlement records. 

**Primary actions:** Drill into ledger; open settlements; change period. 

**Business rules and validation:** Derived values must reconcile to underlying fee activities and settlements; respect currency/date boundary and authorized scope. 

**States to design:** Populated; no earnings; incomplete source data; reconciliation warning. 

### **D50  |  Settlements list** 

**Purpose:** Show settlement periods and their processing state. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Settlement rows with period, amount/currency, state and transaction reference where safe. **Data and fields:** PENDING, PROCESSING, PAID or FAILED settlement and its source references. **Primary actions:** Open detail; retry/contact operations only if an approved workflow exists. 

**Business rules and validation:** Settlement activity must be idempotent and reconciled. Payment provider, schedule and dispute rules remain unapproved. 

**States to design:** Pending; processing; paid; failed; empty. 

## **BATCH 16 - Settlement detail and service participation** 

_Surface: Doctor mobile + responsive web  |  Mockup size: 4 screens_ 

### **D51  |  Settlement detail** 

**Purpose:** Explain a settlement and its related fee activities. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Settlement status; amount/currency; period; transaction reference; activity list; failure reason if appropriate. 

**Data and fields:** Settlement record and linked fee activities/payment transactions. 

**Primary actions:** View source fee; refresh status if supported; contact operations where needed. 

**Business rules and validation:** Totals reconcile to immutable source activities. Do not claim a payment succeeded until the underlying system confirms it. 

**States to design:** Pending; processing; paid; failed; reference missing/reconciliation issue. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 25 

**HANUONE  /  DOCTOR CRM** 

### **M01  |  HanuONE professional service catalog** 

**Purpose:** Let eligible professionals discover services separately from CRM subscription. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Service cards/details for ONLINE_CONSULTATION, NURSING_SERVICE and HOME_CARE where credentialed; eligibility notices; current participation status. 

**Data and fields:** Supported service type, eligibility information and public service description from HanuONE catalog. **Primary actions:** View service; apply for that service; inspect existing participation. 

**Business rules and validation:** Participation is per service, not one global partner flag. CRM-only subscribers do not automatically receive offers. 

**States to design:** Available; ineligible; already applied; active; service unavailable. 

### **M02  |  Service details and apply** 

**Purpose:** Apply to a specific HanuONE service. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Service description; eligibility checklist; credential/terms summary; apply CTA; accepted terms version. 

**Data and fields:** Service type, professional identity, application metadata and terms version. **Primary actions:** Apply; save/return; view application status. 

**Business rules and validation:** Requires eligibility and relevant professional information. Applying does not make participation active or public. 

**States to design:** Applied; validation needed; under review; rejected; already participating. 

### **M03  |  My service participations** 

**Purpose:** Review independent status for each service. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** One row/card per service; state; dates; approver/terms summary; configuration completeness; activate/deactivate controls according to permissions. 

**Data and fields:** APPLIED, UNDER_REVIEW, APPROVED, ACTIVE, SUSPENDED, REJECTED, DEACTIVATED plus history. **Primary actions:** Open participation; edit config; activate/deactivate where allowed. 

**Business rules and validation:** Approval alone is not activation. Suspending one service must not affect another service or CRM entitlement. 

**States to design:** No participations; review pending; approved-not-active; active; suspended; rejected/deactivated. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 26 

**HANUONE  /  DOCTOR CRM** 

## **BATCH 17 - Marketplace configuration and assignments** 

_Surface: Doctor mobile + responsive web  |  Mockup size: 4 screens_ 

### **M04  |  Per-service configuration** 

**Purpose:** Configure the service-specific conditions under which the professional can be listed or assigned. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Fee; area/hub; online eligibility; service-specific schedule; assignment mode; workload limit; acceptance required; public listing; active status. 

**Data and fields:** Service fee, area/hub, availability, MANUAL/AUTO/BOTH/PATIENT_BOOKING, concurrent workload limit and publication flag. 

**Primary actions:** Save configuration; preview eligibility; activate only if approved and eligible. 

**Business rules and validation:** Configuration is per participation and service. Publication requires verified credentials, ACTIVE participation and valid configuration. CRM schedules do not imply service availability. **States to design:** Incomplete; valid but awaiting approval; approved; active; invalid eligibility/configuration. 

### **M05  |  Service assignment inbox** 

**Purpose:** Review patient assignments offered through HanuONE. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Assignment cards with minimal pre-acceptance patient data; service, area, reason/source, expiry/acceptance deadline if applicable, status. 

**Data and fields:** Patient/professional/participation/service, source, mode, state, actor/system, reason and timestamps. **Primary actions:** Open assignment; accept/reject if policy and current state allow. 

**Business rules and validation:** Offer exposes minimum patient information until accepted. Assignment requires eligible active participation and matching configuration. 

**States to design:** Pending; accepted; rejected; active; completed; cancelled; timed out/reassigned if supported. 

### **M06  |  Assignment detail and matching explanation** 

**Purpose:** Explain an offer and give enough context for a decision. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Service; minimal patient context; source/mode; matching rationale; location/area; availability; deadlines and history. 

**Data and fields:** Assignment source, mode, matching outcome/reasons, status and reassignment history. 

**Primary actions:** Accept; reject with reason where required; open permitted service context. 

**Business rules and validation:** Automatic matching must be deterministic/auditable. Assignment alone never grants another doctor's protected notes. 

**States to design:** Pending; no longer claimable; accepted by another professional; rejected; expired. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 27 

**HANUONE  /  DOCTOR CRM** 

### **M07  |  Accept/reject assignment confirmation** 

**Purpose:** Record a safe, explicit decision against a live offer. 

**Surface:** Doctor mobile + responsive web 

**Layout and components:** Offer summary; accept/reject choice; required rejection reason if policy says so; confirmation. 

**Data and fields:** Current assignment ID/state, actor, decision and timestamp. 

**Primary actions:** Confirm accept; confirm reject; cancel decision. 

**Business rules and validation:** Only one professional may claim under concurrency. Enforce atomic state transition; admin override requires a reason. 

**States to design:** Decision recorded; stale offer; already claimed; not eligible; server conflict. 

## **BATCH 18 - Active assignment and HanuONE admin** 

_Surface: Doctor mobile/web plus separate admin web  |  Mockup size: 4 screens_ 

### **M08  |  Active assignment and completion** 

**Purpose:** Track service delivery and mark it completed when appropriate. 

**Surface:** Doctor mobile/web plus separate admin web 

**Layout and components:** Accepted/active service context; relevant patient/appointment reference; status progression; completion action; payout/fee status if available. 

**Data and fields:** Assignment status, source relationship, service completion timestamps and linked financial record. **Primary actions:** Open permitted clinical context; complete assignment; view history. 

**Business rules and validation:** Completion and payouts are audited/notified. An assignment may create/update an appropriate treating relationship without overwriting private-practice relationships. 

**States to design:** Accepted; active; completed; cancelled; completion blocked by invalid state. 

### **A01  |  Admin professional verification queue** 

**Purpose:** Review professional credentials and verification decisions. 

**Surface:** Doctor mobile/web plus separate admin web 

**Layout and components:** Queue by status; professional summary; submitted credentials; scoped document viewer; decision/reason controls. 

**Data and fields:** Professional ID, credentials, specialty, registration and verification history. 

**Primary actions:** Approve/verify; reject/request correction; suspend per authorized policy. 

**Business rules and validation:** Only authorized reviewers can decide. Support/admin access to clinical records is not automatically unrestricted. 

**States to design:** Pending review; verified; rejected; correction requested; restricted. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 28 

**HANUONE  /  DOCTOR CRM** 

### **A02  |  Admin CRM plan and entitlement management** 

**Purpose:** Administer plans and subscription entitlements while commercial automation is unapproved. 

**Surface:** Doctor mobile/web plus separate admin web 

**Layout and components:** Plan configuration/status; doctor lookup; entitlement dates/status; activation history; audit reason. 

**Data and fields:** Plan, subscription state, start/end dates, trial or grace only if approved, actor and reason. 

**Primary actions:** Activate/change/suspend entitlement within authorized policy; inspect history. 

**Business rules and validation:** Initially admin-managed with audit history. Do not silently introduce auto-collection, webhooks or self-service billing before approval. 

**States to design:** Draft plan; active entitlement; expired; suspended; change rejected. 

### **A03  |  Admin marketplace participation review** 

**Purpose:** Approve, reject or suspend a professional's individual service participation. 

**Surface:** Doctor mobile/web plus separate admin web 

**Layout and components:** Application queue; credentials/eligibility; service configuration; accepted terms; decision and reason field. 

**Data and fields:** Service type, professional status, participation state/history, configuration and terms version. **Primary actions:** Approve; reject; suspend; request correction; never self-approve. 

**Business rules and validation:** Approval alone does not activate/publicly list. Each service has independent status; historical mappings must not auto-activate. 

**States to design:** Applied; under review; approved; active; suspended; rejected; deactivated. 

## **BATCH 19 - Assignment operations, reconciliation and audit** 

_Surface: Separate HanuONE admin web  |  Mockup size: 3 screens_ 

### **A04  |  Assignment operations console** 

**Purpose:** Manage manual/automatic assignment and exceptions. 

**Surface:** Separate HanuONE admin web 

**Layout and components:** Assignment search/queue; eligibility/matching details; manual assign; auto-match trigger/review; timeout/unavailability reassignment; override reason. 

**Data and fields:** Patient/professional/participation/service, matching result, source, mode, status, actor, reasons and reassignment history. 

**Primary actions:** Create manual assignment; trigger/review matching; reassign; override with reason; inspect audit. **Business rules and validation:** Check verified active participation, service configuration, availability, area and workload. Deterministic matching; one claimant per assignment. 

**States to design:** Unassigned; pending; claimed; timed out; reassignment required; conflict; completed. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 29 

**HANUONE  /  DOCTOR CRM** 

### **A05  |  Financial reconciliation console** 

**Purpose:** Reconcile professional-fee activities, marketplace deductions and settlements. 

**Surface:** Separate HanuONE admin web 

**Layout and components:** Period/service filters; source activities; gross/fees/taxes/adjustments/net; settlement transactions; mismatch indicators. 

**Data and fields:** Fee ledger, transaction references, settlement states and adjustment records. 

**Primary actions:** Investigate mismatch; record approved adjustment; reconcile settlement; export if approved. 

**Business rules and validation:** Independent CRM fees, marketplace professional fees and CRM subscription revenue remain separate. Financial actions are traceable/idempotent. 

**States to design:** Matched; unmatched; pending; processing; paid; failed; adjustment required. 

### **A06  |  Security and access audit viewer** 

**Purpose:** Investigate sensitive access and privileged actions without granting broad clinical access by default. 

**Surface:** Separate HanuONE admin web 

**Layout and components:** Search filters; actor; patient; source doctor; record/scope; purpose; timestamp; request; IP/user-agent; event details. 

**Data and fields:** Immutable access logs and relevant audit entries. 

**Primary actions:** Search; inspect authorized metadata; export only if policy permits; record investigation reference if supported. 

**Business rules and validation:** Audits include actor, patient, source doctor, scope, purpose, time, request, IP and user-agent. Exceptional access must be justified and audited. 

**States to design:** Results; no results; restricted investigator access; incomplete log alert. 

## **7. Core state models designers must represent** 

### **CRM subscription** 

|**State**|**Expected UI behavior**|
|---|---|
|TRIAL / ACTIVE|Show entitlement and permit entitled new work, while still<br>enforcing role, verification, patient access and record-level<br>rules.|
|GRACE|Only design if the grace period is approved; do not assume it<br>exists at launch.|
|EXPIRED|Provide authorized own-record read/export; block new clinical<br>writes. Keep consent revocation effective.|
|SUSPENDED|Show restricted state and approved next step. Do not invent an<br>emergency bypass.|
|CANCELLED|Display cancellation state; access consequences/timing must<br>follow the approved policy.|



HanuONE Doctor CRM  |  Screen Blueprint  |  Page 30 

**HANUONE  /  DOCTOR CRM** 

### **Cross-doctor access request** 

|**State**|**Expected UI behavior**|
|---|---|
|PENDING|Show request details; no access to protected records.|
|APPROVED|Show the exact approved scope, purpose, date range and<br>expiry; check scope on each request.|
|DENIED / CANCELLED|Show decision/status and allow a new request only through a<br>fresh valid workflow.|
|EXPIRED / REVOKED|Stop subsequent access, retain the audit trail and reflect the<br>ended permission.|



### **Professional service participation** 

|**State**|**Expected UI behavior**|
|---|---|
|APPLIED / UNDER_REVIEW|Show pending review; not publicly listed or assignable.|
|APPROVED|Show approved-not-active until valid configuration and<br>HanuONE activation are complete.|
|ACTIVE|Eligible only when verification, configuration,<br>service/area/availability and other matching checks pass.|
|SUSPENDED / REJECTED / DEACTIVATED|Show service-specific status; do not affect unrelated services or<br>CRM access automatically.|



### **Assignment** 

|**State**|**Expected UI behavior**|
|---|---|
|PENDING|Show minimum patient information and any service<br>acceptance deadline/policy.|
|ACCEPTED / ACTIVE|Show authorized service context and its progress.|
|REJECTED / CANCELLED|Preserve history and reason where required.|
|COMPLETED|Show completion status and related financial status if available.|



### **Clinical record** 

|**Condition**|**Expected UI behavior**|
|---|---|
|Draft|Editable only by a currently authorized actor under role,<br>entitlement and record rules.|
|Finalized|Read-only by default; corrections use attributed, dated<br>amendment records.|
|Cancelled|Do not erase history; expose status according to permissions.|
|Care-team scoped|Only assigned member, permitted capabilities, episode and|



HanuONE Doctor CRM  |  Screen Blueprint  |  Page 31 

**HANUONE  /  DOCTOR CRM** 

**Condition** 

###### **Expected UI behavior** 

time window grant access. 

## **8. Role and access summary** 

|**Role**|**Main screen areas**|**Important access limit**|
|---|---|---|
|Doctor / treating professional|Profile, locations, schedules, patients,<br>consent requests, clinical episodes, notes,<br>admissions, procedures, fees.|Only own relevant authorized history;<br>other doctors’ protected notes need<br>patient-granted scope.|
|Marketplace partner professional|Service catalog, participation,<br>configuration, assignment inbox and<br>assignment details.|CRM subscription not required; active<br>per-service participation and eligibility<br>still required.|
|Nurse / care-team member|Assigned episode, permitted<br>rounds/instructions/records according to<br>role and licensed scope.|Assignment is scoped and time-bound;<br>not the entire longitudinal record.|
|Patient / authorized representative|Access request inbox, consent review,<br>consent history and revoke controls.|Representative access requires recorded<br>authority appropriate to patient and<br>jurisdiction.|
|HanuONE professional reviewer/admin|Credential verification and per-service<br>participation review.|No automatic unrestricted clinical access;<br>decisions must be authorized and<br>audited.|
|HanuONE finance/operations|Assignment operations, settlement and<br>reconciliation, access/audit tools as<br>authorized.|Least-privilege task access;<br>administrative override requires a<br>reason.|



## **9. Shared dummy-data rules for mockups** 

- Use fictional names such as Dr. Asha Sharma, Dr. Kabir Mehta, Riya Verma and Aman Patel. Never use an actual patient record. 

- Use fictional identifiers such as HN-P-10482, HN-OPD-0081, HN-ADM-0207 and HN-ASG-3012 consistently across related screens. 

- Keep location details fictional or generic. A reference example such as an Indore clinic can be used as demonstration content, not a verified real clinic. 

- Mark plan prices, discounts, taxes, trial duration, payment status and settlement periods as “illustrative” until commercial decisions are signed off. 

- Make each dummy record internally consistent across patient overview, episode, timeline, discharge and fee ledger screens. 

- Avoid inserting a medical diagnosis/treatment into promotional or AI-generated copy as if it were a verified recommendation. Clinical examples should be clearly sample data. 

## **10. API, data and technical dependencies for design** 

|**Dependency**|**Design consequence**|
|---|---|
|Existing auth/session|Sign-in uses existing HanuONE identity. Session expiry should<br>l|
||return to the shared auth flow, not a parallel CRM login.|



HanuONE Doctor CRM  |  Screen Blueprint  |  Page 32 

**HANUONE  /  DOCTOR CRM** 

|**Dependency**|**Design consequence**|
|---|---|
|Canonical patient/professional IDs|All related screens use consistent patient/professional<br>references. Legacy consultation mapping issues must not<br>expose uncertain historical records.|
|Authorization/consent checks|Every detail screen, search/list result, timeline event, export<br>and download needs a permission-filtered state.|
|Existing consultations and prescriptions|Open/reuse those engines and link their source IDs; do not<br>design a separate duplicated engine.|
|Notifications and sessions|Use the shared notification/session primitives and protect<br>sensitive preview content.|
|Document storage|Private clinical files must be authorized on each access; do not<br>treat a public URL as permission.|
|Professional services lifecycle|Existing professional-to-service mappings are not proof of<br>approved/active participation; historic mappings must not<br>auto-activate.|
|Fee and settlement ledger|Dashboard and earnings screens derive from source activities<br>and reconcile to settlement records.|



## **11. Design decisions that remain open** 

|**Area**|**Decision required**|
|---|---|
|Commercial packaging|Plan names/prices, taxes, trial and grace rules,<br>renewal/cancellation/refund, clinical corrections after expiry.|
|Payments and finance|Whether independent CRM encounters use platform payment<br>processing; any commission; withholding, settlement period<br>and dispute policy.|
|Clinical/privacy compliance|Approved consent text, minor/guardian rules,<br>emergency/break-glass access, retention, export, deletion,<br>jurisdiction and hosting.|
|Credentials/scope|Credential standards by specialty; services each doctor/nurse<br>can offer; assistant permissions; identity verification and merge<br>policy.|
|Third-party providers|Payment gateway, invoice/tax service, OCR/AI provider,<br>accepted document formats and operational SLAs.|
|Detailed UI contracts|Exact clinical fields, filters, validation errors, permission<br>matrix, endpoint DTOs and per-entity status transitions.|



##### **Mockup convention** 

Where an open decision affects the screen, show a neutral placeholder and label the content illustrative. Do not design an unapproved price, automatic billing flow, emergency bypass, AI provider or clinical permission as if it were final. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 33 

**HANUONE  /  DOCTOR CRM** 

## **12. Release acceptance checks reflected in UI** 

- Same patient can be linked across locations without duplicate identity. 

- Doctor B sees no protected history until the patient approves the exact scope/period/purpose; revocation ends subsequent access. 

- Nurse sees only assigned, scoped care-team data. 

- Finalized clinical data cannot be silently overwritten. 

- Expired subscription preserves authorized own-record read/export and blocks new clinical work. 

- CRM-only subscriber gets no marketplace offers; a verified, opted-in non-subscriber may receive suitable offers. 

- Approval without activation does not publish a professional service or permit assignment. 

- Suspending one service does not disable another or remove CRM access. 

- Concurrent assignment acceptance creates only one claimant. 

- Private-practice relationship survives marketplace assignment. 

- Discharge, dashboard totals and settlement totals match their source records. 

## **13. Source and scope note** 

This blueprint is derived from the supplied HanuONE Doctor CRM: Business Model and Scope proposal dated 30 September 2026. The source itself says it is not implementation authorization and that the desired future state is not necessarily delivered today. Screen-level composition and the batch schedule are design proposals created to organize the requested visual layout work; they should be reviewed alongside the source API/specification before implementation. 

HanuONE Doctor CRM  |  Screen Blueprint  |  Page 34 

