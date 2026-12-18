import { AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { appConfig } from '../../config/appConfig';
import {
  MOCK_DOCTOR,
  MOCK_CRM_PLANS,
  MOCK_LOCATIONS,
  MOCK_SCHEDULE,
  MOCK_PATIENTS,
  MOCK_DASHBOARD_SUMMARY,
  MOCK_NOTIFICATIONS,
  MOCK_PATIENT_INVITATIONS,
  MOCK_CLINICAL_SUMMARIES,
  MOCK_TIMELINE_EVENTS,
  MOCK_FOLLOW_UPS,
  MOCK_ACCESS_REQUESTS,
  MOCK_PATIENT_CONSENT_REQUESTS,
  MOCK_ACTIVE_PATIENT_CONSENTS,
  MOCK_ICD10_DATABASE,
  MOCK_EPISODES,
  MOCK_MEDICATIONS_DATABASE,
  MOCK_PRESCRIPTIONS,
  MOCK_TELECONSULT_QUEUE,
  MOCK_CLINICAL_NOTES,
  MOCK_PATIENT_DOCUMENTS,
  MOCK_ADMISSIONS,
  MOCK_ROUNDS,
  MOCK_CARE_TEAM,
  MOCK_STAFF_DIRECTORY,
  MOCK_CARE_TEAM_INSTRUCTIONS,
  MOCK_PROCEDURES,
  MOCK_SURGERIES,
  MOCK_DISCHARGE_SUMMARIES,
  MOCK_LEDGER_ENTRIES,
  MOCK_SETTLEMENTS,
  MOCK_BANK_DETAILS,
  MOCK_AI_EXTRACTION,
  MOCK_MARKETPLACE_SERVICES,
  MOCK_MY_PARTICIPATIONS,
  MOCK_ASSIGNMENTS,
} from './mockData';

// Mutable local stores deeply cloned from mockData so Redux Toolkit freeze never locks these structures
let accessRequestsStore = MOCK_ACCESS_REQUESTS.map((r) => ({ ...r, timeline: [...r.timeline] }));
let patientConsentRequestsStore = MOCK_PATIENT_CONSENT_REQUESTS.map((r) => ({ ...r, categories: [...r.categories] }));
let activePatientConsentsStore = MOCK_ACTIVE_PATIENT_CONSENTS.map((r) => ({ ...r, categories: [...r.categories] }));
let prescriptionsStore: Record<string, any> = JSON.parse(JSON.stringify(MOCK_PRESCRIPTIONS));
let teleconsultQueueStore = MOCK_TELECONSULT_QUEUE.map((item) => ({ ...item }));
let clinicalNotesStore = MOCK_CLINICAL_NOTES.map((item) => ({ ...item, amendments: [...item.amendments] }));
let patientDocumentsStore = MOCK_PATIENT_DOCUMENTS.map((item) => ({ ...item }));
let admissionsStore = JSON.parse(JSON.stringify(MOCK_ADMISSIONS));
let roundsStore = JSON.parse(JSON.stringify(MOCK_ROUNDS));
let careTeamStore = JSON.parse(JSON.stringify(MOCK_CARE_TEAM));
let careTeamInstructionsStore = JSON.parse(JSON.stringify(MOCK_CARE_TEAM_INSTRUCTIONS));
let staffDirectoryStore = JSON.parse(JSON.stringify(MOCK_STAFF_DIRECTORY));
let proceduresStore = JSON.parse(JSON.stringify(MOCK_PROCEDURES));
let surgeriesStore = JSON.parse(JSON.stringify(MOCK_SURGERIES));
let dischargeSummariesStore = JSON.parse(JSON.stringify(MOCK_DISCHARGE_SUMMARIES));
let ledgerStore = JSON.parse(JSON.stringify(MOCK_LEDGER_ENTRIES));
let settlementsStore = JSON.parse(JSON.stringify(MOCK_SETTLEMENTS));
let bankDetailsStore = JSON.parse(JSON.stringify(MOCK_BANK_DETAILS));
let aiExtractionStore = JSON.parse(JSON.stringify(MOCK_AI_EXTRACTION));
let marketplaceServicesStore = JSON.parse(JSON.stringify(MOCK_MARKETPLACE_SERVICES));
let myParticipationsStore = JSON.parse(JSON.stringify(MOCK_MY_PARTICIPATIONS));
let assignmentsStore = JSON.parse(JSON.stringify(MOCK_ASSIGNMENTS));

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(() => resolve(), ms));

export const setupMockInterceptor = (axiosInstance: AxiosInstance) => {
  // If not using mock API, allow real network requests to hit https://api.hanuone.com/api/v1
  if (!appConfig.useMockApi) {
    return;
  }

  axiosInstance.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
    const url = config.url || '';
    const method = (config.method || 'get').toLowerCase();

    // Check if route matches canonical API endpoints
    const isMockRoute = [
      '/auth/login',
      '/auth/register',
      '/auth/verify-otp',
      '/auth/refresh',
      '/auth/logout',
      '/auth/sessions',
      '/auth/change-password',
      '/geography/countries',
      '/geography/states',
      '/geography/cities',
      '/geography/check-serviceability',
      '/professionals/',
      '/physician/profile',
      '/physician/subscription',
      '/physician/onboarding-complete',
      '/crm/plans',
      '/physician/locations',
      '/physician/schedules',
      '/physician/dashboard',
      '/physician/patients',
      '/patients/',
      '/prescriptions/',
      '/lab-reports/',
      '/health-check-readings/',
      '/notifications',
      '/support/tickets',
      '/physician/access-requests',
      '/patient/consent-requests',
      '/patient/consents',
      '/physician/episodes',
      '/physician/diagnoses',
      '/physician/medications',
      '/physician/teleconsult',
      '/physician/clinical-notes',
      '/physician/documents',
      '/physician/admissions',
      '/physician/rounds',
      '/physician/care-team',
      '/physician/procedures',
      '/physician/surgeries',
      '/physician/discharge',
      // Legacy compatibility routes
      '/doctor/',
      '/practice/',
    ].some((route) => url.includes(route));

    if (isMockRoute) {
      config.adapter = async (): Promise<AxiosResponse> => {
        await delay(250); // Simulate network latency

        let data: any = {};
        let message = 'Operation successful';
        let status = 200;

        // --- AUTH & SESSIONS ---
        if (url.includes('/auth/register') && method === 'post') {
          status = 201;
          message = 'Registration successful. Please verify your email.';
          data = {
            user_id: 'usr_' + Date.now(),
            email: 'dr.sharma@example.com',
            user_type: 'doctor',
            verification_required: true,
            created_at: new Date().toISOString(),
          };
        } else if (url.includes('/auth/login') && method === 'post') {
          message = 'Login successful';
          data = {
            user: {
              user_id: 'usr_10294',
              doctor_id: 'DOC-10294',
              email: 'dr.sharma@hanuone.com',
              user_type: 'doctor',
              first_name: 'Mohammed',
              last_name: 'Kaif',
              profile_complete: true,
              email_verified: true,
              phone_verified: true,
            },
            tokens: {
              access_token: 'mock_jwt_access_' + Date.now(),
              refresh_token: 'mock_jwt_refresh_' + Date.now(),
              token_type: 'Bearer',
              expires_in: 3600,
              refresh_expires_in: 604800,
            },
            session: {
              session_id: 'sess_' + Date.now(),
              created_at: new Date().toISOString(),
              expires_at: new Date(Date.now() + 3600000).toISOString(),
            },
          };
        } else if (url.includes('/auth/verify-otp') && method === 'post') {
          data = {
            access_token: 'mock_jwt_access_' + Date.now(),
            doctor: MOCK_DOCTOR,
          };
        } else if (url.includes('/auth/refresh') && method === 'post') {
          data = {
            access_token: 'mock_jwt_access_refreshed_' + Date.now(),
            token_type: 'Bearer',
            expires_in: 3600,
          };
        } else if (url.includes('/auth/logout') && method === 'post') {
          message = 'Logged out successfully';
          data = { sessions_terminated: 1 };
        } else if (url.includes('/auth/sessions')) {
          data = {
            sessions: [
              {
                session_id: 'sess_current_01',
                device_type: 'MOBILE',
                device_name: 'Samsung Galaxy S23',
                ip_address: '103.25.45.67',
                location: 'Indore, India',
                is_current: true,
                created_at: new Date(Date.now() - 3600000).toISOString(),
                last_activity_at: new Date().toISOString(),
              },
            ],
            total_sessions: 1,
            active_sessions: 1,
          };
        }

        // --- GEOGRAPHY MASTER DATA ---
        else if (url.includes('/geography/countries')) {
          data = {
            countries: [
              {
                id: 'country_in_01',
                code: 'IN',
                name: 'India',
                dial_code: '+91',
                currency_code: 'INR',
                currency_symbol: '₹',
                is_active: true,
              },
            ],
          };
        } else if (url.includes('/geography/states')) {
          data = {
            states: [
              { id: 'st_01', code: 'MP', name: 'Madhya Pradesh', country_code: 'IN', is_active: true },
              { id: 'st_02', code: 'UP', name: 'Uttar Pradesh', country_code: 'IN', is_active: true },
              { id: 'st_03', code: 'KA', name: 'Karnataka', country_code: 'IN', is_active: true },
              { id: 'st_04', code: 'MH', name: 'Maharashtra', country_code: 'IN', is_active: true },
              { id: 'st_05', code: 'DL', name: 'Delhi', country_code: 'IN', is_active: true },
              { id: 'st_06', code: 'RJ', name: 'Rajasthan', country_code: 'IN', is_active: true },
            ],
          };
        } else if (url.includes('/geography/cities')) {
          data = {
            cities: [
              { id: 'ct_01', code: 'IDR', name: 'Indore', state_code: 'MP', country_code: 'IN', is_serviceable: true },
              { id: 'ct_02', code: 'BHO', name: 'Bhopal', state_code: 'MP', country_code: 'IN', is_serviceable: true },
              { id: 'ct_03', code: 'BLR', name: 'Bengaluru', state_code: 'KA', country_code: 'IN', is_serviceable: true },
              { id: 'ct_04', code: 'MUM', name: 'Mumbai', state_code: 'MH', country_code: 'IN', is_serviceable: true },
            ],
          };
        } else if (url.includes('/geography/check-serviceability')) {
          data = {
            is_serviceable: true,
            city: { code: 'IDR', name: 'Indore' },
            service_availability: { teleconsultation: true, nurse_visit: true, health_packages: true },
          };
        }

        // --- PROFESSIONAL VERIFICATION & DOCUMENTS ---
        else if (url.includes('/professionals/') && url.includes('/documents') && method === 'post') {
          status = 201;
          message = 'Document uploaded successfully and sent for review';
          data = {
            document_id: 'doc_' + Date.now(),
            type: 'REGISTRATION',
            document_name: 'Medical Registration Certificate',
            file_url: 'https://storage.hanuone.com/documents/registration_cert.pdf',
            status: 'PENDING',
            uploaded_at: new Date().toISOString(),
          };
        } else if (url.includes('/professionals/') && url.includes('/documents') && method === 'get') {
          data = {
            documents: [
              {
                document_id: 'doc_reg_1',
                type: 'REGISTRATION',
                document_name: 'State Medical Council Certificate',
                document_number: 'MPMC/2015/123456',
                file_url: 'https://storage.hanuone.com/documents/reg_cert.pdf',
                status: 'APPROVED',
                uploaded_at: '2026-08-01T10:00:00Z',
              },
              {
                document_id: 'doc_deg_2',
                type: 'DEGREE',
                document_name: 'MBBS Degree Certificate',
                document_number: 'DEG/2014/9912',
                file_url: 'https://storage.hanuone.com/documents/mbbs.pdf',
                status: 'APPROVED',
                uploaded_at: '2026-08-01T10:05:00Z',
              },
              {
                document_id: 'doc_id_3',
                type: 'AADHAAR',
                document_name: 'Aadhaar Card',
                document_number: 'XXXX-XXXX-4512',
                file_url: 'https://storage.hanuone.com/documents/aadhaar.pdf',
                status: 'PENDING',
                uploaded_at: '2026-08-01T10:10:00Z',
              },
            ],
            summary: { total_documents: 3, approved: 2, pending: 1, rejected: 0 },
          };
        } else if (url.includes('/professionals/') && url.includes('/verification-status')) {
          data = {
            professional_id: 'prof_10294',
            verification_status: 'PARTIALLY_VERIFIED',
            overall_completion_percentage: 75,
            required_documents: [
              { type: 'REGISTRATION', status: 'APPROVED', required: true },
              { type: 'DEGREE', status: 'APPROVED', required: true },
              { type: 'AADHAAR', status: 'PENDING', required: true },
              { type: 'PAN', status: 'APPROVED', required: true },
              { type: 'BANK', status: 'APPROVED', required: true },
              { type: 'PHOTO', status: 'APPROVED', required: true },
            ],
            pending_documents: ['AADHAAR'],
            can_accept_bookings: false,
            message: 'Please complete Aadhaar verification to start accepting patients and bookings',
          };
        }

        // --- PHYSICIAN PROFILE & CRM PLANS ---
        else if ((url.includes('/physician/profile') || url.includes('/doctor/profile')) && method === 'get') {
          data = {
            doctor_id: 'DOC-10294',
            full_name: 'Dr. Mohammed Kaif',
            qualifications: 'MBBS, MD',
            specialization: 'General Physician',
            registration: {
              registration_number: 'MPMC/2015/123456',
              state_council: 'Madhya Pradesh Medical Council',
              year_of_registration: 2015,
            },
            years_of_experience: 8,
            languages: ['English', 'Hindi'],
            bio: 'General physician with focus on preventive care and lifestyle disease management.',
            verification_status: 'VERIFIED',
            crm_subscription: {
              plan: 'PROFESSIONAL',
              status: 'ACTIVE',
              expires_at: '2027-02-28T23:59:59Z',
            },
          };
        } else if ((url.includes('/physician/profile') || url.includes('/doctor/profile')) && method === 'put') {
          const body = typeof config.data === 'string' ? JSON.parse(config.data) : config.data;
          message = 'Profile updated successfully';
          data = {
            doctor_id: 'DOC-10294',
            ...body,
            updated_at: new Date().toISOString(),
          };
        } else if (url.includes('/crm/plans')) {
          data = { plans: MOCK_CRM_PLANS };
        } else if (url.includes('/physician/subscription') && method === 'post') {
          status = 201;
          message = 'Subscription activated successfully';
          data = {
            subscription_id: 'sub_' + Date.now(),
            plan_code: 'PROFESSIONAL',
            status: 'ACTIVE',
            started_at: new Date().toISOString(),
            current_period_end: new Date(Date.now() + 365 * 86400000).toISOString(),
            features: ['PATIENT_MANAGEMENT', 'OPD_CONSULTATION', 'ADMISSIONS_AND_ROUNDS', 'CARE_TEAM_MANAGEMENT'],
          };
        } else if (url.includes('/physician/subscription') && method === 'get') {
          data = {
            subscription_id: 'sub_prof_001',
            plan_code: 'PROFESSIONAL',
            status: 'ACTIVE',
            started_at: '2026-08-01T00:00:00Z',
            current_period_end: '2027-08-01T23:59:59Z',
            features: [
              'PATIENT_MANAGEMENT',
              'OPD_CONSULTATION',
              'ADMISSIONS_AND_ROUNDS',
              'CARE_TEAM_MANAGEMENT',
              'AI_DOCUMENT_ASSISTANCE',
              'MULTI_LOCATION',
            ],
          };
        } else if (url.includes('/physician/onboarding-complete')) {
          data = { is_onboarding_complete: true };
        }

        // --- LOCATIONS & SCHEDULES ---
        else if (url.includes('/physician/locations') && method === 'get') {
          data = {
            items: MOCK_LOCATIONS.map((loc) => ({
              location_id: loc.id,
              location_type: 'CLINIC',
              name: loc.name,
              address: loc.addressLine1 + (loc.addressLine2 ? ', ' + loc.addressLine2 : ''),
              city: loc.city,
              state: loc.state,
              pincode: loc.pincode,
              latitude: loc.latitude,
              longitude: loc.longitude,
              contact_phone: loc.contactPhone,
              is_active: loc.active,
              created_at: '2026-08-01T10:00:00Z',
            })),
            pagination: { page: 1, limit: 20, total: MOCK_LOCATIONS.length },
          };
        } else if (url.includes('/physician/locations') && method === 'post') {
          const body = typeof config.data === 'string' ? JSON.parse(config.data) : config.data;
          status = 201;
          message = 'Location created successfully';
          data = {
            location_id: 'loc_' + Date.now(),
            name: body.name,
            is_active: true,
          };
        } else if (url.includes('/physician/schedules') && method === 'get') {
          data = {
            items: [
              {
                schedule_id: 'sch_101',
                location_id: 'loc_001',
                day_of_week: 'MONDAY',
                start_time: '09:00:00',
                end_time: '13:00:00',
                slot_duration_minutes: 15,
                consultation_type: 'OPD',
                is_active: true,
              },
              {
                schedule_id: 'sch_102',
                location_id: 'loc_001',
                day_of_week: 'MONDAY',
                start_time: '17:00:00',
                end_time: '20:00:00',
                slot_duration_minutes: 15,
                consultation_type: 'BOTH',
                is_active: true,
              },
            ],
          };
        } else if (url.includes('/physician/schedules') && method === 'post') {
          status = 201;
          message = 'Schedule created successfully';
          data = { schedule_id: 'sch_' + Date.now() };
        }

        // --- DASHBOARD & NOTIFICATIONS ---
        else if (url.includes('/physician/dashboard')) {
          data = {
            opd_today: 12,
            online_consultations_today: 3,
            follow_ups_today: 5,
            admitted_patients: 1,
            patients_requiring_review: 2,
            rounds_today: 4,
            procedures_today: 1,
            surgeries_today: 0,
            todays_fees: 18500,
            locations: [{ location_id: 'loc_001', name: 'Sharma Heart Care Clinic' }],
            care_team_summary: { active_teams: 1, members_online: 3 },
            earnings: {
              consultation: 12000,
              round: 2500,
              procedure: 4000,
              surgery: 0,
              gross: 18500,
              hanuone_fee: 1850,
              net: 16650,
              pending: 3500,
              settled: 13150,
            },
          };
        } else if (url.includes('/notifications') && method === 'get') {
          data = {
            notifications: MOCK_NOTIFICATIONS.map((n) => ({
              notification_id: n.id,
              type: 'consultation',
              title: n.title,
              message: n.message,
              data: { action_url: '/consultations' },
              read: n.read,
              priority: 'high',
              created_at: n.timestamp,
            })),
            unread_count: MOCK_NOTIFICATIONS.filter((n) => !n.read).length,
            pagination: { current_page: 1, total_pages: 1, total_notifications: MOCK_NOTIFICATIONS.length },
          };
        } else if (url.includes('/notifications') && method === 'put') {
          message = 'Notification marked as read';
          data = { success: true };
        } else if (url.includes('/notifications/preferences')) {
          message = 'Notification preferences updated';
          data = { success: true };
        }

        // --- PATIENTS DOMAIN (D13 - D20) ---
        else if (url.includes('/physician/patients/search')) {
          data = {
            candidates: MOCK_PATIENTS.map((p) => ({
              patient_id: p.id,
              masked_mobile: p.mobile ? p.mobile.substring(0, 6) + '****' : '+91 98*** *7231',
              display_name: p.fullName,
              dob_year: 1994,
              existing_relationship: true,
            })),
          };
        } else if (url.includes('/physician/patients/invitations') && method === 'get') {
          data = {
            invitations: MOCK_PATIENT_INVITATIONS.map((inv) => ({
              invitation_id: inv.id,
              patient_name: inv.patientName,
              mobile: inv.mobile,
              claim_code: 'CLAIM-' + inv.id,
              status: inv.status.toUpperCase(),
              sent_at: inv.sentAt,
              expires_at: '2026-10-16T12:00:00Z',
            })),
          };
        } else if (url.includes('/physician/patients/invitations') && url.includes('/resend')) {
          message = 'Invitation resent successfully';
          data = { success: true };
        } else if (url.includes('/physician/patients/invitations') && method === 'delete') {
          message = 'Invitation revoked successfully';
          data = { success: true };
        } else if (url.includes('/physician/patients') && method === 'post') {
          status = 201;
          message = 'Patient linked or invitation sent';
          data = {
            patient_id: 'PAT-' + Math.floor(100000 + Math.random() * 900000),
            relationship_id: 'rel_' + Date.now(),
            patient_status: 'INVITED',
          };
        } else if (url.includes('/physician/patients/') && url.includes('/summary')) {
          const patientId = url.split('/patients/')[1]?.split('/summary')[0] || 'PAT-001245';
          const mockSummary = MOCK_CLINICAL_SUMMARIES[patientId] || MOCK_CLINICAL_SUMMARIES['PAT-001245'];
          data = {
            patient_id: patientId,
            allergies: mockSummary.allergies.map((a) => ({ name: a, severity: 'High', reaction: 'Urticaria / Allergy' })),
            chronic_conditions: mockSummary.chronicConditions.map((c) => ({
              name: c,
              diagnosed_date: '15 Oct 2025',
              status: 'Controlled',
            })),
            current_medications: mockSummary.currentMedications.map((m) => ({
              name: m.name,
              dosage: m.dosage,
              frequency: m.frequency,
              duration: m.duration,
              prescribed_by: 'Dr. Mohammed Kaif',
              start_date: '15 Oct 2025',
            })),
            vitals: {
              blood_pressure: mockSummary.vitals?.bloodPressure || '118/76 mmHg',
              heart_rate: mockSummary.vitals?.heartRate || '82 bpm',
              temperature: mockSummary.vitals?.temperature || '98.4 °F',
              spo2: mockSummary.vitals?.spo2 || '98 %',
              weight: mockSummary.vitals?.weight || '58 kg',
              bmi: mockSummary.vitals?.bmi || '22.6 kg/m²',
              recorded_at: mockSummary.vitals?.recordedAt || '15 Oct 2026, 10:30 AM',
            },
            past_surgeries: [
              { procedure: 'Laparoscopic Appendectomy', year: '2018', hospital: 'City Care Hospital' },
            ],
            family_history: ['Father: Type 2 Diabetes Mellitus', 'Mother: Essential Hypertension'],
            social_history: ['Non-smoker', 'Occasional alcohol consumption'],
          };
        } else if (url.includes('/physician/patients/') && url.includes('/timeline')) {
          const patientId = url.split('/patients/')[1]?.split('/timeline')[0] || 'PAT-001245';
          const mockEvents = MOCK_TIMELINE_EVENTS[patientId] || MOCK_TIMELINE_EVENTS['PAT-001245'];
          data = {
            events: mockEvents.map((e: any) => ({
              event_id: e.id,
              event_type: e.type,
              event_datetime: e.date,
              title: e.title,
              summary: e.details,
              source_reference: {
                entity_type: e.type,
                entity_id: 'REF-' + e.id,
                doctor_name: e.doctor,
                location: e.location || 'Sharma Heart Care Clinic',
              },
            })),
          };
        } else if (url.includes('/physician/patients/') && method === 'get') {
          const patientId = url.split('/physician/patients/')[1]?.split('?')[0];
          const found = MOCK_PATIENTS.find((p) => p.id === patientId) || MOCK_PATIENTS[0];
          data = {
            patient_id: found.id,
            full_name: found.fullName,
            gender: found.gender,
            date_of_birth: '1994-03-14',
            age: found.age,
            blood_group: found.bloodGroup,
            mobile: found.mobile,
            email: found.email,
            primary_doctor: 'Dr. Mohammed Kaif',
            first_visit_at: '2025-08-12T10:00:00Z',
            last_visit_at: '2026-10-15T10:30:00Z',
            allergies: ['Penicillin'],
            active_care: {
              status: 'FOLLOW_UP_DUE',
              last_visit: '15 Oct 2026',
              next_follow_up: '25 Oct 2026',
              ongoing_issues: 'Hypertension, Regular follow-up',
            },
            consent: {
              status: 'GRANTED',
              scope: 'FULL_CLINICAL_TREATMENT',
              valid_until: '2027-08-12T00:00:00Z',
            },
          };
        } else if (url.includes('/physician/patients') && method === 'get') {
          data = {
            items: MOCK_PATIENTS.map((p) => ({
              patient_id: p.id,
              display_name: p.fullName,
              age: p.age,
              gender: p.gender,
              relationship_type: 'PRIMARY',
              last_visit_at: '2026-10-15T10:30:00Z',
              status: p.status,
            })),
            pagination: { page: 1, limit: 20, total: MOCK_PATIENTS.length },
          };
        }

        // --- SUPPORT DESK ---
        else if (url.includes('/support/tickets') && method === 'post') {
          status = 201;
          message = 'Your ticket has been created. We will respond within 24 hours.';
          data = {
            ticket_id: 'tkt_' + Date.now(),
            ticket_number: 'HNU-2026-' + Math.floor(1000 + Math.random() * 9000),
            status: 'open',
            priority: 'medium',
            created_at: new Date().toISOString(),
          };
        } else if (url.includes('/support/tickets') && method === 'get') {
          data = {
            tickets: [
              {
                ticket_id: 'tkt_101',
                ticket_number: 'HNU-2026-1001',
                category: 'technical',
                priority: 'medium',
                subject: 'Query regarding schedule recurring slots',
                status: 'open',
                created_at: new Date(Date.now() - 86400000).toISOString(),
              },
            ],
            total_tickets: 1,
          };
        }

        // --- DOCTOR-TO-DOCTOR ACCESS REQUESTS (BATCH 06) ---
        else if (url.includes('/physician/access-requests')) {
          const detailMatch = url.match(/\/physician\/access-requests\/([A-Za-z0-9_-]+)/);
          const reqId = detailMatch ? detailMatch[1] : null;

          if (method === 'delete' && reqId) {
            status = 200;
            message = 'Access request cancelled successfully';
            data = {
              request_id: reqId,
              status: 'CANCELLED',
            };
          } else if (method === 'post') {
            status = 201;
            message = 'Access request dispatched to patient for consent verification';
            let postBody: any = {};
            try {
              postBody = config.data
                ? typeof config.data === 'string'
                  ? JSON.parse(config.data)
                  : config.data
                : {};
            } catch {
              postBody = {};
            }

            const newId = `REQ-2026-${String(accessRequestsStore.length + 1).padStart(3, '0')}`;
            data = {
              request_id: newId,
              status: 'PENDING',
              patient_id: postBody.patient_id || 'PAT-001245',
              created_at: new Date().toISOString(),
              expires_at: new Date(Date.now() + 7 * 86400000).toISOString(),
            };
          } else if (method === 'get' && reqId && reqId !== 'access-requests') {
            const found = accessRequestsStore.find((r) => r.id === reqId) || accessRequestsStore[0];
            data = {
              request_id: found.id,
              status: found.status,
              patient: {
                patient_id: found.patientId,
                name: found.patientName,
                age: found.patientAge,
                gender: found.patientGender,
              },
              requesting_doctor: {
                doctor_id: found.requestingDoctorId,
                name: found.requestingDoctorName,
                clinic: 'Sharma Heart Care Clinic',
              },
              source_doctor: {
                doctor_id: found.sourceDoctorId,
                name: found.sourceDoctorName,
                specialty: found.sourceDoctorSpecialty,
                clinic: found.sourceDoctorClinic,
              },
              scope: {
                requested_categories: found.recordCategories,
                approved_categories:
                  found.authorizedScope?.categories ||
                  (found.status === 'APPROVED' ? found.recordCategories : []),
                date_from: found.dateFrom,
                date_to: found.dateTo,
                purpose: found.purpose,
                expiry_days: found.expiryDays,
                valid_until: found.expiresAt,
              },
              timeline: found.timeline,
              decision_notes: found.decisionNotes,
              decided_at: found.decidedAt,
              created_at: found.requestedAt,
            };
          } else {
            // GET list
            const total = accessRequestsStore.length;
            const pending = accessRequestsStore.filter((r) => r.status === 'PENDING').length;
            const approved = accessRequestsStore.filter((r) => r.status === 'APPROVED').length;
            const history = accessRequestsStore.filter((r) =>
              ['DENIED', 'EXPIRED', 'CANCELLED', 'REVOKED'].includes(r.status)
            ).length;

            data = {
              requests: accessRequestsStore,
              summary: { total, pending, approved, history },
              pagination: { page: 1, limit: 20, total },
            };
          }
        }

        // --- PATIENT CONSENT SIMULATION (BATCH 07) ---
        else if (url.includes('/patient/consent-requests')) {
          const decisionMatch = url.match(/\/patient\/consent-requests\/([A-Za-z0-9_-]+)\/decision/);
          if (decisionMatch && method === 'post') {
            const reqId = decisionMatch[1];
            let postBody: any = {};
            try {
              postBody = config.data ? (typeof config.data === 'string' ? JSON.parse(config.data) : config.data) : {};
            } catch (e) {}

            const decision = postBody.decision || 'APPROVED';
            // Update accessRequestsStore
            const targetIdx = accessRequestsStore.findIndex((r) => r.id === reqId);
            if (targetIdx >= 0) {
              const old = accessRequestsStore[targetIdx];
              accessRequestsStore[targetIdx] = {
                ...old,
                status: decision === 'APPROVED' ? 'APPROVED' : 'DENIED',
                decidedAt: new Date().toISOString(),
                decisionNotes: postBody.notes || (decision === 'APPROVED' ? 'Approved by patient' : 'Denied by patient'),
                authorizedScope:
                  decision === 'APPROVED'
                    ? {
                        categories: postBody.approved_categories || old.recordCategories,
                        dateFrom: old.dateFrom,
                        dateTo: old.dateTo,
                        validUntil: new Date(Date.now() + 7 * 86400000).toISOString(),
                      }
                    : undefined,
              };
            }

            const pIdx = patientConsentRequestsStore.findIndex((r) => r.id === reqId);
            if (pIdx >= 0) {
              patientConsentRequestsStore[pIdx] = {
                ...patientConsentRequestsStore[pIdx],
                status: decision === 'APPROVED' ? 'APPROVED' : 'DENIED',
              };
            }

            // Also add to active consents if approved
            if (decision === 'APPROVED') {
              activePatientConsentsStore.unshift({
                consent_id: 'CNS-' + Date.now(),
                request_id: reqId,
                doctor_name: 'Dr. Mohammed Kaif',
                doctor_id: 'DOC-10294',
                clinic: 'HanuCare Super Specialty',
                categories: postBody.approved_categories || ['Discharge Summary', 'Prescriptions'],
                granted_on: new Date().toISOString().split('T')[0],
                valid_until: new Date(Date.now() + (postBody.access_duration_days || 7) * 86400000).toISOString().split('T')[0],
                status: 'ACTIVE',
              });
            }

            status = 200;
            message = `Consent decision [${decision}] recorded successfully`;
            data = {
              consent_id: 'CNS-' + Date.now(),
              request_id: reqId,
              status: decision,
              valid_from: new Date().toISOString(),
              valid_until: new Date(Date.now() + (postBody.access_duration_days || 7) * 86400000).toISOString(),
              access_token: 'tok_scope_' + Math.random().toString(36).substring(7),
            };
          } else {
            // GET list
            data = {
              total: patientConsentRequestsStore.length,
              requests: patientConsentRequestsStore,
            };
          }
        } else if (url.includes('/patient/consents/active') && method === 'get') {
          data = {
            consents: activePatientConsentsStore,
          };
        } else if (url.includes('/patient/consents/') && url.includes('/revoke') && method === 'post') {
          const cidMatch = url.match(/\/patient\/consents\/([A-Za-z0-9_-]+)\/revoke/);
          const cid = cidMatch ? cidMatch[1] : 'CNS-UNKNOWN';
          activePatientConsentsStore = activePatientConsentsStore.filter((c) => c.consent_id !== cid);
          status = 200;
          message = 'Access permission revoked immediately';
          data = {
            consent_id: cid,
            status: 'REVOKED',
            revoked_at: new Date().toISOString(),
          };
        }

        // --- CLINICAL EPISODES & OPD ENCOUNTERS (BATCH 08) ---
        else if (url.includes('/physician/diagnoses/search') && method === 'get') {
          const query = (config.params?.query || '').toLowerCase();
          const results = MOCK_ICD10_DATABASE.filter(
            (item: any) => item.code.toLowerCase().includes(query) || item.description.toLowerCase().includes(query)
          );
          data = { results: results.length ? results : MOCK_ICD10_DATABASE.slice(0, 5) };
        } else if (url.includes('/physician/episodes')) {
          const epMatch = url.match(/\/physician\/episodes\/([A-Za-z0-9_-]+)/);
          const epId = epMatch ? epMatch[1] : null;

          if (url.includes('/opd-draft') && method === 'put') {
            status = 200;
            message = 'OPD visit draft saved';
            data = { episode_id: epId, last_saved_at: new Date().toISOString() };
          } else if (url.includes('/vitals') && method === 'post') {
            status = 200;
            message = 'Vitals and examination findings recorded';
            data = {
              episode_id: epId,
              vitals_recorded: true,
              bmi: 24.58,
              saved_at: new Date().toISOString(),
            };
          } else if (url.includes('/diagnoses') && method === 'post') {
            status = 200;
            message = 'Diagnosis and treatment plan saved';
            data = {
              episode_id: epId,
              diagnoses_count: 2,
              ready_for_prescription: true,
              updated_at: new Date().toISOString(),
            };
          } else if (url.includes('/prescriptions')) {
            if (method === 'post') {
              let postBody: any = {};
              try {
                postBody = config.data ? (typeof config.data === 'string' ? JSON.parse(config.data) : config.data) : {};
              } catch (e) {}

              const newRx = {
                prescription_id: 'RX-2026-' + Math.floor(1000 + Math.random() * 9000),
                episode_id: epId || 'EP-2026-8801',
                encounter_number: 'OPD-2026-1029',
                patient: {
                  id: 'PAT-001245',
                  name: 'Priya Sharma',
                  age: 32,
                  gender: 'Female',
                },
                doctor: {
                  id: 'DOC-10294',
                  name: 'Dr. Mohammed Kaif',
                  qualification: 'MBBS, MD (General Medicine)',
                  registration_no: 'MPMC/2015/123456',
                  clinic: 'Sharma Heart Care Clinic',
                },
                medications: (postBody.medications || []).map((m: any, idx: number) => ({
                  id: 'rx_item_' + (idx + 1),
                  medication_id: m.medication_id || 'med_' + (idx + 1),
                  name: m.name,
                  dosage_form: m.dosage_form || 'Tablet',
                  frequency: m.frequency || 'OD',
                  timing: m.timing || 'AFTER_FOOD',
                  duration_days: m.duration_days || 7,
                  quantity: m.quantity || (m.duration_days || 7),
                  instructions: m.instructions || '',
                })),
                general_advice: postBody.general_advice || 'Continue regular medication as advised.',
                follow_up_date: postBody.follow_up_date || '2026-11-01',
                status: 'DRAFT',
                created_at: new Date().toISOString(),
              };

              if (epId) {
                prescriptionsStore[epId] = newRx;
              }
              status = 200;
              message = 'Prescription saved to encounter draft';
              data = newRx;
            } else {
              data = (epId && prescriptionsStore[epId]) || prescriptionsStore['EP-2026-8801'];
            }
          } else if (url.includes('/finalize') && method === 'post') {
            status = 200;
            message = 'Encounter finalized & locked with digital signature';
            const existingRx = (epId && prescriptionsStore[epId]) || prescriptionsStore['EP-2026-8801'];
            const finalizedRx = {
              ...existingRx,
              status: 'FINALIZED',
              finalized_at: new Date().toISOString(),
              signature_hash: 'SIG-SHA256-KAIF-MPMC123456-' + Date.now(),
              pdf_url: `https://cdn.hanuone.com/rx/RX-2026-${epId || '8801'}.pdf`,
            };
            if (epId) {
              prescriptionsStore[epId] = finalizedRx;
            }
            data = finalizedRx;
          } else if (url.includes('/cancel') && method === 'post') {
            status = 200;
            message = 'Encounter cancelled and locked';
            data = {
              episode_id: epId,
              status: 'CANCELLED',
              cancelled_at: new Date().toISOString(),
            };
          } else if (url.includes('/summary') && method === 'get') {
            status = 200;
            data = {
              episode: (epId && MOCK_EPISODES[epId]) || MOCK_EPISODES['EP-2026-8801'],
              prescription: (epId && prescriptionsStore[epId]) || prescriptionsStore['EP-2026-8801'],
            };
          } else if (method === 'post') {
            // Create Episode
            status = 201;
            message = 'Clinical episode initialized';
            let postBody: any = {};
            try {
              postBody = config.data ? (typeof config.data === 'string' ? JSON.parse(config.data) : config.data) : {};
            } catch (e) {}

            const newId = 'EP-2026-' + Math.floor(1000 + Math.random() * 9000);
            const newEpisode = {
              episode_id: newId,
              encounter_number: 'OPD-2026-' + Math.floor(1000 + Math.random() * 9000),
              status: 'IN_PROGRESS',
              episode_type: postBody.episode_type || 'OPD_VISIT',
              patient: {
                id: postBody.patient_id || 'PAT-001245',
                name: 'Priya Sharma',
                age: 32,
                gender: 'Female',
                blood_group: 'B+',
              },
              location: {
                id: postBody.location_id || 'loc_001',
                name: 'Sharma Heart Care Clinic',
              },
              visit_metadata: {
                type: 'OPD_VISIT',
                fee: 600,
                payment_status: 'PAID',
              },
              chief_complaint_category: postBody.chief_complaint_category || 'Cardiovascular',
              draft_data: {
                complaints: [],
                vitals: null,
                diagnoses: [],
              },
              started_at: new Date().toISOString(),
            };
            MOCK_EPISODES[newId] = newEpisode;
            data = newEpisode;
          } else if (method === 'get' && epId) {
            data = MOCK_EPISODES[epId] || MOCK_EPISODES['EP-2026-8801'];
          }
        }

        // --- BATCH 09: MEDICATIONS SEARCH ---
        else if (url.includes('/physician/medications/search') && method === 'get') {
          const query = (config.params?.query || '').toLowerCase();
          const results = MOCK_MEDICATIONS_DATABASE.filter(
            (med) =>
              med.name.toLowerCase().includes(query) ||
              med.generic_name.toLowerCase().includes(query) ||
              med.category.toLowerCase().includes(query)
          );
          data = { results: results.length ? results : MOCK_MEDICATIONS_DATABASE.slice(0, 5) };
        }

        // --- BATCH 09: TELECONSULT QUEUE & SESSIONS ---
        else if (url.includes('/physician/teleconsult/queue') && method === 'get') {
          data = { queue: teleconsultQueueStore };
        } else if (url.includes('/physician/teleconsult/sessions/')) {
          const sMatch = url.match(/\/physician\/teleconsult\/sessions\/([A-Za-z0-9_-]+)/);
          const sId = sMatch ? sMatch[1] : 'TC-UNKNOWN';

          if (url.includes('/start') && method === 'post') {
            const idx = teleconsultQueueStore.findIndex((q) => q.session_id === sId);
            if (idx >= 0) {
              teleconsultQueueStore[idx].status = 'IN_CALL';
            }
            status = 200;
            message = 'Teleconsultation session connected';
            data = {
              session_id: sId,
              room_token: 'tok_webrtc_' + Math.random().toString(36).substring(7),
              started_at: new Date().toISOString(),
            };
          } else if (url.includes('/end') && method === 'post') {
            const idx = teleconsultQueueStore.findIndex((q) => q.session_id === sId);
            if (idx >= 0) {
              teleconsultQueueStore[idx].status = 'COMPLETED';
            }
            status = 200;
            message = 'Teleconsultation ended';
            data = {
              session_id: sId,
              duration_seconds: 342,
              ended_at: new Date().toISOString(),
            };
          }
        }

        // --- BATCH 10: CLINICAL NOTES & SOAP DOCUMENTATION ---
        else if (url.includes('/clinical-notes')) {
          const noteMatch = url.match(/\/clinical-notes\/([A-Za-z0-9_-]+)/);
          const noteId = noteMatch ? noteMatch[1] : null;

          if (url.includes('/amend') && method === 'post' && noteId) {
            let postBody: any = {};
            try {
              postBody = config.data ? (typeof config.data === 'string' ? JSON.parse(config.data) : config.data) : {};
            } catch (e) {}

            const idx = clinicalNotesStore.findIndex((n) => n.note_id === noteId);
            if (idx >= 0) {
              const newAmendment = {
                amendment_id: 'AMD-' + Date.now(),
                doctor_name: 'Dr. Mohammed Kaif',
                timestamp: new Date().toISOString(),
                reason: postBody.reason || 'Clinical clarification',
                addendum_text: postBody.addendum_text || '',
              };
              clinicalNotesStore[idx].amendments.push(newAmendment);
              data = clinicalNotesStore[idx];
            } else {
              data = clinicalNotesStore[0];
            }
            status = 200;
            message = 'Addendum successfully added to clinical note';
          } else if (method === 'post') {
            let postBody: any = {};
            try {
              postBody = config.data ? (typeof config.data === 'string' ? JSON.parse(config.data) : config.data) : {};
            } catch (e) {}

            const newNote = {
              note_id: 'NOTE-2026-' + Math.floor(100 + Math.random() * 900),
              patient_id: postBody.patient_id || 'PAT-001245',
              patient_name: 'Priya Sharma',
              encounter_id: postBody.encounter_id || 'OPD-2026-1029',
              author_doctor_name: 'Dr. Mohammed Kaif',
              note_type: postBody.note_type || 'SOAP',
              title: postBody.title || 'Clinical SOAP Note',
              subjective: postBody.subjective || '',
              objective: postBody.objective || '',
              assessment: postBody.assessment || '',
              plan: postBody.plan || '',
              created_at: new Date().toISOString(),
              status: 'FINALIZED' as const,
              amendments: [],
            };
            clinicalNotesStore.unshift(newNote);
            status = 201;
            message = 'Clinical SOAP note created';
            data = newNote;
          } else if (method === 'get' && noteId) {
            data = clinicalNotesStore.find((n) => n.note_id === noteId) || clinicalNotesStore[0];
          }
        } else if (url.includes('/patients/') && url.includes('/clinical-notes') && method === 'get') {
          const patMatch = url.match(/\/patients\/([A-Za-z0-9_-]+)\/clinical-notes/);
          const patId = patMatch ? patMatch[1] : 'PAT-001245';
          const patientNotes = clinicalNotesStore.filter((n) => n.patient_id === patId);
          data = { notes: patientNotes.length ? patientNotes : clinicalNotesStore };
        }

        // --- BATCH 10: PATIENT DOCUMENTS VAULT ---
        else if (url.includes('/physician/documents')) {
          const docMatch = url.match(/\/documents\/([A-Za-z0-9_-]+)/);
          const docId = docMatch ? docMatch[1] : null;

          if (url.includes('/upload') && method === 'post') {
            let postBody: any = {};
            try {
              postBody = config.data ? (typeof config.data === 'string' ? JSON.parse(config.data) : config.data) : {};
            } catch (e) {}

            const newDoc = {
              document_id: 'DOC-2026-' + Math.floor(100 + Math.random() * 900),
              patient_id: postBody.patient_id || 'PAT-001245',
              patient_name: 'Priya Sharma',
              title: postBody.title || 'Patient Clinical Document',
              category: postBody.category || 'LAB_REPORT',
              issuing_facility: postBody.issuing_facility || 'Sharma Heart Care Clinic',
              document_date: postBody.document_date || new Date().toISOString().split('T')[0],
              file_format: postBody.file_format || 'PDF',
              file_size_kb: postBody.file_size_kb || 350,
              preview_url: postBody.preview_url || 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800',
              verified: true,
              uploaded_at: new Date().toISOString(),
              doctor_notes: postBody.doctor_notes || '',
            };
            patientDocumentsStore.unshift(newDoc);
            status = 201;
            message = 'Document uploaded & catalogued securely';
            data = newDoc;
          } else if (url.includes('/share-link') && method === 'post' && docId) {
            status = 200;
            message = 'Secure time-bound link generated';
            data = {
              share_url: `https://hanuone.com/vault/shared/${docId}?token=${Math.random().toString(36).substring(5)}`,
              expires_at: new Date(Date.now() + 3600000).toISOString(),
            };
          } else if (method === 'delete' && docId) {
            patientDocumentsStore = patientDocumentsStore.filter((d) => d.document_id !== docId);
            status = 200;
            message = 'Document removed from patient record';
            data = { document_id: docId, deleted: true };
          } else if (method === 'get' && docId) {
            data = patientDocumentsStore.find((d) => d.document_id === docId) || patientDocumentsStore[0];
          }
        } else if (url.includes('/patients/') && url.includes('/documents') && method === 'get') {
          const patMatch = url.match(/\/patients\/([A-Za-z0-9_-]+)\/documents/);
          const patId = patMatch ? patMatch[1] : 'PAT-001245';
          const patientDocs = patientDocumentsStore.filter((d) => d.patient_id === patId);
          data = { documents: patientDocs.length ? patientDocs : patientDocumentsStore };
        }

        // --- BATCH 12: INPATIENT ADMISSIONS ---
        else if (url.includes('/physician/admissions')) {
          const admMatch = url.match(/\/physician\/admissions\/([A-Za-z0-9_-]+)/);
          const admId = admMatch ? admMatch[1] : null;

          if (method === 'post') {
            let postBody: any = {};
            try {
              postBody = config.data ? (typeof config.data === 'string' ? JSON.parse(config.data) : config.data) : {};
            } catch (e) {}

            const newAdm = {
              id: 'ADM-2026-' + Math.floor(100 + Math.random() * 900),
              admission_number: 'IPD-' + Math.floor(1000 + Math.random() * 9000),
              patient_id: postBody.patient_id || 'PAT-001245',
              patient_name: postBody.patient_name || 'Priya Sharma',
              age: postBody.age || 38,
              gender: postBody.gender || 'Female',
              avatar_url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200',
              facility_id: postBody.facility_id || 'loc_002',
              facility_name: postBody.facility_name || 'City Care Hospital',
              ward: postBody.ward || 'General Medical Ward',
              bed_number: postBody.bed_number || 'Bed 101',
              admission_date: new Date().toISOString(),
              admitting_diagnosis: postBody.admitting_diagnosis || 'Under Observation',
              attending_physician: 'Dr. Mohammed Kaif',
              status: 'ACTIVE' as const,
              estimated_stay_days: postBody.estimated_stay_days || 3,
              day_of_stay: 1,
              severity: (postBody.severity || 'STABLE') as 'CRITICAL' | 'MODERATE' | 'STABLE',
              vitals_summary: postBody.vitals_summary || {
                bp: '120/80',
                hr: 75,
                spo2: 98,
                temp: '98.6°F',
                rr: 16,
              },
              care_team_count: 2,
              rounds_count: 0,
              clinical_notes: postBody.notes || 'Admitted for ongoing clinical management.',
              daily_orders: postBody.daily_orders || ['Vitals monitoring Q6H', 'General diet'],
            };
            admissionsStore.unshift(newAdm);
            status = 201;
            message = 'Inpatient admission created successfully';
            data = { admission: newAdm };
          } else if (method === 'put' && admId) {
            let putBody: any = {};
            try {
              putBody = config.data ? (typeof config.data === 'string' ? JSON.parse(config.data) : config.data) : {};
            } catch (e) {}

            const idx = admissionsStore.findIndex((a: any) => a.id === admId);
            if (idx >= 0) {
              admissionsStore[idx] = { ...admissionsStore[idx], ...putBody };
              data = { admission: admissionsStore[idx] };
              message = 'Admission updated successfully';
            } else {
              data = { admission: admissionsStore[0] };
            }
          } else if (method === 'get' && admId) {
            const found = admissionsStore.find((a: any) => a.id === admId);
            data = { admission: found || admissionsStore[0] };
          } else if (method === 'get') {
            const queryParams = config.params || {};
            let list = [...admissionsStore];
            if (queryParams.status) {
              list = list.filter((a: any) => a.status === queryParams.status);
            }
            if (queryParams.ward) {
              list = list.filter((a: any) => a.ward.toLowerCase().includes(queryParams.ward.toLowerCase()));
            }
            if (queryParams.search) {
              const q = queryParams.search.toLowerCase();
              list = list.filter((a: any) =>
                a.patient_name.toLowerCase().includes(q) ||
                a.admission_number.toLowerCase().includes(q) ||
                a.bed_number.toLowerCase().includes(q)
              );
            }
            data = { admissions: list, total: list.length };
          }
        }

        // --- BATCH 12: INPATIENT ROUNDS ---
        else if (url.includes('/physician/rounds')) {
          const roundMatch = url.match(/\/physician\/rounds\/([A-Za-z0-9_-]+)/);
          const roundId = roundMatch ? roundMatch[1] : null;

          if (method === 'post') {
            let postBody: any = {};
            try {
              postBody = config.data ? (typeof config.data === 'string' ? JSON.parse(config.data) : config.data) : {};
            } catch (e) {}

            const newRound = {
              id: 'RND-2026-' + Math.floor(100 + Math.random() * 900),
              admission_id: postBody.admission_id || 'ADM-2026-001',
              patient_id: postBody.patient_id || 'PAT-001245',
              patient_name: postBody.patient_name || 'Priya Sharma',
              ward: postBody.ward || 'Deluxe Ward (Floor 4)',
              bed_number: postBody.bed_number || 'Bed 402-A',
              round_date: new Date().toISOString(),
              round_time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              attending_doctor: 'Dr. Mohammed Kaif',
              status: 'COMPLETED' as const,
              observation: postBody.observation || 'Patient assessed at bedside. Clear progression.',
              vitals: postBody.vitals || {
                bp: '120/80',
                pulse: 76,
                temp: '98.4°F',
                spo2: 99,
                rr: 16,
              },
              medication_adjustments: postBody.medication_adjustments || 'Continue current regimen.',
              nursing_instructions: postBody.nursing_instructions || 'Routine vital signs Q6H.',
              plan_for_day: postBody.plan_for_day || 'Continue current management.',
              discharge_readiness: (postBody.discharge_readiness || 'NOT_READY') as 'READY' | 'NOT_READY' | 'UNDER_EVALUATION',
            };
            roundsStore.unshift(newRound);

            // Increment rounds_count in parent admission
            const parentAdm = admissionsStore.find((a: any) => a.id === newRound.admission_id);
            if (parentAdm) {
              parentAdm.rounds_count = (parentAdm.rounds_count || 0) + 1;
              if (newRound.vitals) {
                parentAdm.vitals_summary = {
                  bp: newRound.vitals.bp,
                  hr: newRound.vitals.pulse,
                  spo2: newRound.vitals.spo2,
                  temp: newRound.vitals.temp,
                  rr: newRound.vitals.rr,
                };
              }
            }

            status = 201;
            message = 'Inpatient round recorded successfully';
            data = { round: newRound };
          } else if (method === 'get' && roundId) {
            const found = roundsStore.find((r: any) => r.id === roundId);
            data = { round: found || roundsStore[0] };
          } else if (method === 'get') {
            const queryParams = config.params || {};
            let list = [...roundsStore];
            if (queryParams.admission_id) {
              list = list.filter((r: any) => r.admission_id === queryParams.admission_id);
            }
            if (queryParams.status) {
              list = list.filter((r: any) => r.status === queryParams.status);
            }
            data = { rounds: list, total: list.length };
          }
        }

        // --- BATCH 13: CARE TEAM & INSTRUCTIONS ---
        else if (url.includes('/physician/care-team')) {
          if (url.includes('/staff-directory') && method === 'get') {
            data = { staff: staffDirectoryStore, total: staffDirectoryStore.length };
          } else if (url.includes('/instructions')) {
            const insMatch = url.match(/\/instructions\/([A-Za-z0-9_-]+)\/status/);
            const insId = insMatch ? insMatch[1] : null;

            if (method === 'put' && insId) {
              let putBody: any = {};
              try {
                putBody = config.data ? (typeof config.data === 'string' ? JSON.parse(config.data) : config.data) : {};
              } catch (e) {}

              const idx = careTeamInstructionsStore.findIndex((i: any) => i.id === insId);
              if (idx >= 0) {
                careTeamInstructionsStore[idx] = {
                  ...careTeamInstructionsStore[idx],
                  status: putBody.status || 'EXECUTED',
                  executed_by: putBody.executed_by || 'Dr. Mohammed Kaif',
                  executed_at: new Date().toISOString(),
                };
                data = { instruction: careTeamInstructionsStore[idx] };
                message = 'Instruction status updated';
              } else {
                data = { instruction: careTeamInstructionsStore[0] };
              }
            } else if (method === 'post') {
              let postBody: any = {};
              try {
                postBody = config.data ? (typeof config.data === 'string' ? JSON.parse(config.data) : config.data) : {};
              } catch (e) {}

              const newIns = {
                id: 'INS-' + Math.floor(100 + Math.random() * 900),
                admission_id: postBody.admission_id || 'ADM-2026-001',
                patient_id: postBody.patient_id || 'PAT-001245',
                title: postBody.title || 'Clinical Instruction',
                category: postBody.category || 'NURSING_CARE',
                priority: postBody.priority || 'ROUTINE',
                instruction_text: postBody.instruction_text || '',
                assigned_to_role: postBody.assigned_to_role || 'Ward Staff',
                created_by_doctor: 'Dr. Mohammed Kaif',
                created_at: new Date().toISOString(),
                status: 'PENDING' as const,
              };
              careTeamInstructionsStore.unshift(newIns);
              status = 201;
              message = 'Care-team instruction added successfully';
              data = { instruction: newIns };
            } else if (method === 'get') {
              const queryParams = config.params || {};
              let list = [...careTeamInstructionsStore];
              if (queryParams.admission_id) {
                list = list.filter((i: any) => i.admission_id === queryParams.admission_id);
              }
              if (queryParams.category && queryParams.category !== 'ALL') {
                list = list.filter((i: any) => i.category === queryParams.category);
              }
              data = { instructions: list, total: list.length };
            }
          } else {
            const memberMatch = url.match(/\/physician\/care-team\/([A-Za-z0-9_-]+)/);
            const memberId = memberMatch ? memberMatch[1] : null;

            if (method === 'delete' && memberId) {
              careTeamStore = careTeamStore.filter((m: any) => m.id !== memberId);
              status = 200;
              message = 'Care-team member removed';
              data = { member_id: memberId, removed: true };
            } else if (method === 'post') {
              let postBody: any = {};
              try {
                postBody = config.data ? (typeof config.data === 'string' ? JSON.parse(config.data) : config.data) : {};
              } catch (e) {}

              const newMember = {
                id: 'CTM-' + Math.floor(100 + Math.random() * 900),
                admission_id: postBody.admission_id || 'ADM-2026-001',
                patient_id: postBody.patient_id || 'PAT-001245',
                staff_id: postBody.staff_id || 'STF-001',
                name: postBody.name || 'Care Team Professional',
                role: postBody.role || 'DUTY_DOCTOR',
                specialty: postBody.specialty || 'Internal Medicine',
                phone: postBody.phone || '+91 98260 00000',
                avatar_url: postBody.avatar_url || 'https://images.unsplash.com/photo-1594824813593-559385fb989e?w=200',
                assigned_at: new Date().toISOString(),
                valid_till: postBody.valid_till || 'Valid till Discharge',
                is_primary: !!postBody.is_primary,
                permissions: postBody.permissions || {
                  can_view_records: true,
                  can_add_clinical_notes: true,
                  can_record_vitals: true,
                  can_administer_medications: false,
                  can_add_orders: false,
                },
              };
              careTeamStore.unshift(newMember);

              // Increment care_team_count in parent admission
              const parentAdm = admissionsStore.find((a: any) => a.id === newMember.admission_id);
              if (parentAdm) {
                parentAdm.care_team_count = (parentAdm.care_team_count || 0) + 1;
              }

              status = 201;
              message = 'Care-team member assigned successfully';
              data = { member: newMember };
            } else if (method === 'get') {
              const queryParams = config.params || {};
              let list = [...careTeamStore];
              if (queryParams.admission_id) {
                list = list.filter((m: any) => m.admission_id === queryParams.admission_id);
              }
              data = { members: list, total: list.length };
            }
          }
        }

        // --- BATCH 14: PROCEDURES ---
        else if (url.includes('/physician/procedures')) {
          const prcMatch = url.match(/\/physician\/procedures\/([A-Za-z0-9_-]+)/);
          const prcId = prcMatch ? prcMatch[1] : null;

          if (method === 'post') {
            let postBody: any = {};
            try {
              postBody = config.data ? (typeof config.data === 'string' ? JSON.parse(config.data) : config.data) : {};
            } catch (e) {}

            const newPrc = {
              id: 'PRC-2026-' + Math.floor(100 + Math.random() * 900),
              patient_id: postBody.patient_id || 'PAT-001245',
              patient_name: postBody.patient_name || 'Priya Sharma',
              procedure_name: postBody.procedure_name || 'Clinical Procedure',
              category: postBody.category || 'THERAPEUTIC',
              date: postBody.date || new Date().toISOString().split('T')[0],
              time: postBody.time || '10:00 AM',
              performed_by: 'Dr. Mohammed Kaif',
              facility_name: postBody.facility_name || 'City Care Hospital',
              anesthesia_type: postBody.anesthesia_type || 'LOCAL',
              indication: postBody.indication || '',
              findings: postBody.findings || 'Procedure executed under aseptic precautions.',
              complications: postBody.complications || 'Nil.',
              post_procedure_care: postBody.post_procedure_care || 'Observe vitals for 2 hours.',
              status: 'COMPLETED' as const,
              fee: postBody.fee || 2500,
            };
            proceduresStore.unshift(newPrc);
            status = 201;
            message = 'Procedure recorded successfully';
            data = { procedure: newPrc };
          } else if (method === 'get' && prcId) {
            const found = proceduresStore.find((p: any) => p.id === prcId);
            data = { procedure: found || proceduresStore[0] };
          } else if (method === 'get') {
            const queryParams = config.params || {};
            let list = [...proceduresStore];
            if (queryParams.patient_id) {
              list = list.filter((p: any) => p.patient_id === queryParams.patient_id);
            }
            if (queryParams.status) {
              list = list.filter((p: any) => p.status === queryParams.status);
            }
            data = { procedures: list, total: list.length };
          }
        }

        // --- BATCH 14: SURGERIES ---
        else if (url.includes('/physician/surgeries')) {
          const srgMatch = url.match(/\/physician\/surgeries\/([A-Za-z0-9_-]+)/);
          const srgId = srgMatch ? srgMatch[1] : null;

          if (method === 'post') {
            let postBody: any = {};
            try {
              postBody = config.data ? (typeof config.data === 'string' ? JSON.parse(config.data) : config.data) : {};
            } catch (e) {}

            const newSrg = {
              id: 'SRG-2026-' + Math.floor(100 + Math.random() * 900),
              admission_id: postBody.admission_id || 'ADM-2026-002',
              patient_id: postBody.patient_id || 'PAT-001246',
              patient_name: postBody.patient_name || 'Rahul Verma',
              surgery_name: postBody.surgery_name || 'Surgical Operation',
              ot_room: postBody.ot_room || 'Main OT 1',
              facility_name: postBody.facility_name || 'City Care Hospital',
              surgery_date: postBody.surgery_date || new Date().toISOString().split('T')[0],
              start_time: postBody.start_time || '09:00 AM',
              end_time: postBody.end_time || '11:00 AM',
              lead_surgeon: 'Dr. Mohammed Kaif',
              assistant_surgeon: postBody.assistant_surgeon || 'Dr. Neha Patel',
              anesthesiologist: postBody.anesthesiologist || 'Dr. Amit Trivedi',
              anesthesia_type: postBody.anesthesia_type || 'GENERAL',
              pre_op_diagnosis: postBody.pre_op_diagnosis || '',
              post_op_diagnosis: postBody.post_op_diagnosis || '',
              operative_findings: postBody.operative_findings || 'Operative intervention completed successfully.',
              implants_used: postBody.implants_used || [],
              blood_loss_ml: postBody.blood_loss_ml || 50,
              post_op_destination: postBody.post_op_destination || 'RECOVERY_ROOM',
              status: 'COMPLETED' as const,
            };
            surgeriesStore.unshift(newSrg);
            status = 201;
            message = 'Surgery recorded successfully';
            data = { surgery: newSrg };
          } else if (method === 'get' && srgId) {
            const found = surgeriesStore.find((s: any) => s.id === srgId);
            data = { surgery: found || surgeriesStore[0] };
          } else if (method === 'get') {
            const queryParams = config.params || {};
            let list = [...surgeriesStore];
            if (queryParams.patient_id) {
              list = list.filter((s: any) => s.patient_id === queryParams.patient_id);
            }
            if (queryParams.status) {
              list = list.filter((s: any) => s.status === queryParams.status);
            }
            data = { surgeries: list, total: list.length };
          }
        }

        // --- BATCH 14: DISCHARGE & DISCHARGE SUMMARY ---
        else if (url.includes('/physician/discharge') || (url.includes('/physician/admissions') && url.includes('/discharge'))) {
          const dscMatch = url.match(/\/discharge\/([A-Za-z0-9_-]+)/);
          const dscId = dscMatch ? dscMatch[1] : null;

          if (method === 'post') {
            let postBody: any = {};
            try {
              postBody = config.data ? (typeof config.data === 'string' ? JSON.parse(config.data) : config.data) : {};
            } catch (e) {}

            const admId = postBody.admission_id || 'ADM-2026-001';
            const adm = admissionsStore.find((a: any) => a.id === admId);
            if (adm) {
              adm.status = 'DISCHARGED';
              adm.discharge_date = new Date().toISOString();
              adm.discharge_condition = postBody.condition_at_discharge || 'RECOVERED';
            }

            const newDsc = {
              id: 'DSC-2026-' + Math.floor(100 + Math.random() * 900),
              admission_id: admId,
              patient_id: postBody.patient_id || (adm ? adm.patient_id : 'PAT-001245'),
              patient_name: postBody.patient_name || (adm ? adm.patient_name : 'Priya Sharma'),
              age: adm ? adm.age : 38,
              gender: adm ? adm.gender : 'Female',
              admission_date: adm ? adm.admission_date : '2026-10-18T09:30:00Z',
              discharge_date: new Date().toISOString(),
              admitting_diagnosis: adm ? adm.admitting_diagnosis : 'Acute Bronchospasm',
              final_diagnosis: postBody.final_diagnosis || (adm ? adm.admitting_diagnosis + ' - Resolved' : 'Resolved'),
              hospital_course_summary: postBody.hospital_course_summary || 'Course in hospital was smooth and uneventful.',
              condition_at_discharge: (postBody.condition_at_discharge || 'RECOVERED') as 'RECOVERED' | 'IMPROVED' | 'STABLE',
              vitals_at_discharge: postBody.vitals_at_discharge || {
                bp: '120/80',
                pulse: 74,
                temp: '98.4°F',
                spo2: 99,
                rr: 16,
              },
              discharge_medications: postBody.discharge_medications || [
                {
                  name: 'Formoterol/Budesonide Inhaler',
                  dosage: '6/200 mcg',
                  frequency: '2 puffs BD',
                  duration: '1 Month',
                  instructions: 'Rinse mouth after use',
                },
              ],
              dietary_advice: postBody.dietary_advice || 'Regular soft nutritious diet, adequate hydration.',
              activity_restrictions: postBody.activity_restrictions || 'Light daily activities, avoid heavy exertion.',
              urgent_warning_signs: postBody.urgent_warning_signs || ['Chest pain', 'Severe dyspnea', 'Fever > 101°F'],
              follow_up_date: postBody.follow_up_date || '2026-10-28',
              follow_up_physician: 'Dr. Mohammed Kaif',
              signing_doctor: 'Dr. Mohammed Kaif (MBBS, MD)',
              digital_signature_seal: 'SHA-256: 9b2d...kaif_sealed_' + Date.now(),
            };
            dischargeSummariesStore.unshift(newDsc);
            status = 201;
            message = 'Patient discharged and summary finalized successfully';
            data = { discharge_summary: newDsc };
          } else if (method === 'get' && dscId) {
            const found = dischargeSummariesStore.find((d: any) => d.id === dscId || d.admission_id === dscId);
            data = { discharge_summary: found || dischargeSummariesStore[0] };
          } else if (method === 'get') {
            const queryParams = config.params || {};
            let list = [...dischargeSummariesStore];
            if (queryParams.admission_id) {
              list = list.filter((d: any) => d.admission_id === queryParams.admission_id);
            }
            data = { discharge_summaries: list, total: list.length };
          }
        }

        // --- BATCH 15 & 16: PROFESSIONAL FEES, EARNINGS & SETTLEMENTS ---
        else if (url.includes('/physician/finance/ledger')) {
          const queryParams = config.params || {};
          let list = [...ledgerStore];
          if (queryParams.settlement_status) {
            list = list.filter((l: any) => l.settlement_status === queryParams.settlement_status);
          }
          if (queryParams.encounter_type) {
            list = list.filter((l: any) => l.encounter_type === queryParams.encounter_type);
          }
          const totalGross = list.reduce((acc, curr) => acc + curr.gross_fee, 0);
          const totalNet = list.reduce((acc, curr) => acc + curr.net_fee, 0);
          data = {
            entries: list,
            summary: {
              total_gross: totalGross,
              total_net: totalNet,
              count: list.length,
            },
          };
        } else if (url.includes('/physician/finance/earnings-summary')) {
          data = {
            period: 'This Month',
            total_earnings: 85500,
            growth_percentage: 12,
            categories: {
              consultations: { amount: 12500, count: 12 },
              rounds: { amount: 18000, count: 9 },
              procedures: { amount: 20000, count: 6 },
              surgeries: { amount: 35000, count: 3 },
            },
            pending_settlement: 12500,
            settled_amount: 73000,
          };
        } else if (url.includes('/physician/finance/settlements')) {
          const stlMatch = url.match(/\/physician\/finance\/settlements\/([A-Za-z0-9_-]+)/);
          const stlId = stlMatch ? stlMatch[1] : null;

          if (method === 'get' && stlId) {
            const found = settlementsStore.find((s: any) => s.id === stlId);
            data = { settlement: found || settlementsStore[0] };
          } else if (method === 'get') {
            const queryParams = config.params || {};
            let list = [...settlementsStore];
            if (queryParams.status && queryParams.status !== 'ALL') {
              list = list.filter((s: any) => s.status === queryParams.status);
            }
            data = { settlements: list, total: list.length };
          }
        } else if (url.includes('/physician/finance/bank-details')) {
          if (method === 'post') {
            let postBody: any = {};
            try {
              postBody = config.data ? (typeof config.data === 'string' ? JSON.parse(config.data) : config.data) : {};
            } catch (e) {}

            bankDetailsStore = {
              ...bankDetailsStore,
              ...postBody,
              is_verified: true,
            };
            status = 200;
            message = 'Bank details updated and verified successfully';
            data = { bank_details: bankDetailsStore };
          } else if (method === 'get') {
            data = { bank_details: bankDetailsStore };
          }
        }
        // AI DOCUMENT EXTRACTION (BATCH 11)
        else if (url.includes('/physician/ai/extract-document')) {
          status = 200;
          message = 'AI document analysis and clinical extraction completed';
          data = { extraction: aiExtractionStore };
        } else if (url.includes('/physician/ai/verify-extract')) {
          status = 200;
          message = 'AI extracted record verified and committed to patient EHR';
          data = {
            success: true,
            extraction_id: aiExtractionStore.extractionId,
            note_id: 'NOTE-AUTO-' + Math.floor(Math.random() * 10000),
          };
        }
        // MARKETPLACE SERVICES & PARTICIPATION (BATCH 17)
        else if (url.includes('/marketplace/services')) {
          status = 200;
          data = { services: marketplaceServicesStore };
        } else if (url.includes('/marketplace/apply')) {
          let postBody: any = {};
          try {
            postBody = config.data ? (typeof config.data === 'string' ? JSON.parse(config.data) : config.data) : {};
          } catch (e) {}

          const serviceId = postBody.service_id;
          const matchedService = marketplaceServicesStore.find((s: any) => s.id === serviceId);
          if (matchedService) {
            matchedService.is_enrolled = true;
            matchedService.enrollment_status = 'ACTIVE';
          }
          status = 200;
          message = 'Marketplace service application approved and active';
          data = { success: true, service_id: serviceId };
        } else if (url.includes('/marketplace/my-services')) {
          if (method === 'get') {
            status = 200;
            data = { participations: myParticipationsStore };
          } else if (method === 'put') {
            let putBody: any = {};
            try {
              putBody = config.data ? (typeof config.data === 'string' ? JSON.parse(config.data) : config.data) : {};
            } catch (e) {}
            const pId = url.split('/').pop() || 'PART-01';
            const index = myParticipationsStore.findIndex((p: any) => p.id === pId);
            if (index !== -1) {
              myParticipationsStore[index] = { ...myParticipationsStore[index], ...putBody };
              data = { participation: myParticipationsStore[index] };
            } else {
              data = { participation: myParticipationsStore[0] };
            }
            status = 200;
            message = 'Service participation settings updated';
          }
        }
        // MARKETPLACE ASSIGNMENT OPERATIONS (BATCH 18)
        else if (url.includes('/marketplace/assignments')) {
          if (url.includes('/accept')) {
            const asgId = url.split('/')[url.split('/').indexOf('assignments') + 1];
            const asg = assignmentsStore.find((a: any) => a.id === asgId);
            if (asg) {
              asg.status = 'ACCEPTED';
            }
            status = 200;
            message = 'Assignment accepted successfully';
            data = { success: true, assignment: asg || assignmentsStore[0] };
          } else if (url.includes('/decline')) {
            const asgId = url.split('/')[url.split('/').indexOf('assignments') + 1];
            const asg = assignmentsStore.find((a: any) => a.id === asgId);
            if (asg) {
              asg.status = 'DECLINED';
            }
            status = 200;
            message = 'Assignment declined';
            data = { success: true, assignment: asg || assignmentsStore[0] };
          } else if (url.includes('/complete')) {
            const asgId = url.split('/')[url.split('/').indexOf('assignments') + 1];
            const asg = assignmentsStore.find((a: any) => a.id === asgId);
            if (asg) {
              asg.status = 'COMPLETED';
            }
            status = 200;
            message = 'Assignment marked as completed and credited to ledger';
            data = { success: true, assignment: asg || assignmentsStore[0] };
          } else {
            status = 200;
            data = { assignments: assignmentsStore };
          }
        }


        return {
          data: JSON.parse(
            JSON.stringify({
              status: 'success',
              message,
              data,
              meta: {
                request_id: 'mock_req_' + Math.floor(Math.random() * 100000),
                timestamp: new Date().toISOString(),
              },
            })
          ),
          status,
          statusText: 'OK',
          headers: {},
          config,
        };
      };
    }

    return config;
  });
};

export default setupMockInterceptor;
