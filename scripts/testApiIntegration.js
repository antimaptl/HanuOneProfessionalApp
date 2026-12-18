/**
 * HanuONE Doctor CRM - API Integration Verification & Test Suite
 * Tests live endpoints at https://api.hanuone.com/api/v1
 * Tests schema envelopes, status codes, and error codes according to Phase 7 specifications.
 */

const axios = require('axios');

const BASE_URL = 'https://api.hanuone.com/api/v1';

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

const results = [];

function recordResult(testName, passed, details) {
  results.push({ testName, passed, details });
  const symbol = passed ? '✅' : '❌';
  console.log(`${symbol} [${passed ? 'PASS' : 'FAIL'}] ${testName}: ${details}`);
}

async function runTests() {
  console.log(`\n===============================================================`);
  console.log(`🚀 STARTING HANUONE DOCTOR CRM API INTEGRATION TEST SUITE`);
  console.log(`Target URL: ${BASE_URL}`);
  console.log(`===============================================================\n`);

  // TEST 1: Geography Countries (Public)
  try {
    const res = await client.get('/geography/countries');
    const valid = res.status === 200 && res.data.status === 'success' && Array.isArray(res.data.data.countries);
    const country = res.data.data.countries[0];
    recordResult(
      'GET /api/v1/geography/countries',
      valid,
      `Status ${res.status}, found ${res.data.data.countries.length} countries (First: ${country ? country.name : 'N/A'})`
    );
  } catch (err) {
    recordResult('GET /api/v1/geography/countries', false, err.message);
  }

  // TEST 2: Geography States (Public)
  try {
    const res = await client.get('/geography/states', { params: { country_code: 'IN' } });
    const valid = res.status === 200 && res.data.status === 'success' && Array.isArray(res.data.data.states);
    recordResult(
      'GET /api/v1/geography/states',
      valid,
      `Status ${res.status}, found ${res.data.data.states.length} states in India`
    );
  } catch (err) {
    recordResult('GET /api/v1/geography/states', false, err.message);
  }

  // TEST 3: Geography Cities (Public)
  try {
    const res = await client.get('/geography/cities', { params: { country_code: 'IN' } });
    const valid = res.status === 200 && res.data.status === 'success' && Array.isArray(res.data.data.cities);
    recordResult(
      'GET /api/v1/geography/cities',
      valid,
      `Status ${res.status}, found ${res.data.data.cities.length} cities`
    );
  } catch (err) {
    recordResult('GET /api/v1/geography/cities', false, err.message);
  }

  // TEST 4: Check Serviceability (Public)
  try {
    const res = await client.post('/geography/check-serviceability', { city_code: 'BLR' });
    const valid = res.status === 200 && res.data.status === 'success' && res.data.data.city !== undefined;
    recordResult(
      'POST /api/v1/geography/check-serviceability',
      valid,
      `Status ${res.status}, resolved city: ${res.data.data.city ? res.data.data.city.name : 'N/A'}`
    );
  } catch (err) {
    recordResult('POST /api/v1/geography/check-serviceability', false, err.message);
  }

  // TEST 5: Auth Login - Portal & Role Validation (Public)
  try {
    await client.post('/auth/login', {
      login: 'dr.test@hanuone.com',
      password: 'SamplePassword123!',
      portal: 'professional',
      requested_role: 'doctor',
    });
    recordResult('POST /api/v1/auth/login (Validation)', false, 'Expected 401 but received 200');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        err.response.data.error_code === 'INVALID_CREDENTIALS';
      recordResult(
        'POST /api/v1/auth/login (Doctor Credentials Gate)',
        isExpected,
        `Status ${err.response.status}, Code: ${err.response.data.error_code}, Message: "${err.response.data.message}"`
      );
    } else {
      recordResult('POST /api/v1/auth/login (Validation)', false, err.message);
    }
  }

  // TEST 6: Auth Register - Missing Payload Validation (Public)
  try {
    await client.post('/auth/register', {});
    recordResult('POST /api/v1/auth/register (Validation)', false, 'Expected 400 Bad Request');
  } catch (err) {
    if (err.response) {
      const isExpected =
        (err.response.status === 400 && err.response.data.error_code === 'INVALID_REQUEST') ||
        (err.response.status === 429 && err.response.data.error_code === 'RATE_LIMIT_EXCEEDED');
      recordResult(
        'POST /api/v1/auth/register (Schema Validation Gate)',
        isExpected,
        `Status ${err.response.status}, Code: ${err.response.data.error_code}, Message: "${err.response.data.message}"`
      );
    } else {
      recordResult('POST /api/v1/auth/register (Validation)', false, err.message);
    }
  }

  // TEST 7: Auth Forgot Password (Public)
  try {
    const res = await client.post('/auth/forgot-password', { email: 'dr.verify@example.com' });
    const valid = res.status === 200 && res.data.status === 'success';
    recordResult(
      'POST /api/v1/auth/forgot-password',
      valid,
      `Status ${res.status}, Message: "${res.data.message}"`
    );
  } catch (err) {
    if (err.response && err.response.status === 200) {
      recordResult('POST /api/v1/auth/forgot-password', true, `Status ${err.response.status}`);
    } else {
      recordResult(
        'POST /api/v1/auth/forgot-password',
        err.response ? err.response.status < 500 : false,
        err.response ? `Handled with code: ${err.response.data.error_code}` : err.message
      );
    }
  }

  // TEST 8: Protected Route Token Enforcement - CRM Plans (Unauthorized Gate)
  try {
    await client.get('/crm/plans');
    recordResult('GET /api/v1/crm/plans (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        err.response.data.error_code === 'UNAUTHORIZED';
      recordResult(
        'GET /api/v1/crm/plans (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code}`
      );
    } else {
      recordResult('GET /api/v1/crm/plans (Auth Guard)', false, err.message);
    }
  }

  // TEST 9: Protected Route Token Enforcement - Physician Profile (Unauthorized Gate)
  try {
    await client.get('/physician/profile');
    recordResult('GET /api/v1/physician/profile (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        err.response.data.error_code === 'UNAUTHORIZED';
      recordResult(
        'GET /api/v1/physician/profile (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code}`
      );
    } else {
      recordResult('GET /api/v1/physician/profile (Auth Guard)', false, err.message);
    }
  }

  // TEST 10: Protected Route Token Enforcement - Practice Locations (Unauthorized Gate)
  try {
    await client.get('/physician/locations');
    recordResult('GET /api/v1/physician/locations (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        err.response.data.error_code === 'UNAUTHORIZED';
      recordResult(
        'GET /api/v1/physician/locations (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code}`
      );
    } else {
      recordResult('GET /api/v1/physician/locations (Auth Guard)', false, err.message);
    }
  }

  // TEST 11: Protected Route Token Enforcement - Physician Patients List (Unauthorized Gate)
  try {
    await client.get('/physician/patients');
    recordResult('GET /api/v1/physician/patients (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        err.response.data.error_code === 'UNAUTHORIZED';
      recordResult(
        'GET /api/v1/physician/patients (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code}`
      );
    } else {
      recordResult('GET /api/v1/physician/patients (Auth Guard)', false, err.message);
    }
  }

  // TEST 12: Batch 06 - Access Requests List (Bearer Token Guard)
  try {
    await client.get('/physician/access-requests');
    recordResult('GET /api/v1/physician/access-requests (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        err.response.data.error_code === 'UNAUTHORIZED';
      recordResult(
        'GET /api/v1/physician/access-requests (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code}`
      );
    } else {
      recordResult('GET /api/v1/physician/access-requests (Auth Guard)', false, err.message);
    }
  }

  // TEST 13: Batch 06 - Create Access Request (Bearer Token Guard)
  try {
    await client.post('/physician/access-requests', {
      patient_id: 'PAT-001245',
      source_doctor_name: 'Dr. Rohit Verma',
      record_categories: ['Prescriptions'],
      date_from: '2025-01-01',
      date_to: '2026-10-18',
      purpose: 'Clinical Treatment',
      expiry_days: 7,
      permitted_use_accepted: true,
    });
    recordResult('POST /api/v1/physician/access-requests (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        err.response.data.error_code === 'UNAUTHORIZED';
      recordResult(
        'POST /api/v1/physician/access-requests (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code}`
      );
    } else {
      recordResult('POST /api/v1/physician/access-requests (Auth Guard)', false, err.message);
    }
  }

  // TEST 14: Batch 06 - Access Request Details (Bearer Token Guard)
  try {
    await client.get('/physician/access-requests/REQ-2026-001');
    recordResult('GET /api/v1/physician/access-requests/:id (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        err.response.data.error_code === 'UNAUTHORIZED';
      recordResult(
        'GET /api/v1/physician/access-requests/:id (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code}`
      );
    } else {
      recordResult('GET /api/v1/physician/access-requests/:id (Auth Guard)', false, err.message);
    }
  }

  // TEST 15: Batch 06 - Cancel Access Request (Bearer Token Guard)
  try {
    await client.delete('/physician/access-requests/REQ-2026-001');
    recordResult('DELETE /api/v1/physician/access-requests/:id (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        err.response.data.error_code === 'UNAUTHORIZED';
      recordResult(
        'DELETE /api/v1/physician/access-requests/:id (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code}`
      );
    } else {
      recordResult('DELETE /api/v1/physician/access-requests/:id (Auth Guard)', false, err.message);
    }
  }

  // TEST 16: Batch 07 - Patient Consent Requests Inbox (Auth Guard)
  try {
    await client.get('/patient/consent-requests');
    recordResult('GET /api/v1/patient/consent-requests (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'GET /api/v1/patient/consent-requests (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('GET /api/v1/patient/consent-requests (Auth Guard)', false, err.message);
    }
  }

  // TEST 17: Batch 07 - Patient Decision on Access Request (Auth Guard)
  try {
    await client.post('/patient/consent-requests/REQ-2026-001/decision', {
      decision: 'APPROVED',
      approved_categories: ['Consultations', 'Prescriptions'],
      access_duration_days: 7,
    });
    recordResult('POST /api/v1/patient/consent-requests/:id/decision (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'POST /api/v1/patient/consent-requests/:id/decision (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('POST /api/v1/patient/consent-requests/:id/decision (Auth Guard)', false, err.message);
    }
  }

  // TEST 18: Batch 07 - Patient Active Consents List (Auth Guard)
  try {
    await client.get('/patient/consents/active');
    recordResult('GET /api/v1/patient/consents/active (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'GET /api/v1/patient/consents/active (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('GET /api/v1/patient/consents/active (Auth Guard)', false, err.message);
    }
  }

  // TEST 19: Batch 07 - Patient Revoke Consent (Auth Guard)
  try {
    await client.post('/patient/consents/CNS-2026-880/revoke', {
      reason: 'Course completed',
    });
    recordResult('POST /api/v1/patient/consents/:id/revoke (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'POST /api/v1/patient/consents/:id/revoke (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('POST /api/v1/patient/consents/:id/revoke (Auth Guard)', false, err.message);
    }
  }

  // TEST 20: Batch 08 - Initialize Care Episode (Auth Guard)
  try {
    await client.post('/physician/episodes', {
      patient_id: 'PAT-001245',
      episode_type: 'OPD_VISIT',
    });
    recordResult('POST /api/v1/physician/episodes (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'POST /api/v1/physician/episodes (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('POST /api/v1/physician/episodes (Auth Guard)', false, err.message);
    }
  }

  // TEST 21: Batch 08 - Get Episode Details (Auth Guard)
  try {
    await client.get('/physician/episodes/EP-2026-8801');
    recordResult('GET /api/v1/physician/episodes/:id (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'GET /api/v1/physician/episodes/:id (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('GET /api/v1/physician/episodes/:id (Auth Guard)', false, err.message);
    }
  }

  // TEST 22: Batch 08 - Record Vitals & Examination (Auth Guard)
  try {
    await client.post('/physician/episodes/EP-2026-8801/vitals', {
      complaints: [{ symptom: 'Palpitations', duration: '3 days' }],
      vitals: { systolic_bp: 120, diastolic_bp: 80, heart_rate: 72 },
    });
    recordResult('POST /api/v1/physician/episodes/:id/vitals (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'POST /api/v1/physician/episodes/:id/vitals (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('POST /api/v1/physician/episodes/:id/vitals (Auth Guard)', false, err.message);
    }
  }

  // TEST 23: Batch 08 - Record ICD-10 Diagnoses & Plan (Auth Guard)
  try {
    await client.post('/physician/episodes/EP-2026-8801/diagnoses', {
      primary_diagnosis: { icd10_code: 'I10', name: 'Essential hypertension', type: 'PROVISIONAL' },
      treatment_plan: 'Lifestyle modification, low sodium intake',
    });
    recordResult('POST /api/v1/physician/episodes/:id/diagnoses (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'POST /api/v1/physician/episodes/:id/diagnoses (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('POST /api/v1/physician/episodes/:id/diagnoses (Auth Guard)', false, err.message);
    }
  }

  // TEST 24: Batch 09 - Search Medications (Auth Guard)
  try {
    await client.get('/physician/medications/search', { params: { query: 'paracetamol' } });
    recordResult('GET /api/v1/physician/medications/search (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'GET /api/v1/physician/medications/search (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('GET /api/v1/physician/medications/search (Auth Guard)', false, err.message);
    }
  }

  // TEST 25: Batch 09 - Save Prescription (Auth Guard)
  try {
    await client.post('/physician/episodes/EP-2026-8801/prescriptions', {
      medications: [
        {
          id: 'MED-101',
          name: 'Paracetamol 650mg',
          dosage: '650mg',
          frequency: '1-0-1',
          duration: '5 days',
          instructions: 'After food',
        },
      ],
      general_advice: 'Drink plenty of warm fluids',
      follow_up_date: '2026-10-25',
    });
    recordResult('POST /api/v1/physician/episodes/:id/prescriptions (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'POST /api/v1/physician/episodes/:id/prescriptions (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('POST /api/v1/physician/episodes/:id/prescriptions (Auth Guard)', false, err.message);
    }
  }

  // TEST 26: Batch 09 - Finalize Episode (Auth Guard)
  try {
    await client.post('/physician/episodes/EP-2026-8801/finalize', {
      doctor_id: 'DOC-KAIF-001',
      digital_signature_hash: 'SIG-HASH-99218274',
    });
    recordResult('POST /api/v1/physician/episodes/:id/finalize (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'POST /api/v1/physician/episodes/:id/finalize (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('POST /api/v1/physician/episodes/:id/finalize (Auth Guard)', false, err.message);
    }
  }

  // TEST 27: Batch 09 - Teleconsult Queue (Auth Guard)
  try {
    await client.get('/physician/teleconsult/queue');
    recordResult('GET /api/v1/physician/teleconsult/queue (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'GET /api/v1/physician/teleconsult/queue (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('GET /api/v1/physician/teleconsult/queue (Auth Guard)', false, err.message);
    }
  }

  // TEST 28: Batch 10 - Clinical Notes List (Auth Guard)
  try {
    await client.get('/physician/clinical-notes', { params: { patient_id: 'PAT-001245' } });
    recordResult('GET /api/v1/physician/clinical-notes (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'GET /api/v1/physician/clinical-notes (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('GET /api/v1/physician/clinical-notes (Auth Guard)', false, err.message);
    }
  }

  // TEST 29: Batch 10 - Create Clinical Note (Auth Guard)
  try {
    await client.post('/physician/clinical-notes', {
      patient_id: 'PAT-001245',
      note_type: 'SOAP',
      subjective: 'Patient reports mild headache',
      objective: 'BP 120/80 mmHg',
      assessment: 'Tension headache',
      plan: 'Rest and hydration',
    });
    recordResult('POST /api/v1/physician/clinical-notes (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'POST /api/v1/physician/clinical-notes (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('POST /api/v1/physician/clinical-notes (Auth Guard)', false, err.message);
    }
  }

  // TEST 30: Batch 10 - Clinical Documents List (Auth Guard)
  try {
    await client.get('/physician/documents', { params: { patient_id: 'PAT-001245' } });
    recordResult('GET /api/v1/physician/documents (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'GET /api/v1/physician/documents (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('GET /api/v1/physician/documents (Auth Guard)', false, err.message);
    }
  }

  // TEST 31: Batch 10 - Upload Clinical Document (Auth Guard)
  try {
    await client.post('/physician/documents/upload', {
      patient_id: 'PAT-001245',
      title: 'Lipid Profile Report',
      document_type: 'LAB_REPORT',
      file_url: 'https://cdn.hanuone.com/reports/lipid_01.pdf',
    });
    recordResult('POST /api/v1/physician/documents/upload (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'POST /api/v1/physician/documents/upload (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('POST /api/v1/physician/documents/upload (Auth Guard)', false, err.message);
    }
  }

  // TEST 32: Batch 12 - Inpatient Admissions List (Auth Guard)
  try {
    await client.get('/physician/admissions', { params: { status: 'ACTIVE' } });
    recordResult('GET /api/v1/physician/admissions (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'GET /api/v1/physician/admissions (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('GET /api/v1/physician/admissions (Auth Guard)', false, err.message);
    }
  }

  // TEST 33: Batch 12 - Inpatient Admission Details (Auth Guard)
  try {
    await client.get('/physician/admissions/ADM-2026-001');
    recordResult('GET /api/v1/physician/admissions/:id (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'GET /api/v1/physician/admissions/:id (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('GET /api/v1/physician/admissions/:id (Auth Guard)', false, err.message);
    }
  }

  // TEST 34: Batch 12 - Create Inpatient Admission (Auth Guard)
  try {
    await client.post('/physician/admissions', {
      patient_id: 'PAT-001245',
      ward: 'ICU',
      bed_number: 'ICU-02',
      admitting_diagnosis: 'Acute Coronary Syndrome',
      estimated_stay_days: 3,
    });
    recordResult('POST /api/v1/physician/admissions (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'POST /api/v1/physician/admissions (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('POST /api/v1/physician/admissions (Auth Guard)', false, err.message);
    }
  }

  // TEST 35: Batch 12 - Inpatient Rounds List (Auth Guard)
  try {
    await client.get('/physician/rounds', { params: { admission_id: 'ADM-2026-001' } });
    recordResult('GET /api/v1/physician/rounds (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'GET /api/v1/physician/rounds (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('GET /api/v1/physician/rounds (Auth Guard)', false, err.message);
    }
  }

  // TEST 36: Batch 12 - Create Inpatient Bedside Round (Auth Guard)
  try {
    await client.post('/physician/rounds', {
      admission_id: 'ADM-2026-001',
      patient_id: 'PAT-001245',
      observation: 'Patient clinically stable on room air. Lungs clear.',
      vitals: { bp: '120/80', pulse: 74, temp: '98.4°F', spo2: 99, rr: 16 },
      discharge_readiness: 'READY',
    });
    recordResult('POST /api/v1/physician/rounds (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'POST /api/v1/physician/rounds (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('POST /api/v1/physician/rounds (Auth Guard)', false, err.message);
    }
  }

  // TEST 37: Batch 13 - Care Team List (Auth Guard)
  try {
    await client.get('/physician/care-team', { params: { admission_id: 'ADM-2026-001' } });
    recordResult('GET /api/v1/physician/care-team (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'GET /api/v1/physician/care-team (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('GET /api/v1/physician/care-team (Auth Guard)', false, err.message);
    }
  }

  // TEST 38: Batch 13 - Assign Care Team Member (Auth Guard)
  try {
    await client.post('/physician/care-team', {
      admission_id: 'ADM-2026-001',
      patient_id: 'PAT-001245',
      staff_id: 'STF-001',
      name: 'Dr. Neha Patel',
      role: 'DUTY_DOCTOR',
    });
    recordResult('POST /api/v1/physician/care-team (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'POST /api/v1/physician/care-team (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('POST /api/v1/physician/care-team (Auth Guard)', false, err.message);
    }
  }

  // TEST 39: Batch 13 - Care Team Instructions List (Auth Guard)
  try {
    await client.get('/physician/care-team/instructions', { params: { admission_id: 'ADM-2026-001' } });
    recordResult('GET /api/v1/physician/care-team/instructions (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'GET /api/v1/physician/care-team/instructions (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('GET /api/v1/physician/care-team/instructions (Auth Guard)', false, err.message);
    }
  }

  // TEST 40: Batch 13 - Create Care Team Instruction (Auth Guard)
  try {
    await client.post('/physician/care-team/instructions', {
      admission_id: 'ADM-2026-001',
      patient_id: 'PAT-001245',
      title: 'SpO2 Monitoring',
      category: 'VITALS_MONITORING',
      priority: 'HIGH',
      instruction_text: 'Monitor oxygen saturation Q4H.',
    });
    recordResult('POST /api/v1/physician/care-team/instructions (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'POST /api/v1/physician/care-team/instructions (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('POST /api/v1/physician/care-team/instructions (Auth Guard)', false, err.message);
    }
  }

  // TEST 41: Batch 14 - Procedures List (Auth Guard)
  try {
    await client.get('/physician/procedures', { params: { patient_id: 'PAT-001245' } });
    recordResult('GET /api/v1/physician/procedures (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'GET /api/v1/physician/procedures (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('GET /api/v1/physician/procedures (Auth Guard)', false, err.message);
    }
  }

  // TEST 42: Batch 14 - Create Procedure (Auth Guard)
  try {
    await client.post('/physician/procedures', {
      patient_id: 'PAT-001245',
      procedure_name: 'Thoracentesis',
      category: 'THERAPEUTIC',
      date: '2026-10-22',
      time: '10:00 AM',
      anesthesia_type: 'LOCAL',
      indication: 'Pleural effusion',
      findings: 'Aspirated fluid successfully',
      post_procedure_care: 'Observe vitals',
    });
    recordResult('POST /api/v1/physician/procedures (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'POST /api/v1/physician/procedures (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('POST /api/v1/physician/procedures (Auth Guard)', false, err.message);
    }
  }

  // TEST 43: Batch 14 - Surgeries List (Auth Guard)
  try {
    await client.get('/physician/surgeries', { params: { patient_id: 'PAT-001246' } });
    recordResult('GET /api/v1/physician/surgeries (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'GET /api/v1/physician/surgeries (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('GET /api/v1/physician/surgeries (Auth Guard)', false, err.message);
    }
  }

  // TEST 44: Batch 14 - Create Surgery Operative Note (Auth Guard)
  try {
    await client.post('/physician/surgeries', {
      patient_id: 'PAT-001246',
      surgery_name: 'Coronary Angiography',
      ot_room: 'Cath Lab 01',
      anesthesia_type: 'LOCAL',
      pre_op_diagnosis: 'Angina',
      post_op_diagnosis: 'Single vessel CAD',
      operative_findings: 'Stent deployed',
      post_op_destination: 'HDU',
    });
    recordResult('POST /api/v1/physician/surgeries (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'POST /api/v1/physician/surgeries (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('POST /api/v1/physician/surgeries (Auth Guard)', false, err.message);
    }
  }

  // TEST 45: Batch 14 - Discharge Summaries List (Auth Guard)
  try {
    await client.get('/physician/discharge', { params: { admission_id: 'ADM-2026-001' } });
    recordResult('GET /api/v1/physician/discharge (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'GET /api/v1/physician/discharge (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('GET /api/v1/physician/discharge (Auth Guard)', false, err.message);
    }
  }

  // TEST 46: Batch 14 - Finalize Discharge (Auth Guard)
  try {
    await client.post('/physician/discharge', {
      admission_id: 'ADM-2026-001',
      condition_at_discharge: 'RECOVERED',
      final_diagnosis: 'Acute Asthma Exacerbation - Resolved',
      hospital_course_summary: 'Patient responded well to bronchodilators.',
      discharge_medications: [],
    });
    recordResult('POST /api/v1/physician/discharge (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'POST /api/v1/physician/discharge (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('POST /api/v1/physician/discharge (Auth Guard)', false, err.message);
    }
  }

  // TEST 47: Batch 15 - Professional Fee Ledger (Auth Guard)
  try {
    await client.get('/physician/finance/ledger');
    recordResult('GET /api/v1/physician/finance/ledger (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'GET /api/v1/physician/finance/ledger (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('GET /api/v1/physician/finance/ledger (Auth Guard)', false, err.message);
    }
  }

  // TEST 48: Batch 15 - Earnings Summary (Auth Guard)
  try {
    await client.get('/physician/finance/earnings-summary', { params: { period: 'MONTHLY' } });
    recordResult('GET /api/v1/physician/finance/earnings-summary (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'GET /api/v1/physician/finance/earnings-summary (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('GET /api/v1/physician/finance/earnings-summary (Auth Guard)', false, err.message);
    }
  }

  // TEST 49: Batch 15 - Settlements List (Auth Guard)
  try {
    await client.get('/physician/finance/settlements');
    recordResult('GET /api/v1/physician/finance/settlements (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'GET /api/v1/physician/finance/settlements (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('GET /api/v1/physician/finance/settlements (Auth Guard)', false, err.message);
    }
  }

  // TEST 50: Batch 15 - Settlement By ID (Auth Guard)
  try {
    await client.get('/physician/finance/settlements/SET-2026-101');
    recordResult('GET /api/v1/physician/finance/settlements/SET-2026-101 (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'GET /api/v1/physician/finance/settlements/SET-2026-101 (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('GET /api/v1/physician/finance/settlements/SET-2026-101 (Auth Guard)', false, err.message);
    }
  }

  // TEST 51: Batch 16 - Bank & Payout Configuration (Auth Guard)
  try {
    await client.get('/physician/finance/bank-details');
    recordResult('GET /api/v1/physician/finance/bank-details (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'GET /api/v1/physician/finance/bank-details (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('GET /api/v1/physician/finance/bank-details (Auth Guard)', false, err.message);
    }
  }

  // TEST 52: Batch 11 - AI Document Extraction (Auth Guard)
  try {
    await client.post('/physician/ai/extract-document', { document_id: 'DOC-LAB-102' });
    recordResult('POST /api/v1/physician/ai/extract-document (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'POST /api/v1/physician/ai/extract-document (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('POST /api/v1/physician/ai/extract-document (Auth Guard)', false, err.message);
    }
  }

  // TEST 53: Batch 11 - AI Verification and EHR Commit (Auth Guard)
  try {
    await client.post('/physician/ai/verify-extract', {
      extraction_id: 'EXT-AI-2026-9081',
      document_id: 'DOC-LAB-102',
      patient_id: 'PAT-001245',
    });
    recordResult('POST /api/v1/physician/ai/verify-extract (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'POST /api/v1/physician/ai/verify-extract (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('POST /api/v1/physician/ai/verify-extract (Auth Guard)', false, err.message);
    }
  }

  // TEST 54: Batch 17 - Marketplace Services Catalog (Auth Guard)
  try {
    await client.get('/marketplace/services');
    recordResult('GET /api/v1/marketplace/services (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'GET /api/v1/marketplace/services (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('GET /api/v1/marketplace/services (Auth Guard)', false, err.message);
    }
  }

  // TEST 55: Batch 17 - Physician Participations (Auth Guard)
  try {
    await client.get('/marketplace/my-services');
    recordResult('GET /api/v1/marketplace/my-services (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'GET /api/v1/marketplace/my-services (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('GET /api/v1/marketplace/my-services (Auth Guard)', false, err.message);
    }
  }

  // TEST 56: Batch 18 - Marketplace Assignments (Auth Guard)
  try {
    await client.get('/marketplace/assignments');
    recordResult('GET /api/v1/marketplace/assignments (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'GET /api/v1/marketplace/assignments (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('GET /api/v1/marketplace/assignments (Auth Guard)', false, err.message);
    }
  }

  // TEST 57: Batch 18 - Accept Assignment (Auth Guard)
  try {
    await client.post('/marketplace/assignments/ASG-2026-901/accept');
    recordResult('POST /api/v1/marketplace/assignments/ASG-2026-901/accept (Auth Guard)', false, 'Expected 401 UNAUTHORIZED');
  } catch (err) {
    if (err.response) {
      const isExpected =
        err.response.status === 401 &&
        (err.response.data.error_code === 'UNAUTHORIZED' || err.response.data.error_code === 'INVALID_TOKEN');
      recordResult(
        'POST /api/v1/marketplace/assignments/ASG-2026-901/accept (Bearer Token Guard)',
        isExpected,
        `Status ${err.response.status}, Guarded with ${err.response.data.error_code || 'UNAUTHORIZED'}`
      );
    } else {
      recordResult('POST /api/v1/marketplace/assignments/ASG-2026-901/accept (Auth Guard)', false, err.message);
    }
  }

  // SUMMARY SCORECARD
  const total = results.length;
  const passed = results.filter((r) => r.passed).length;
  const failed = total - passed;

  console.log(`\n===============================================================`);
  console.log(`📊 API INTEGRATION TEST SUMMARY SCORECARD`);
  console.log(`Total Endpoints Tested: ${total}`);
  console.log(`Passed: ${passed}`);
  console.log(`Failed: ${failed}`);
  console.log(`Pass Rate: ${((passed / total) * 100).toFixed(1)}%`);
  console.log(`===============================================================\n`);

  if (failed > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

runTests();
