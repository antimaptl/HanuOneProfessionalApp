# HanuOne Doctor CRM — API Integration Plan for Ready Screens (D01 – D20 & Core Foundation)
**Document References:** 
- `Phase_07_API_Development.md` (HanuONE Teleconsultation Platform — Complete API Specification v2.1)
- `DOCTOR_CRM_API_ENDPOINTS.md` (Doctor CRM Clinical Contract dated 2026-10-06)  
**Target Coverage:** Screens D01 through D20, Registration & Auth, Document Upload & Verification, Geography Master Data, and Account Support  
**Status:** Approved Architectural Integration Specification  

---

## 1. System Scope Filter: Doctor CRM vs. Whole-System APIs

The master specification (`Phase_07_API_Development.md`) defines the API surface for the entire HanuONE healthcare ecosystem (Consumer app, Nurse app, Diagnostic hubs, Admin portals, and the Professional/Doctor CRM app). 

To ensure clean architecture and avoid bloat, this plan applies a strict filter: **only endpoints required by the Doctor CRM mobile application are included**.

### 1.1 Ingestion Matrix: Included vs. Excluded Whole-System APIs

| Module in Platform Spec | Endpoint Prefix | Status for Doctor CRM | Purpose / Exclusion Rationale |
|---|---|:---:|---|
| **7.2 Authentication & Authorization** | `/api/v1/auth/*` | **INCLUDED** | Doctor signup (`user_type: "doctor"`), credential login, JWT refresh, logout, password recovery, session security. |
| **7.20 Professional Documents Management** | `/api/v1/professionals/*` | **INCLUDED** | Doctor certificate upload (`REGISTRATION`, `DEGREE`, `AADHAAR`, `PAN`), document review tracking, KYC status check. |
| **7.24 Geography & Location** | `/api/v1/geography/*` | **INCLUDED** | Country, state, and serviceable city master data for council registration and clinic locations (`D02`, `D03`, `D06`, `D09`). |
| **7.9 Notification APIs** | `/api/v1/notifications/*` | **INCLUDED** | In-app notifications inbox, unread badges, read status, and notification delivery preferences (`D12`). |
| **7.23 Support Ticket Management** | `/api/v1/support/tickets/*` | **INCLUDED** | In-app physician help desk, bug reporting, query tickets, and message threads (`HelpSupport`). |
| **7.19 Health Check Readings (Review)** | `/api/v1/health-check-readings/*` | **INCLUDED (Doctor Review Only)** | Doctor review of vital signs/health check reports submitted by home nurses (`D18`, `D20`). |
| **7.25 Prescriptions & Lab Reports** | `/api/v1/prescriptions/*`, `/api/v1/lab-reports/*` | **INCLUDED** | Clinical review of patient historical prescriptions and lab results (`D18`, `D19`). |
| **Doctor CRM Domain (Clinical Contract)** | `/api/v1/physician/*`, `/api/v1/crm/*` | **INCLUDED** | Profiles, CRM plans, multi-location clinics, weekly schedules, dashboard, patient search, invitations, summary, timeline. |
| **7.4 Consumer Patient Profile Self-Edit** | `PUT /api/v1/patients/{id}` | **EXCLUDED** | Consumer mobile app self-management (patients updating their personal addresses). |
| **7.5 Teleconsultation Consumer Booking** | `POST /api/v1/consultations/book` | **EXCLUDED** | Consumer app booking flow (patients searching doctors and paying). |
| **7.6 Nurse Home Visit Workflows** | `/api/v1/nurse-visits/*` | **EXCLUDED** | Dedicated nurse companion app (field nurse GPS tracking, home visits, route navigation). |
| **7.7 Consumer Doctor Discovery** | `GET /api/v1/doctors` | **EXCLUDED** | Consumer app marketplace directory for patients searching specialists. |
| **7.8 Consumer Payments & Wallet** | `/api/v1/payments/*`, `/api/v1/wallet/*` | **EXCLUDED** | Consumer booking checkout and patient consumer wallet. Doctor CRM subscription payments use dedicated payment gateway. |
| **7.10 Consumer Reviews & Ratings** | `POST /api/v1/reviews` | **EXCLUDED** | Consumer feedback submission after visits. |
| **7.11 Global Consumer Search** | `GET /api/v1/search` | **EXCLUDED** | Consumer app marketplace search for medicines, packages, and clinics. |
| **7.12 Service Category Management** | `/api/v1/service-categories` (Admin) | **EXCLUDED** | Super Admin backoffice platform taxonomy management. |
| **7.13 / 7.14 Material Kits & Nurse Inventory** | `/api/v1/material-kits/*`, `/api/v1/professionals/{id}/inventory/*` | **EXCLUDED** | Home care nursing equipment bags, hub stock levels, consumable replenishment. |
| **7.18 Health Packages & SKU Catalog** | `/api/v1/health-packages/*`, `/api/v1/package-bookings/*` | **EXCLUDED** | Consumer preventive health checkup packages and phlebotomy bookings. |
| **7.21 Ambassador & Referral Program** | `/api/v1/ambassadors/*`, `/api/v1/referrals/*` | **EXCLUDED** | Patient and partner marketing affiliate commission system. |
| **7.22 Discount Coupon Engine** | `/api/v1/coupons/*`, `/api/v1/admin/coupons/*` | **EXCLUDED** | Consumer e-commerce promotion and checkout discounts. |
| **7.26 Admin Analytics APIs** | `/api/v1/admin/analytics/*` | **EXCLUDED** | Executive business intelligence dashboards. |

---

## 2. Global Protocol & Contract Standards

### 2.1 Base URLs & Domains
- **API Base URL:** `https://api.hanuone.com/api/v1`
- **WebSocket Gateway:** `wss://api.hanuone.com/v1/ws`

### 2.2 Global Request Headers
```http
Authorization: Bearer <15_min_access_token>
X-Session-ID: <active_session_uuid>
Content-Type: application/json
Accept: application/json
```

### 2.3 Standard Envelopes

#### Success Envelope (`200 OK` / `201 Created`):
```json
{
  "status": "success",
  "message": "Operation completed successfully",
  "data": { ... },
  "meta": {
    "request_id": "req_1234567890",
    "timestamp": "2026-10-13T10:30:00Z"
  }
}
```

#### Error Envelope (`400` / `401` / `403` / `404` / `409` / `429` / `500`):
```json
{
  "status": "error",
  "error_code": "CRM_SUBSCRIPTION_REQUIRED",
  "message": "Doctor has no active or trial CRM entitlement for a write action",
  "errors": [
    {
      "field": "registration_number",
      "message": "Invalid registration number format",
      "code": "INVALID_FORMAT"
    }
  ],
  "meta": {
    "timestamp": "2026-10-13T10:30:00Z",
    "request_id": "req_1234567890"
  }
}
```

### 2.4 Error Codes & Gate Handling
| Error Code | HTTP Status | Meaning | Mobile App Behavior |
|---|---|---|---|
| `UNAUTHORIZED` / `INVALID_TOKEN` / `TOKEN_EXPIRED` | `401` | Access token missing or expired | Trigger silent token refresh via `POST /auth/refresh`. If refresh fails, purge auth storage and route to `Login`. |
| `INVALID_REFRESH_TOKEN` | `401` | Refresh token invalid/expired | Clear session and redirect to `Login`. |
| `INVALID_CREDENTIALS` | `401` | Mobile/password mismatch | Display inline form error banner with remaining attempts counter. |
| `ACCOUNT_LOCKED` | `403` | Multiple failed logins | Show account lockout modal indicating `locked_until` time. |
| `ACCESS_DENIED` | `403` | Non-doctor role access attempt | Alert user; route to `RoleSelection`. |
| `PROFESSIONAL_NOT_VERIFIED` | `403` | Doctor credentials not approved | Restrict clinical writes; display persistent warning banner navigating to `VerificationPending`. |
| `CRM_SUBSCRIPTION_REQUIRED` | `403` | No active CRM subscription | Show feature unlock sheet; redirect to `CRMPlanSelection`. |
| `CRM_SUBSCRIPTION_READ_ONLY` | `403` | CRM plan expired | Permit patient history reads; disable "+ New Prescription / Visit" buttons. |
| `PATIENT_CONSENT_REQUIRED` | `403` | Accessing patient outside relationship | Prompt modal to dispatch OTP/link consent request to patient. |
| `RATE_LIMIT_EXCEEDED` | `429` | Search or auth rate limit hit | Display debounce timer (`retry_after` seconds). |
| `STATE_CONFLICT` | `409` | Record conflict (e.g. schedule overlap) | Show validation error and preserve input fields. |

---

## 3. Screen-by-Screen API Specification for Ready Screens

---

### Module A: Registration & Authentication

#### Screen: `RegisterStepOneScreen` & `RegisterStepTwoScreen`
* **Source Components:** `src/screens/auth/Register/RegisterStepOne/index.tsx`, `src/screens/auth/Register/RegisterStepTwo/index.tsx`
* **Screen Purpose:** Doctor self-registration, initial credential creation, mobile verification, and terms consent.
* **Endpoints:**

##### 1. `POST /api/v1/auth/register`
* **Authentication:** None (Public)
* **Request Headers:** `Content-Type: application/json`
* **Request Body:**
```json
{
  "user_type": "doctor",
  "email": "dr.sharma@example.com",
  "country_code": "+91",
  "mobile": "9876543210",
  "password": "SecurePassword123!",
  "first_name": "Amit",
  "last_name": "Sharma",
  "date_of_birth": "1988-06-20",
  "gender": "male",
  "profile_data": {
    "address": "452 Medical Enclave, Vijay Nagar",
    "pincode": "452010",
    "emergency_contact_country_code": "+91",
    "emergency_contact": "9876543211"
  },
  "consent": {
    "terms_accepted": true,
    "privacy_accepted": true,
    "data_sharing_consent": true
  }
}
```
* **Validation Rules:**
  - `email`: Required, valid email format, unique.
  - `mobile`: Required, 10 digits (India), unique.
  - `password`: Minimum 8 characters, 1 uppercase, 1 lowercase, 1 number, 1 special character.
  - `user_type`: Fixed as `"doctor"`.
  - `date_of_birth`: ISO 8601 string, age >= 22 for doctor.
* **Response (201 Created):**
```json
{
  "status": "success",
  "message": "Registration successful. Please verify your mobile/email.",
  "data": {
    "user_id": "usr_9182374610",
    "email": "dr.sharma@example.com",
    "user_type": "doctor",
    "verification_required": true,
    "created_at": "2026-10-13T10:30:00Z"
  },
  "meta": {
    "verification_token_sent": true,
    "token_expiry": "24h"
  }
}
```
* **Error Responses:**
  - `400 Bad Request`: `error_code: "INVALID_REQUEST"`, `message: "Validation failed"`.
  - `409 Conflict`: `error_code: "USER_EXISTS"`, `message: "Email or phone already registered"`.

---

#### Screen `D01`: Sign In with HanuONE
* **Source Component:** `src/screens/auth/Login/index.tsx`
* **Screen Purpose:** Doctor login with phone/email and password, device fingerprinting, and session generation.
* **Endpoints:**

##### 1. `POST /api/v1/auth/login`
* **Authentication:** None (Public)
* **Request Body:**
```json
{
  "login": "9876543210",
  "password": "SecurePassword123!",
  "device_info": {
    "device_id": "dev_android_3a8f902b",
    "device_type": "mobile",
    "os": "android",
    "os_version": "14.0",
    "app_version": "1.0.0",
    "fcm_token": "fcm_token_sample_string"
  }
}
```
* **Response (200 OK):**
```json
{
  "status": "success",
  "message": "Login successful",
  "data": {
    "user": {
      "user_id": "usr_9182374610",
      "doctor_id": "doc_9182374610",
      "email": "dr.sharma@example.com",
      "user_type": "doctor",
      "first_name": "Amit",
      "last_name": "Sharma",
      "profile_complete": true,
      "email_verified": true,
      "phone_verified": true
    },
    "tokens": {
      "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "refresh_token": "reftok_892b1a82f09c812d3...",
      "token_type": "Bearer",
      "expires_in": 3600,
      "refresh_expires_in": 604800
    },
    "session": {
      "session_id": "sess_1234567890",
      "created_at": "2026-10-13T10:30:00Z",
      "expires_at": "2026-10-13T11:30:00Z"
    }
  }
}
```
* **Error Responses:**
  - `401 Unauthorized`: `error_code: "INVALID_CREDENTIALS"`, `meta: { "attempts_remaining": 3, "lockout_after": 5 }`.
  - `403 Forbidden`: `error_code: "ACCOUNT_LOCKED"`, `meta: { "locked_until": "2026-10-13T12:00:00Z" }`.

##### 2. `POST /api/v1/auth/refresh`
* **Authentication:** Refresh Token
* **Request Body:**
```json
{
  "refresh_token": "reftok_892b1a82f09c812d3..."
}
```
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9_new...",
    "token_type": "Bearer",
    "expires_in": 3600
  }
}
```

##### 3. `POST /api/v1/auth/logout`
* **Authentication:** Bearer Token
* **Request Body:**
```json
{
  "all_devices": false
}
```
* **Response (200 OK):**
```json
{
  "status": "success",
  "message": "Logged out successfully",
  "meta": { "sessions_terminated": 1 }
}
```

##### 4. `POST /api/v1/auth/forgot-password` & `POST /api/v1/auth/reset-password`
* **Forgot Password Body:** `{ "email": "dr.sharma@example.com" }`
* **Reset Password Body:**
```json
{
  "reset_token": "token_from_email_or_sms",
  "new_password": "NewSecurePassword123!",
  "confirm_password": "NewSecurePassword123!"
}
```

---

### Module B: Professional Verification & Document Management

#### Screens `D02`, `SpecializationQualification`, `MedicalRegistration`, `UploadDocuments`, `D03`, `D04`
* **Source Components:**
  - `D02`: `src/screens/verification/ProfessionalProfile/index.tsx`
  - `SpecializationQualification`: `src/screens/verification/SpecializationQualification/index.tsx`
  - `MedicalRegistration`: `src/screens/verification/MedicalRegistration/index.tsx`
  - `UploadDocuments`: `src/screens/verification/UploadDocuments/index.tsx`
  - `D03`: `src/screens/verification/ReviewProfile/index.tsx`
  - `D04`: `src/screens/verification/VerificationPending/index.tsx`
* **Screen Purpose:** Doctor credential submission, uploading medical council certificates and identity proofs, reviewing profile completeness, and tracking approval status.

##### 1. `POST /api/v1/professionals/{professional_id}/documents`
* **Authentication:** Bearer Token
* **Authorization:** `["doctor", "professional", "admin"]`
* **Content-Type:** `multipart/form-data`
* **Form-Data Fields:**
  - `type`: `REGISTRATION | DEGREE | AADHAAR | PAN | BANK | PHOTO | POLICE_VERIFICATION | INDEMNITY_INSURANCE`
  - `document_name`: e.g. `"Medical Registration Certificate"`
  - `document_number`: e.g. `"MPMC/2015/123456"`
  - `valid_from`: `"2015-01-01"`
  - `valid_until`: `"2030-12-31"` (optional for lifetime)
  - `file`: `<binary file (PDF, JPG, PNG up to 5MB)>`
* **Response (201 Created):**
```json
{
  "status": "success",
  "message": "Document uploaded successfully and sent for review",
  "data": {
    "document_id": "doc_cert_1234567890",
    "type": "REGISTRATION",
    "document_name": "Medical Registration Certificate",
    "file_url": "https://storage.hanuone.com/documents/prof_123/registration_cert.pdf",
    "status": "PENDING",
    "uploaded_at": "2026-10-13T10:30:00Z"
  }
}
```

##### 2. `GET /api/v1/professionals/{professional_id}/documents`
* **Authentication:** Bearer Token
* **Query Parameters (optional):** `type=REGISTRATION&status=APPROVED`
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "documents": [
      {
        "document_id": "doc_cert_1234567890",
        "type": "REGISTRATION",
        "document_name": "Medical Registration Certificate",
        "document_number": "MPMC/2015/123456",
        "file_url": "https://storage.hanuone.com/documents/prof_123/registration_cert.pdf",
        "status": "APPROVED",
        "valid_from": "2015-01-01",
        "valid_until": "2030-12-31",
        "reviewed_by": { "user_id": "ops_9988", "name": "Medical Verifier John" },
        "reviewed_at": "2026-10-13T11:00:00Z",
        "uploaded_at": "2026-10-13T10:30:00Z"
      },
      {
        "document_id": "doc_cert_0987654321",
        "type": "AADHAAR",
        "document_name": "Aadhaar Card",
        "document_number": "XXXX-XXXX-1234",
        "file_url": "https://storage.hanuone.com/documents/prof_123/aadhaar.pdf",
        "status": "PENDING",
        "reviewed_by": null,
        "reviewed_at": null,
        "uploaded_at": "2026-10-13T10:35:00Z"
      }
    ],
    "summary": {
      "total_documents": 4,
      "approved": 3,
      "pending": 1,
      "rejected": 0
    }
  }
}
```

##### 3. `GET /api/v1/professionals/{professional_id}/verification-status`
* **Authentication:** Bearer Token
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "professional_id": "prof_1234567890",
    "verification_status": "PARTIALLY_VERIFIED",
    "overall_completion_percentage": 75,
    "required_documents": [
      { "type": "DEGREE", "status": "APPROVED", "required": true },
      { "type": "REGISTRATION", "status": "APPROVED", "required": true },
      { "type": "AADHAAR", "status": "PENDING", "required": true },
      { "type": "PAN", "status": "APPROVED", "required": true },
      { "type": "BANK", "status": "APPROVED", "required": true },
      { "type": "PHOTO", "status": "APPROVED", "required": true },
      { "type": "POLICE_VERIFICATION", "status": "PENDING", "required": false },
      { "type": "INDEMNITY_INSURANCE", "status": "NOT_UPLOADED", "required": false }
    ],
    "pending_documents": ["AADHAAR"],
    "can_accept_bookings": false,
    "message": "Please complete Aadhaar verification to start accepting patients and bookings"
  }
}
```

##### 4. `GET /api/v1/physician/profile`
* **Authentication:** Bearer Token
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "doctor_id": "doc_1234567890",
    "full_name": "Dr. Amit Sharma",
    "qualifications": "MBBS, MD (Medicine)",
    "specialization": "General Physician",
    "registration": {
      "registration_number": "MPMC/2015/123456",
      "state_council": "Madhya Pradesh Medical Council",
      "year_of_registration": 2015
    },
    "years_of_experience": 11,
    "languages": ["English", "Hindi"],
    "bio": "Senior Consultant Physician with special focus on preventive lifestyle care and cardio-metabolic diseases.",
    "verification_status": "PARTIALLY_VERIFIED",
    "crm_subscription": {
      "plan": "PROFESSIONAL",
      "status": "ACTIVE",
      "expires_at": "2027-10-12T23:59:59Z"
    }
  }
}
```

##### 5. `PUT /api/v1/physician/profile`
* **Authentication:** Bearer Token
* **Request Body:**
```json
{
  "bio": "Updated clinical bio focusing on diabetes and hypertension management.",
  "languages": ["English", "Hindi", "Urdu"],
  "consultation_modes": ["OPD", "ONLINE"],
  "contact_phone": "+91 98765 43210"
}
```
* **Response (200 OK):**
```json
{
  "status": "success",
  "message": "Profile updated successfully",
  "data": {
    "doctor_id": "doc_1234567890",
    "updated_at": "2026-10-13T10:45:00Z"
  }
}
```

---

### Module C: Geography Master Data (Dropdowns & Serviceability)

Used across `D02`, `D03`, `D06: AddPracticeLocation`, and `D09: Locations`.

##### 1. `GET /api/v1/geography/countries`
* **Authentication:** None (Public)
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "countries": [
      {
        "id": "a4f9f8ec-4e3d-4ef0-9f4f-0d21f1bbd6f7",
        "code": "IN",
        "name": "India",
        "dial_code": "+91",
        "currency_code": "INR",
        "currency_symbol": "₹",
        "is_active": true
      }
    ]
  }
}
```

##### 2. `GET /api/v1/geography/states`
* **Authentication:** None (Public)
* **Query Parameters:** `country_code=IN`
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "states": [
      {
        "id": "state_mp_01",
        "code": "MP",
        "name": "Madhya Pradesh",
        "country_code": "IN",
        "display_order": 1,
        "is_active": true
      },
      {
        "id": "state_ka_02",
        "code": "KA",
        "name": "Karnataka",
        "country_code": "IN",
        "display_order": 2,
        "is_active": true
      }
    ]
  }
}
```

##### 3. `GET /api/v1/geography/cities`
* **Authentication:** None (Public)
* **Query Parameters:** `state_code=MP&country_code=IN`
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "cities": [
      {
        "id": "city_indore_01",
        "code": "IDR",
        "name": "Indore",
        "state_code": "MP",
        "country_code": "IN",
        "pricing_zone": "STANDARD",
        "is_serviceable": true,
        "is_featured": true
      },
      {
        "id": "city_bhopal_02",
        "code": "BHO",
        "name": "Bhopal",
        "state_code": "MP",
        "country_code": "IN",
        "pricing_zone": "STANDARD",
        "is_serviceable": true,
        "is_featured": false
      }
    ]
  }
}
```

##### 4. `POST /api/v1/geography/check-serviceability`
* **Authentication:** None (Public)
* **Request Body:** `{ "city_code": "IDR", "pincode": "452001" }`
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "is_serviceable": true,
    "city": { "code": "IDR", "name": "Indore" },
    "service_availability": {
      "teleconsultation": true,
      "nurse_visit": true,
      "health_packages": true
    }
  }
}
```

---

### Module D: CRM Plan Selection & Practice Setup

#### Screen `D05`: Choose a CRM Plan
* **Source Component:** `src/screens/practiceSetup/CRMPlanSelection/index.tsx`
* **Endpoints:**

##### 1. `GET /api/v1/crm/plans`
* **Authentication:** Bearer Token
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "plans": [
      {
        "plan_code": "ESSENTIAL",
        "name": "Essential Plan",
        "monthly_price": 999,
        "yearly_price": 799,
        "features": ["PATIENT_MANAGEMENT", "OPD_CONSULTATION", "BASIC_NOTES"]
      },
      {
        "plan_code": "PROFESSIONAL",
        "name": "Professional Plan",
        "monthly_price": 1999,
        "yearly_price": 1599,
        "features": [
          "PATIENT_MANAGEMENT",
          "OPD_CONSULTATION",
          "ADMISSIONS_AND_ROUNDS",
          "CARE_TEAM_MANAGEMENT",
          "AI_DOCUMENT_ASSISTANCE",
          "MULTI_LOCATION"
        ]
      }
    ]
  }
}
```

##### 2. `POST /api/v1/physician/subscription`
* **Authentication:** Bearer Token
* **Request Body:**
```json
{
  "plan_code": "PROFESSIONAL",
  "billing_cycle": "YEARLY"
}
```
* **Response (201 Created):**
```json
{
  "status": "success",
  "message": "Subscription activated successfully",
  "data": {
    "subscription_id": "sub_9281a8c2",
    "plan_code": "PROFESSIONAL",
    "status": "ACTIVE",
    "started_at": "2026-10-13T00:00:00Z",
    "current_period_end": "2027-10-13T00:00:00Z",
    "features": ["PATIENT_MANAGEMENT", "OPD_CONSULTATION", "ADMISSIONS_AND_ROUNDS", "CARE_TEAM_MANAGEMENT"]
  }
}
```

---

#### Screens `D06` & `D09`: Practice Locations
* **Source Components:** `src/screens/practiceSetup/AddPracticeLocation/index.tsx`, `src/screens/practice/Locations/index.tsx`
* **Endpoints:**

##### 1. `GET /api/v1/physician/locations`
* **Query Parameters:** `is_active=true&location_type=CLINIC&page=1&limit=20`
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "items": [
      {
        "location_id": "loc_001",
        "location_type": "CLINIC",
        "name": "Sharma Heart Care Clinic",
        "address": "123, MG Road, Near City Mall, Fourth Floor",
        "city": "Indore",
        "state": "Madhya Pradesh",
        "pincode": "452001",
        "latitude": 22.7196,
        "longitude": 75.8577,
        "contact_phone": "+91 98765 43210",
        "is_active": true,
        "created_at": "2026-08-01T10:00:00Z"
      }
    ],
    "pagination": { "page": 1, "limit": 20, "total": 1 }
  }
}
```

##### 2. `POST /api/v1/physician/locations`
* **Request Body:**
```json
{
  "location_type": "CLINIC",
  "name": "Sharma Heart Care Clinic",
  "address_line_1": "123, MG Road, Near City Mall",
  "address_line_2": "Fourth Floor, Sharma Complex",
  "city": "Indore",
  "state": "Madhya Pradesh",
  "pincode": "452001",
  "latitude": 22.7196,
  "longitude": 75.8577,
  "contact_phone": "+91 98765 43210",
  "is_active": true
}
```
* **Response (201 Created):**
```json
{
  "status": "success",
  "message": "Practice location added successfully",
  "data": {
    "location_id": "loc_001",
    "name": "Sharma Heart Care Clinic",
    "is_active": true
  }
}
```

##### 3. `PATCH /api/v1/physician/locations/{location_id}` & `DELETE /api/v1/physician/locations/{location_id}`
* **Patch Body:** `{ "is_active": false }`
* **Delete Behavior:** Soft-deactivate if no pending schedules or active rounds exist; returns `409 STATE_CONFLICT` if active references exist.

---

#### Screen `D07`: Weekly Schedules
* **Source Component:** `src/screens/practiceSetup/SetSchedule/index.tsx`
* **Endpoints:**

##### 1. `GET /api/v1/physician/schedules`
* **Query Parameters:** `location_id=loc_001`
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "items": [
      {
        "schedule_id": "sch_101",
        "location_id": "loc_001",
        "day_of_week": "MONDAY",
        "start_time": "09:00:00",
        "end_time": "13:00:00",
        "slot_duration_minutes": 15,
        "consultation_type": "OPD",
        "is_active": true
      },
      {
        "schedule_id": "sch_102",
        "location_id": "loc_001",
        "day_of_week": "MONDAY",
        "start_time": "17:00:00",
        "end_time": "20:00:00",
        "slot_duration_minutes": 15,
        "consultation_type": "BOTH",
        "is_active": true
      }
    ]
  }
}
```

##### 2. `POST /api/v1/physician/schedules`
* **Request Body:**
```json
{
  "location_id": "loc_001",
  "day_of_week": "MONDAY",
  "start_time": "09:00:00",
  "end_time": "13:00:00",
  "slot_duration_minutes": 15,
  "consultation_type": "OPD",
  "is_active": true
}
```
* **Validation & Conflict Handling:** Start time must precede end time; slots must not overlap with an existing active schedule on the same day for that location. Otherwise returns `409 Conflict` (`error_code: "STATE_CONFLICT"`).

---

#### Screens `D08` & `D10`: Subscription Details & Onboarding Complete
* **Source Components:** `src/screens/subscription/SubscriptionDetails/index.tsx`, `src/screens/practiceSetup/SetupComplete/index.tsx`
* **Endpoints:**

##### 1. `GET /api/v1/physician/subscription`
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "subscription_id": "sub_9281a8c2",
    "plan_code": "PROFESSIONAL",
    "status": "ACTIVE",
    "started_at": "2026-10-12T00:00:00Z",
    "current_period_end": "2027-10-12T23:59:59Z",
    "features": [
      "PATIENT_MANAGEMENT",
      "OPD_CONSULTATION",
      "ADMISSIONS_AND_ROUNDS",
      "CARE_TEAM_MANAGEMENT",
      "AI_DOCUMENT_ASSISTANCE",
      "MULTI_LOCATION"
    ]
  }
}
```

##### 2. `POST /api/v1/physician/onboarding-complete`
* **Response (200 OK):**
```json
{
  "status": "success",
  "message": "Practice setup and onboarding marked complete",
  "data": {
    "is_onboarding_complete": true
  }
}
```

---

### Module E: Operations, Dashboard, Notifications & Patient Discovery

#### Screen `D11`: Doctor Dashboard
* **Source Component:** `src/screens/dashboard/Dashboard/index.tsx`
* **Endpoint:** `GET /api/v1/physician/dashboard`
* **Query Parameters:** `date=2026-10-13` (defaults to current date in doctor timezone)
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "opd_today": 12,
    "online_consultations_today": 3,
    "follow_ups_today": 5,
    "admitted_patients": 1,
    "patients_requiring_review": 2,
    "rounds_today": 4,
    "procedures_today": 1,
    "surgeries_today": 0,
    "todays_fees": 18500,
    "locations": [
      { "location_id": "loc_001", "name": "Sharma Heart Care Clinic" }
    ],
    "care_team_summary": {
      "active_teams": 1,
      "members_online": 3
    },
    "earnings": {
      "consultation": 12000,
      "round": 2500,
      "procedure": 4000,
      "surgery": 0,
      "gross": 18500,
      "hanuone_fee": 1850,
      "net": 16650,
      "pending": 3500,
      "settled": 13150
    }
  }
}
```

---

#### Screen `D12`: Notifications Inbox & Preferences
* **Source Component:** `src/screens/settings/Notifications/index.tsx`
* **Endpoints:**

##### 1. `GET /api/v1/notifications`
* **Query Parameters:** `status=all|read|unread&type=consultation|visit|payment|system&page=1&limit=20`
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "notifications": [
      {
        "notification_id": "notif_1234567890",
        "type": "consultation",
        "title": "Patient Consultation Starting Soon",
        "message": "Your consultation with Priya Sharma starts in 10 minutes",
        "data": {
          "consultation_id": "cons_1234567890",
          "action_url": "/consultations/cons_1234567890"
        },
        "read": false,
        "priority": "high",
        "created_at": "2026-10-13T10:20:00Z"
      }
    ],
    "unread_count": 3,
    "pagination": { "current_page": 1, "total_pages": 1, "total_notifications": 15 }
  }
}
```

##### 2. `PUT /api/v1/notifications/{notification_id}/read`
* **Response (200 OK):**
```json
{
  "status": "success",
  "message": "Notification marked as read"
}
```

##### 3. `POST /api/v1/notifications/preferences`
* **Request Body:**
```json
{
  "push_enabled": true,
  "sms_enabled": true,
  "email_enabled": true,
  "preferences": {
    "consultation_reminders": true,
    "visit_reminders": true,
    "payment_alerts": true,
    "promotional": false
  }
}
```
* **Response (200 OK):**
```json
{
  "status": "success",
  "message": "Notification preferences updated"
}
```

---

#### Screen `D13`: Patient List ("My Patients")
* **Source Component:** `src/screens/patients/PatientList/index.tsx`
* **Endpoint:** `GET /api/v1/physician/patients`
* **Query Parameters:** `relationship_type=PRIMARY&status=ACTIVE&page=1&limit=20`
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "items": [
      {
        "patient_id": "PAT-001245",
        "display_name": "Priya Sharma",
        "age": 32,
        "gender": "Female",
        "relationship_type": "PRIMARY",
        "last_visit_at": "2026-10-15T10:30:00Z"
      }
    ],
    "pagination": { "page": 1, "limit": 20, "total": 8 }
  }
}
```

---

#### Screen `D14`: Search and Disambiguate Patients
* **Source Component:** `src/screens/patients/PatientSearch/index.tsx`
* **Endpoint:** `GET /api/v1/physician/patients/search`
* **Query Parameters:** `mobile=9824567231` (or `hanuone_patient_id`, or `name` min 3 chars)
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "candidates": [
      {
        "patient_id": "PAT-001245",
        "masked_mobile": "+91 98*** *7231",
        "display_name": "Priya Sharma",
        "dob_year": 1994,
        "existing_relationship": true
      }
    ]
  }
}
```
* **Rate Limiting:** Subject to rate-limit tier to prevent patient enumeration (`429 RATE_LIMIT_EXCEEDED`).

---

#### Screen `D15`: Link Existing or Invite New Patient
* **Source Component:** `src/screens/patients/AddPatient/index.tsx`
* **Endpoint:** `POST /api/v1/physician/patients`
* **Option A: Link Existing Patient Request Body:**
```json
{
  "existing_patient_id": "PAT-001245"
}
```
* **Option B: Invite New Patient Request Body:**
```json
{
  "invite": {
    "first_name": "Siddharth",
    "last_name": "Rao",
    "mobile": "9825512345",
    "country_code": "+91",
    "date_of_birth": "1990-05-15",
    "gender": "MALE",
    "consent_captured": true
  }
}
```
* **Response (201 Created):**
```json
{
  "status": "success",
  "message": "Patient relationship established / invitation dispatched",
  "data": {
    "patient_id": "PAT-009182",
    "relationship_id": "rel_7721",
    "patient_status": "INVITED"
  }
}
```

---

### Module F: Patient Record Overview, Summaries & Timeline

#### Screen `D16`: Patient Claim & Invitation Status
* **Source Component:** `src/screens/patients/PatientInvitations/index.tsx`
* **Endpoints:**
  1. `GET /api/v1/physician/patients/invitations`
  2. `POST /api/v1/physician/patients/invitations/{id}/resend`
  3. `DELETE /api/v1/physician/patients/invitations/{id}`
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "invitations": [
      {
        "invitation_id": "INV-001",
        "patient_name": "Siddharth Rao",
        "mobile": "+91 98255 12345",
        "claim_code": "CLAIM-8821",
        "status": "PENDING",
        "sent_at": "2026-10-13T08:45:00Z",
        "expires_at": "2026-10-16T08:45:00Z"
      }
    ]
  }
}
```

---

#### Screen `D17`: Patient Overview (Profile)
* **Source Component:** `src/screens/patients/PatientProfile/index.tsx`
* **Endpoint:** `GET /api/v1/physician/patients/{patient_id}`
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "patient_id": "PAT-001245",
    "full_name": "Priya Sharma",
    "gender": "Female",
    "date_of_birth": "1994-03-14",
    "age": 32,
    "blood_group": "B+",
    "mobile": "+91 98245 67231",
    "email": "priya.sharma@email.com",
    "primary_doctor": "Dr. Amit Sharma",
    "first_visit_at": "2025-08-12T10:00:00Z",
    "last_visit_at": "2026-10-15T10:30:00Z",
    "allergies": ["Penicillin"],
    "active_care": {
      "status": "FOLLOW_UP_DUE",
      "last_visit": "15 Oct 2026",
      "next_follow_up": "25 Oct 2026",
      "ongoing_issues": "Hypertension, Regular follow-up"
    },
    "consent": {
      "status": "GRANTED",
      "scope": "FULL_CLINICAL_TREATMENT",
      "valid_until": "2027-08-12T00:00:00Z"
    }
  }
}
```

---

#### Screen `D18`: Patient Clinical Summary & Diagnostic Records
* **Source Component:** `src/screens/patients/PatientClinicalSummary/index.tsx`
* **Endpoints:**

##### 1. `GET /api/v1/physician/patients/{patient_id}/summary`
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "patient_id": "PAT-001245",
    "allergies": [
      { "name": "Penicillin", "severity": "High", "reaction": "Severe Urticaria / Anaphylaxis Risk" },
      { "name": "Sulfa Drugs", "severity": "Moderate", "reaction": "Mild skin rashes" }
    ],
    "chronic_conditions": [
      { "name": "Essential Hypertension", "icd10": "I10", "diagnosed_date": "15 Oct 2025", "status": "Controlled" },
      { "name": "Mild Bronchial Asthma", "icd10": "J45.909", "diagnosed_date": "12 Jan 2024", "status": "Active" }
    ],
    "current_medications": [
      {
        "name": "Telmisartan",
        "dosage": "40 mg",
        "frequency": "1 tab OD (Morning)",
        "duration": "Ongoing",
        "prescribed_by": "Dr. Amit Sharma",
        "start_date": "15 Oct 2025"
      }
    ],
    "vitals": {
      "blood_pressure": "118/76 mmHg",
      "heart_rate": "82 bpm",
      "temperature": "98.4 °F",
      "spo2": "98 %",
      "weight": "58 kg",
      "bmi": "22.6 kg/m²",
      "recorded_at": "15 Oct 2026, 10:30 AM"
    },
    "past_surgeries": [
      { "procedure": "Laparoscopic Appendectomy", "year": "2018", "hospital": "City Care Hospital" }
    ],
    "family_history": [
      "Father: Type 2 Diabetes Mellitus",
      "Mother: Essential Hypertension"
    ],
    "social_history": [
      "Non-smoker",
      "Occasional alcohol consumption"
    ]
  }
}
```

##### 2. `GET /api/v1/patients/{patient_id}/prescriptions`
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "prescriptions": [
      {
        "prescription_id": "prx_1234567890",
        "prescription_number": "PRX20261015001",
        "doctor_name": "Dr. Amit Sharma",
        "diagnosis": "Essential Hypertension Routine Follow-up",
        "created_at": "2026-10-15T10:30:00Z",
        "medications_count": 1,
        "pdf_url": "https://storage.hanuone.com/prescriptions/prx_1234567890.pdf"
      }
    ]
  }
}
```

##### 3. `GET /api/v1/patients/{patient_id}/lab-reports`
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "reports": [
      {
        "report_id": "rpt_1234567890",
        "report_number": "LAB20261014001",
        "test_name": "Lipid Profile & Serum Creatinine",
        "test_category": "biochemistry",
        "test_date": "2026-10-14",
        "overall_status": "normal",
        "is_reviewed": true,
        "reviewed_by": "Dr. Amit Sharma",
        "report_pdf_url": "https://storage.hanuone.com/lab-reports/report_1234567890.pdf"
      }
    ]
  }
}
```

##### 4. `PUT /api/v1/lab-reports/{report_id}/review`
* **Request Body:**
```json
{
  "doctor_comments": "Lipid parameters well controlled. Creatinine optimal at 0.8 mg/dL. Continue current regimen.",
  "requires_follow_up": false,
  "follow_up_notes": "",
  "additional_tests_needed": []
}
```
* **Response (200 OK):**
```json
{
  "status": "success",
  "message": "Lab report reviewed and patient notified"
}
```

---

#### Screen `D19`: Patient Treatment Timeline
* **Source Component:** `src/screens/patients/PatientTimeline/index.tsx`
* **Endpoint:** `GET /api/v1/physician/patients/{patient_id}/timeline`
* **Query Parameters:** `from=2026-01-01&to=2026-10-15&page=1&limit=20`
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "events": [
      {
        "event_id": "TL-01",
        "event_type": "OPD_VISIT",
        "event_datetime": "2026-10-15T10:30:00Z",
        "title": "OPD Consultation",
        "summary": "Routine hypertension review. Blood pressure stable at 118/76 mmHg. Advised continuation of Telmisartan 40mg.",
        "source_reference": {
          "entity_type": "OPD_VISIT",
          "entity_id": "OPD-20261015-001",
          "doctor_name": "Dr. Amit Sharma",
          "location": "Sharma Heart Care Clinic"
        }
      },
      {
        "event_id": "TL-02",
        "event_type": "INVESTIGATION",
        "event_datetime": "2026-10-14T09:15:00Z",
        "title": "Lipid Profile & Serum Creatinine",
        "summary": "Total Cholesterol 185 mg/dL (Normal), Serum Creatinine 0.8 mg/dL (Normal). Report attached.",
        "source_reference": {
          "entity_type": "LAB_REPORT",
          "entity_id": "LAB-784512",
          "lab_name": "City Labs"
        }
      }
    ]
  }
}
```

---

#### Screen `D20`: Follow-ups & Vitals Triage
* **Source Component:** `src/screens/patients/FollowUpList/index.tsx`
* **Endpoints:**

##### 1. `GET /api/v1/physician/patients?status=FOLLOW_UP_DUE`
* **Response (200 OK):** Returns patient list with due dates, contact actions, and last prescription tags.

##### 2. `GET /api/v1/patients/{patient_id}/health-checks`
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "patient_id": "PAT-001245",
    "patient_name": "Priya Sharma",
    "total_records": 1,
    "health_checks": [
      {
        "reading_id": "hcr_001",
        "package_name": "Vital Health Check Standard",
        "reading_date": "2026-10-12T10:30:00Z",
        "nurse_name": "Nurse Mary",
        "bmi": 22.6,
        "blood_pressure": "118/76",
        "hanu_lifestyle_score": 78,
        "status": "COMPLETED",
        "report_url": "https://storage.hanuone.com/reports/vital_check_001.pdf"
      }
    ]
  }
}
```

##### 3. `POST /api/v1/health-check-readings/{reading_id}/review`
* **Request Body:**
```json
{
  "doctor_comments": "Vitals stable. BP within target range on Telmisartan 40mg. Schedule next follow-up in 90 days.",
  "recommendations": [
    "Continue low sodium diet",
    "30 minutes moderate cardio daily",
    "Repeat lipid panel after 3 months"
  ],
  "require_followup": true,
  "followup_in_days": 90
}
```
* **Response (200 OK):**
```json
{
  "status": "success",
  "message": "Health check reading reviewed",
  "data": {
    "reading_id": "hcr_001",
    "status": "REVIEWED",
    "reviewed_by": "Dr. Amit Sharma",
    "reviewed_at": "2026-10-13T10:50:00Z"
  }
}
```

---

### Module G: Settings, Security & Support

#### Screen: `AccountSecurity`
* **Source Component:** `src/screens/settings/AccountSecurity/index.tsx`
* **Endpoints:**

##### 1. `GET /api/v1/auth/sessions`
* **Authentication:** Bearer Token
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "sessions": [
      {
        "session_id": "sess_abc123xyz789",
        "device_type": "MOBILE",
        "device_name": "Samsung Galaxy S23",
        "ip_address": "103.25.45.67",
        "location": "Indore, India",
        "is_current": true,
        "created_at": "2026-10-13T10:00:00Z",
        "last_activity_at": "2026-10-13T10:45:00Z"
      }
    ],
    "total_sessions": 1,
    "active_sessions": 1
  }
}
```

##### 2. `POST /api/v1/auth/sessions/{session_id}/revoke` & `POST /api/v1/auth/revoke-all-sessions`
* **Revoke All Sessions Request Body:** `{ "exclude_current": true }`
* **Response (200 OK):** `{ "status": "success", "message": "All other sessions revoked successfully" }`

##### 3. `POST /api/v1/auth/change-password`
* **Request Body:**
```json
{
  "current_password": "CurrentSecurePass123!",
  "new_password": "NewSecurePassword123!",
  "confirm_password": "NewSecurePassword123!"
}
```
* **Response (200 OK):** `{ "status": "success", "message": "Password changed successfully." }`

---

#### Screen: `HelpSupport`
* **Source Component:** `src/screens/settings/HelpSupport/index.tsx`
* **Endpoints:**

##### 1. `POST /api/v1/support/tickets`
* **Request Body:**
```json
{
  "category": "technical",
  "priority": "medium",
  "subject": "Issue syncing schedule slots",
  "description": "After adding 5:00 PM slot for Monday, calendar shows brief loading delay.",
  "attachments": []
}
```
* **Response (201 Created):**
```json
{
  "status": "success",
  "data": {
    "ticket_id": "tkt_1234567890",
    "ticket_number": "HNU-2026-004123",
    "status": "open",
    "priority": "medium",
    "created_at": "2026-10-13T10:40:00Z",
    "message": "Your ticket has been created. We will respond within 24 hours."
  }
}
```

##### 2. `GET /api/v1/support/tickets`
* **Query Parameters:** `status=open|in_progress|resolved|closed|all&page=1&limit=20`
* **Response (200 OK):** List of doctor's support tickets with unread status.

##### 3. `GET /api/v1/support/tickets/{ticket_id}` & `POST /api/v1/support/tickets/{ticket_id}/messages`
* **Post Message Body:** `{ "message": "Attached screenshot showing the confirmation", "attachments": [] }`

---

### Module H: Doctor-to-Doctor Record Access Requests (Batch 06: D21, D22, D23)

#### Screen `D21`: My Patient-Access Requests
* **Source Component:** `src/screens/patientAccess/AccessHistory/index.tsx`
* **Screen Purpose:** View and track all outbound requests made by the doctor to access protected clinical records from external physicians.
* **Endpoints:**

##### 1. `GET /api/v1/physician/access-requests`
* **Authentication:** Bearer Token
* **Query Parameters:** `status=ALL|PENDING|APPROVED|DENIED|EXPIRED|REVOKED&page=1&limit=20`
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "requests": [
      {
        "request_id": "REQ-2026-001",
        "patient_id": "PAT-001245",
        "patient_name": "Priya Sharma",
        "patient_age": 32,
        "patient_gender": "Female",
        "source_doctor_id": "DOC-9921",
        "source_doctor_name": "Dr. Rohit Verma",
        "source_doctor_specialty": "Cardiologist",
        "source_doctor_clinic": "Sharma Heart Care Clinic",
        "requesting_doctor_id": "DOC-10294",
        "requesting_doctor_name": "Dr. Mohammed Kaif",
        "record_categories": ["Consultations", "Prescriptions", "Lab Reports"],
        "date_from": "2025-08-12",
        "date_to": "2026-09-12",
        "purpose": "Clinical Treatment",
        "expiry_days": 7,
        "expires_at": "2026-10-25T10:24:00Z",
        "status": "PENDING",
        "requested_at": "2026-10-18T10:24:00Z"
      },
      {
        "request_id": "REQ-2026-002",
        "patient_id": "PAT-003891",
        "patient_name": "Rahul Verma",
        "patient_age": 45,
        "patient_gender": "Male",
        "source_doctor_id": "DOC-8812",
        "source_doctor_name": "Dr. Anita Patel",
        "source_doctor_specialty": "General Physician",
        "source_doctor_clinic": "Apollo Clinic",
        "requesting_doctor_id": "DOC-10294",
        "requesting_doctor_name": "Dr. Mohammed Kaif",
        "record_categories": ["Prescriptions", "Lab Reports"],
        "date_from": "2025-08-01",
        "date_to": "2026-08-31",
        "purpose": "Second Opinion",
        "expiry_days": 30,
        "expires_at": "2026-11-01T09:30:00Z",
        "status": "APPROVED",
        "requested_at": "2026-10-01T09:30:00Z",
        "decided_at": "2026-10-02T11:15:00Z"
      }
    ],
    "summary": {
      "total": 3,
      "pending": 1,
      "approved": 1,
      "history": 1
    },
    "pagination": { "page": 1, "limit": 20, "total": 3 }
  }
}
```

---

#### Screen `D22`: Request Cross-Doctor Record Access
* **Source Component:** `src/screens/patientAccess/RequestAccess/index.tsx`
* **Screen Purpose:** Submit a bounded scope request to view external physician records with purpose and patient consent acknowledgement.
* **Endpoint:**

##### 1. `POST /api/v1/physician/access-requests`
* **Authentication:** Bearer Token
* **Request Body:**
```json
{
  "patient_id": "PAT-001245",
  "source_doctor_id": "DOC-9921",
  "source_doctor_name": "Dr. Rohit Verma",
  "record_categories": [
    "Consultations & Clinical Notes",
    "Prescriptions",
    "Investigations & Reports"
  ],
  "date_from": "2025-01-01",
  "date_to": "2026-10-18",
  "purpose": "Clinical Treatment",
  "expiry_days": 7,
  "permitted_use_accepted": true,
  "notes": "Patient presenting for routine hypertension and lifestyle care. Requesting previous ECG and cardiology consultation notes."
}
```
* **Validation Rules:**
  - `patient_id`: Required, valid active patient ID.
  - `record_categories`: Required, minimum 1 category selected.
  - `date_from` & `date_to`: Valid ISO dates, `date_from <= date_to`.
  - `purpose`: Required from allowed clinical enum values.
  - `permitted_use_accepted`: Mandatory `true` (regulatory compliance).
* **Response (201 Created):**
```json
{
  "status": "success",
  "message": "Access request dispatched to patient for consent verification",
  "data": {
    "request_id": "REQ-2026-004",
    "status": "PENDING",
    "patient_id": "PAT-001245",
    "created_at": "2026-10-13T23:30:00Z",
    "expires_at": "2026-10-20T23:30:00Z"
  }
}
```
* **Error Responses:**
  - `409 Conflict`: `error_code: "DUPLICATE_REQUEST"`, `message: "An active access request for this patient is already pending decision"`.
  - `403 Forbidden`: `error_code: "PATIENT_CONSENT_REQUIRED"`.

---

#### Screen `D23`: Access-Request Details & State
* **Source Component:** `src/screens/patientAccess/RequestSent/index.tsx` (or `AccessRequestDetails`)
* **Screen Purpose:** Lifecycle tracker showing immutable audit history, requested vs approved scope, and revocation states.
* **Endpoints:**

##### 1. `GET /api/v1/physician/access-requests/{request_id}`
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "request_id": "REQ-2026-001",
    "status": "PENDING",
    "patient": {
      "patient_id": "PAT-001245",
      "name": "Priya Sharma",
      "age": 32,
      "gender": "Female"
    },
    "requesting_doctor": {
      "doctor_id": "DOC-10294",
      "name": "Dr. Mohammed Kaif",
      "clinic": "Sharma Heart Care Clinic"
    },
    "source_doctor": {
      "doctor_id": "DOC-9921",
      "name": "Dr. Rohit Verma",
      "specialty": "Cardiologist",
      "clinic": "Sharma Heart Care Clinic"
    },
    "scope": {
      "requested_categories": [
        "Consultations & Clinical Notes",
        "Prescriptions",
        "Investigations & Reports"
      ],
      "approved_categories": [],
      "date_from": "2025-08-12",
      "date_to": "2026-09-12",
      "purpose": "Clinical Treatment & Follow-up",
      "expiry_days": 7,
      "valid_until": "2026-10-25T10:24:00Z"
    },
    "timeline": [
      {
        "step": "REQUEST_DISPATCHED",
        "title": "Access Request Sent",
        "timestamp": "18 Oct 2026, 10:24 AM",
        "status": "COMPLETED"
      },
      {
        "step": "PATIENT_CONSENT",
        "title": "Awaiting Patient Consent",
        "timestamp": null,
        "status": "ACTIVE",
        "description": "Notification dispatched to patient. Valid for 7 days."
      },
      {
        "step": "DECISION_RECORDED",
        "title": "Decision Recorded",
        "timestamp": null,
        "status": "PENDING"
      },
      {
        "step": "RECORD_ACCESS",
        "title": "Start Viewing Records",
        "timestamp": null,
        "status": "PENDING"
      }
    ]
  }
}
```

##### 2. `DELETE /api/v1/physician/access-requests/{request_id}` (Cancel Pending Request)
* **Response (200 OK):**
```json
{
  "status": "success",
  "message": "Access request cancelled successfully",
  "data": {
    "request_id": "REQ-2026-001",
    "status": "CANCELLED"
  }
}
```

---

### Module I: Patient-Side Consent Simulation & Decision Engine (Batch 07: P01, P02, P03)

#### Overview & Simulation Architecture
In real-world operations, consent authorization occurs on the patient's companion app or via SMS/WhatsApp magic link. To allow physicians, clinical staff, and QA engineers to verify the two-party consent handshake directly without requiring a secondary physical device, the Doctor CRM includes a **Patient Consent Simulation Engine** (`P01`, `P02`, `P03`).

---

#### Screen: `PatientConsentInbox` (`P01`)
* **Source Component:** `src/screens/patientAccess/PatientConsentSimulation/PatientConsentInbox.tsx`
* **Purpose:** Simulated patient mobile inbox showing incoming doctor record access requests, urgency, requesting physician metadata, and expiration countdown.
* **Endpoints:**

##### 1. `GET /api/v1/patient/consent-requests`
* **Authentication:** Bearer Token (Patient Session or Doctor Dev Token)
* **Query Parameters:** `status=PENDING | APPROVED | DENIED | EXPIRED`
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "total": 2,
    "requests": [
      {
        "id": "REQ-2026-001",
        "requesting_doctor": {
          "id": "DOC-10294",
          "name": "Dr. Mohammed Kaif",
          "specialty": "Cardiology",
          "clinic": "Sharma Heart Care Clinic"
        },
        "source_doctor": {
          "id": "DOC-9921",
          "name": "Dr. Rohit Verma",
          "clinic": "Apex Diagnostic & Specialty Centre"
        },
        "purpose": "Clinical Treatment & Follow-up",
        "categories": [
          "Consultations & Clinical Notes",
          "Prescriptions",
          "Investigations & Reports"
        ],
        "duration_days": 7,
        "created_at": "2026-10-18T10:24:00Z",
        "expires_at": "2026-10-25T10:24:00Z",
        "status": "PENDING"
      }
    ]
  }
}
```

---

#### Screen: `PatientConsentReview` (`P02`)
* **Source Component:** `src/screens/patientAccess/PatientConsentSimulation/PatientConsentReview.tsx`
* **Purpose:** Granular patient review of the request scope. The patient can toggle individual record categories (e.g. share prescriptions and labs, but exclude past mental health or sensitive notes), choose duration override, and execute the approval/rejection.
* **Endpoints:**

##### 1. `POST /api/v1/patient/consent-requests/{request_id}/decision`
* **Authentication:** Bearer Token
* **Request Body:**
```json
{
  "decision": "APPROVED",
  "approved_categories": [
    "Consultations & Clinical Notes",
    "Prescriptions",
    "Investigations & Reports"
  ],
  "access_duration_days": 7,
  "notes": "Approved for follow-up cardiology assessment",
  "verification_mode": "IN_APP_BIOMETRIC"
}
```
* **Response (200 OK):**
```json
{
  "status": "success",
  "message": "Consent decision recorded successfully",
  "data": {
    "consent_id": "CNS-2026-904",
    "request_id": "REQ-2026-001",
    "status": "APPROVED",
    "valid_from": "2026-10-18T10:30:00Z",
    "valid_until": "2026-10-25T10:30:00Z",
    "access_token": "temp_scope_tok_9824"
  }
}
```

---

#### Screen: `PatientConsentHistory` (`P03`)
* **Source Component:** `src/screens/patientAccess/PatientConsentSimulation/PatientConsentHistory.tsx`
* **Purpose:** Complete audit trail of all historical and active consents granted to external doctors, with instantaneous one-click revocation.
* **Endpoints:**

##### 1. `GET /api/v1/patient/consents/active`
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "consents": [
      {
        "consent_id": "CNS-2026-904",
        "doctor_name": "Dr. Mohammed Kaif",
        "clinic": "Sharma Heart Care Clinic",
        "categories": ["Consultations", "Prescriptions", "Reports"],
        "granted_on": "2026-10-18",
        "valid_until": "2026-10-25",
        "status": "ACTIVE"
      }
    ]
  }
}
```

##### 2. `POST /api/v1/patient/consents/{consent_id}/revoke`
* **Request Body:**
```json
{
  "reason": "Consultation concluded by patient"
}
```
* **Response (200 OK):**
```json
{
  "status": "success",
  "message": "Access permission revoked immediately",
  "data": {
    "consent_id": "CNS-2026-904",
    "status": "REVOKED",
    "revoked_at": "2026-10-18T11:00:00Z"
  }
}
```

---

### Module J: Clinical Episode & OPD Encounter Recording (Batch 08: D24, D25, D26, D27)

#### Overview & Encounter Lifecycle
A clinical episode represents a continuous episode of care (OPD visit, teleconsultation, inpatient admission, or day-care procedure). Recording an OPD encounter follows a strict regulatory progression:
`D24 (Start Episode)` ➔ `D25 (Encounter Metadata & Draft)` ➔ `D26 (Complaints & Vitals/Exam)` ➔ `D27 (ICD-10 Diagnosis & Management Plan)`.

---

#### Screen: `StartConsultation` (`D24`)
* **Source Component:** `src/screens/consultation/StartConsultation/index.tsx`
* **Purpose:** Context initialization — selects patient, encounter type (`OPD_VISIT`, `TELECONSULTATION`, `ADMISSION`, `EMERGENCY`), practice location, and chief complaint category.
* **Endpoints:**

##### 1. `POST /api/v1/physician/episodes`
* **Authentication:** Bearer Token (Doctor Session)
* **Request Body:**
```json
{
  "patient_id": "PAT-001245",
  "episode_type": "OPD_VISIT",
  "location_id": "loc_001",
  "appointment_id": "apt_88921",
  "chief_complaint_category": "Cardiovascular",
  "encounter_date": "2026-10-18T11:00:00Z"
}
```
* **Response (201 Created):**
```json
{
  "status": "success",
  "message": "Clinical episode initialized",
  "data": {
    "episode_id": "EP-2026-8801",
    "patient_id": "PAT-001245",
    "patient_name": "Priya Sharma",
    "encounter_number": "OPD-2026-1029",
    "status": "IN_PROGRESS",
    "started_at": "2026-10-18T11:00:00Z",
    "location": {
      "id": "loc_001",
      "name": "Sharma Heart Care Clinic"
    }
  }
}
```

---

#### Screen: `OPDVisitDraft` (`D25`)
* **Source Component:** `src/screens/consultation/OPDVisitDraft/index.tsx`
* **Purpose:** Primary encounter control board — displays patient demographic banner, encounter timer, autosave sync badge, and section shortcuts.
* **Endpoints:**

##### 1. `GET /api/v1/physician/episodes/{episode_id}`
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "episode_id": "EP-2026-8801",
    "encounter_number": "OPD-2026-1029",
    "status": "DRAFT",
    "patient": {
      "id": "PAT-001245",
      "name": "Priya Sharma",
      "age": 32,
      "gender": "Female",
      "blood_group": "B+"
    },
    "visit_metadata": {
      "type": "OPD_VISIT",
      "fee": 600,
      "payment_status": "PAID"
    },
    "draft_data": {
      "complaints": [],
      "vitals": null,
      "diagnoses": []
    },
    "last_saved_at": "2026-10-18T11:05:00Z"
  }
}
```

##### 2. `PUT /api/v1/physician/episodes/{episode_id}/opd-draft`
* **Request Body:**
```json
{
  "notes": "Patient reports periodic palpitations and fatigue.",
  "duration_minutes": 15
}
```

---

#### Screen: `ComplaintExamination` (`D26`)
* **Source Component:** `src/screens/consultation/ComplaintExamination/index.tsx`
* **Purpose:** Capture presenting complaints with duration/severity and record systemic vitals (BP, Heart Rate, SpO2, Temperature, Respiratory Rate, BMI).
* **Endpoints:**

##### 1. `POST /api/v1/physician/episodes/{episode_id}/vitals`
* **Request Body:**
```json
{
  "complaints": [
    {
      "symptom": "Chest tightness and palpitations",
      "duration": "3 days",
      "severity": "MODERATE"
    },
    {
      "symptom": "Exertional dyspnea",
      "duration": "1 week",
      "severity": "MILD"
    }
  ],
  "vitals": {
    "systolic_bp": 128,
    "diastolic_bp": 82,
    "heart_rate": 78,
    "temperature_f": 98.4,
    "spo2": 99,
    "respiratory_rate": 18,
    "weight_kg": 64.5,
    "height_cm": 162
  },
  "systemic_examination": {
    "cardiovascular": "S1 S2 normal, no murmurs detected",
    "respiratory": "Clear bilateral vesicular breath sounds",
    "abdomen": "Soft, non-tender, no organomegaly",
    "cns": "Alert, oriented x 3, cranial nerves intact"
  }
}
```
* **Response (200 OK):**
```json
{
  "status": "success",
  "message": "Vitals and examination findings recorded",
  "data": {
    "episode_id": "EP-2026-8801",
    "vitals_recorded": true,
    "bmi": 24.58,
    "saved_at": "2026-10-18T11:12:00Z"
  }
}
```

---

#### Screen: `DiagnosisTreatment` (`D27`)
* **Source Component:** `src/screens/consultation/Diagnosis/index.tsx`
* **Purpose:** Clinical assessment and ICD-10 codification, differential diagnoses, clinical management strategy, dietary instructions, and transition into e-Prescription.
* **Endpoints:**

##### 1. `GET /api/v1/physician/diagnoses/search?query=hyper`
* **Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "results": [
      { "code": "I10", "description": "Essential (primary) hypertension" },
      { "code": "I11.9", "description": "Hypertensive heart disease without heart failure" },
      { "code": "R00.2", "description": "Palpitations" }
    ]
  }
}
```

##### 2. `POST /api/v1/physician/episodes/{episode_id}/diagnoses`
* **Request Body:**
```json
{
  "primary_diagnosis": {
    "icd10_code": "I10",
    "name": "Essential (primary) hypertension",
    "type": "PROVISIONAL"
  },
  "secondary_diagnoses": [
    {
      "icd10_code": "R00.2",
      "name": "Palpitations",
      "type": "DIFFERENTIAL"
    }
  ],
  "clinical_notes": "Mild elevated blood pressure on exertion. Advised ambulatory BP monitoring.",
  "treatment_plan": "Start low-dose antihypertensive, reduce sodium intake, schedule 2-week follow-up.",
  "lifestyle_advice": "Low salt diet, 30 min daily brisk walking, avoid excessive caffeine.",
  "follow_up_days": 14
}
```
* **Response (200 OK):**
```json
{
  "status": "success",
  "message": "Diagnosis and treatment plan saved",
  "data": {
    "episode_id": "EP-2026-8801",
    "diagnoses_count": 2,
    "ready_for_prescription": true,
    "updated_at": "2026-10-18T11:18:00Z"
  }
}
```

---

## 4. Architecture Implementation Plan: Redux & API Layer

```
src/
├── api/
│   ├── client.ts                    <-- Axios instance with auth interceptor & refresh queue
│   ├── authApi.ts                   <-- register, login, refresh, logout, password, sessions
│   ├── verificationApi.ts           <-- documents upload, list, verification-status
│   ├── geographyApi.ts              <-- countries, states, cities, check-serviceability
│   ├── physicianProfileApi.ts       <-- profile GET/PUT, crm plans, subscription
│   ├── practiceSetupApi.ts          <-- locations, schedules, onboarding-complete
│   ├── dashboardApi.ts              <-- dashboard analytics
│   ├── patientCrmApi.ts             <-- patients list, search, invite/link, invitations
│   ├── clinicalRecordsApi.ts        <-- patient summary, prescriptions, lab reports, timeline
│   ├── healthChecksReviewApi.ts     <-- health-checks history, doctor review submission
│   ├── notificationsApi.ts          <-- notifications list, read, preferences
│   ├── supportApi.ts                <-- tickets create, list, messages
│   ├── accessRequestsApi.ts         <-- doctor-to-doctor access request CRUD (Batch 06)
│   ├── patientConsentApi.ts         <-- patient-side consent simulation & revocation (Batch 07)
│   └── episodesApi.ts               <-- care episodes, OPD drafts, vitals, ICD-10 (Batch 08)
```

### 4.1 Mock Adapter Toggle (`src/services/mockInterceptor.ts`)
The application operates in **dual-mode**:
1. When `Config.USE_MOCK_API === true`, the mock interceptor responds immediately with realistic fixtures formatted exactly to the `{ status: "success", data, meta }` envelopes above.
2. When `Config.USE_MOCK_API === false`, requests pass directly to `https://api.hanuone.com/api/v1` with standard JWT token lifecycle and retry logic.

