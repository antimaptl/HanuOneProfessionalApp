// High-fidelity fixture data matching blueprint & visual storyboards

export const MOCK_DOCTOR = {
  id: 'DOC-10294',
  fullName: 'Dr. Mohammed Kaif',
  email: 'kaif.doctor@hanuone.com',
  mobile: '+91 98765 43210',
  gender: 'Male',
  dateOfBirth: '12 Jan 1990',
  specialization: 'General Physician',
  qualification: 'MBBS, MD',
  registrationNumber: 'MPMC/2015/123456',
  registrationState: 'Madhya Pradesh',
  yearsOfExperience: 8,
  about: 'General physician with focus on preventive care, lifestyle management and chronic disease treatment.',
  avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300',
  isVerified: true,
  verificationStatus: 'VERIFIED' as const,
  activePracticeLocation: 'Sharma Heart Care Clinic',
  languages: ['English', 'Hindi'],
};

export const MOCK_CRM_PLANS = [
  {
    id: 'plan_essential',
    name: 'Essential',
    tagline: 'Perfect for independent practitioners',
    monthlyPrice: 999,
    yearlyPrice: 799,
    features: [
      'Patient Management',
      'OPD Consultation',
      'Basic Clinical Notes',
      'Document Upload (1 GB)',
      '1 Practice Location',
    ],
    popular: false,
    badge: null,
  },
  {
    id: 'plan_professional',
    name: 'Professional',
    tagline: 'For growing practices',
    monthlyPrice: 1999,
    yearlyPrice: 1599,
    features: [
      'Everything in Essential',
      'Admissions & Rounds',
      'Care Team Management',
      'AI Document Assistance',
      'Multiple Practice Locations',
      'Priority Support',
    ],
    popular: true,
    badge: 'Most Popular',
  },
  {
    id: 'plan_enterprise',
    name: 'Enterprise',
    tagline: 'For multi-location practices',
    monthlyPrice: 3999,
    yearlyPrice: 3199,
    features: [
      'Everything in Professional',
      'Advanced Analytics',
      'Custom Workflows',
      'Dedicated Support Manager',
      'Extended Cloud Storage',
    ],
    popular: false,
    badge: null,
  },
];

export const MOCK_LOCATIONS = [
  {
    id: 'loc_001',
    name: 'Sharma Heart Care Clinic',
    type: 'Clinic' as const,
    addressLine1: '123, MG Road, Near City Mall',
    addressLine2: 'Fourth Floor, Sharma Complex',
    city: 'Indore',
    state: 'Madhya Pradesh',
    pincode: '452001',
    contactPhone: '+91 98765 43210',
    latitude: 22.7196,
    longitude: 75.8577,
    isPrimary: true,
    consultationTypes: ['OPD', 'Online', 'Both'],
    active: true,
  },
  {
    id: 'loc_002',
    name: 'City Care Hospital',
    type: 'Hospital' as const,
    addressLine1: '45 Hospital Road, South Tukoganj',
    addressLine2: 'Block B, OPD Wing',
    city: 'Indore',
    state: 'Madhya Pradesh',
    pincode: '452001',
    contactPhone: '+91 98765 43211',
    latitude: 22.7215,
    longitude: 75.8642,
    isPrimary: false,
    consultationTypes: ['OPD', 'Both'],
    active: true,
  },
];

export const MOCK_SCHEDULE = {
  locationId: 'loc_001',
  locationName: 'Sharma Heart Care Clinic',
  consultationType: 'OPD',
  slotDurationMinutes: 30,
  days: [
    {
      day: 'Monday',
      enabled: true,
      slots: [
        { startTime: '09:00 AM', endTime: '01:00 PM' },
        { startTime: '05:00 PM', endTime: '08:00 PM' },
      ],
    },
    {
      day: 'Tuesday',
      enabled: true,
      slots: [
        { startTime: '09:00 AM', endTime: '01:00 PM' },
        { startTime: '05:00 PM', endTime: '08:00 PM' },
      ],
    },
    {
      day: 'Wednesday',
      enabled: true,
      slots: [
        { startTime: '09:00 AM', endTime: '01:00 PM' },
        { startTime: '05:00 PM', endTime: '08:00 PM' },
      ],
    },
    {
      day: 'Thursday',
      enabled: true,
      slots: [
        { startTime: '09:00 AM', endTime: '01:00 PM' },
        { startTime: '05:00 PM', endTime: '08:00 PM' },
      ],
    },
    {
      day: 'Friday',
      enabled: true,
      slots: [
        { startTime: '09:00 AM', endTime: '01:00 PM' },
        { startTime: '05:00 PM', endTime: '08:00 PM' },
      ],
    },
    {
      day: 'Saturday',
      enabled: true,
      slots: [{ startTime: '10:00 AM', endTime: '02:00 PM' }],
    },
    {
      day: 'Sunday',
      enabled: false,
      slots: [],
    },
  ],
};

export const MOCK_PATIENTS = [
  {
    id: 'PAT-001245',
    fullName: 'Priya Sharma',
    age: 32,
    gender: 'Female',
    mobile: '+91 98245 67231',
    email: 'priya.sharma@email.com',
    dob: '14 Mar 1994',
    bloodGroup: 'B+',
    allergies: 'Penicillin',
    primaryDoctor: 'Dr. Mohammed Kaif',
    firstVisit: '12 Aug 2025',
    lastVisit: '15 Oct 2026',
    status: 'Follow-up Due',
    hasConsent: true,
    activeProblems: 'Hypertension, Regular follow-up',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
  },
  {
    id: 'PAT-002341',
    fullName: 'Rohit Verma',
    age: 45,
    gender: 'Male',
    mobile: '+91 98240 11876',
    email: 'rohit.verma@email.com',
    dob: '02 Feb 1981',
    bloodGroup: 'O+',
    allergies: 'None known',
    primaryDoctor: 'Dr. Mohammed Kaif',
    firstVisit: '10 Jan 2026',
    lastVisit: '12 Oct 2026',
    status: 'OPD',
    hasConsent: true,
    activeProblems: 'Hypertension review',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
  },
  {
    id: 'PAT-004567',
    fullName: 'Anita Patel',
    age: 28,
    gender: 'Female',
    mobile: '+91 98246 99102',
    email: 'anita.patel@email.com',
    dob: '21 Jun 1998',
    bloodGroup: 'A+',
    allergies: 'Sulfa drugs',
    primaryDoctor: 'Dr. Mohammed Kaif',
    firstVisit: '04 Apr 2026',
    lastVisit: '10 Oct 2026',
    status: 'Admissions',
    hasConsent: true,
    activeProblems: 'Acute Gastritis',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
  },
  {
    id: 'PAT-006712',
    fullName: 'Vikram Singh',
    age: 52,
    gender: 'Male',
    mobile: '+91 98241 55438',
    email: 'vikram.singh@email.com',
    dob: '18 Nov 1974',
    bloodGroup: 'AB+',
    allergies: 'None',
    primaryDoctor: 'Dr. Mohammed Kaif',
    firstVisit: '22 May 2025',
    lastVisit: '08 Oct 2026',
    status: 'Procedure',
    hasConsent: true,
    activeProblems: 'Post-op wound dressing',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
  },
  {
    id: 'PAT-007891',
    fullName: 'Neha Jain',
    age: 37,
    gender: 'Female',
    mobile: '+91 98243 77621',
    email: 'neha.jain@email.com',
    dob: '05 Sep 1989',
    bloodGroup: 'O-',
    allergies: 'None',
    primaryDoctor: 'Dr. Mohammed Kaif',
    firstVisit: '19 Jan 2026',
    lastVisit: '05 Oct 2026',
    status: 'OPD',
    hasConsent: true,
    activeProblems: 'Diabetes follow-up',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
  },
  {
    id: 'PAT-008923',
    fullName: 'Amit Tiwari',
    age: 41,
    gender: 'Male',
    mobile: '+91 98244 66789',
    email: 'amit.tiwari@email.com',
    dob: '14 Jul 1985',
    bloodGroup: 'B+',
    allergies: 'None',
    primaryDoctor: 'Dr. Mohammed Kaif',
    firstVisit: '11 Jul 2026',
    lastVisit: '03 Oct 2026',
    status: 'Follow-up Due',
    hasConsent: true,
    activeProblems: 'Lab report discussion',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
  },
  {
    id: 'PAT-009941',
    fullName: 'Sunita Rao',
    age: 50,
    gender: 'Female',
    mobile: '+91 98242 33412',
    email: 'sunita.rao@email.com',
    dob: '12 Dec 1975',
    bloodGroup: 'O+',
    allergies: 'Aspirin',
    primaryDoctor: 'Dr. Mohammed Kaif',
    firstVisit: '10 Feb 2026',
    lastVisit: '28 Sep 2026',
    status: 'Discharged',
    hasConsent: true,
    activeProblems: 'Post-op recovery completed',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
  },
  {
    id: 'PAT-005128',
    fullName: 'Karan Mehta',
    age: 35,
    gender: 'Male',
    mobile: '+91 98247 11984',
    email: 'karan.mehta@email.com',
    dob: '08 Mar 1991',
    bloodGroup: 'A+',
    allergies: 'None known',
    primaryDoctor: 'Dr. Mohammed Kaif',
    firstVisit: '01 May 2026',
    lastVisit: '25 Sep 2026',
    status: 'OPD',
    hasConsent: true,
    activeProblems: 'Seasonal allergies',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
  },
];

export const MOCK_DASHBOARD_SUMMARY = {
  doctor: MOCK_DOCTOR,
  date: 'Today, 17 Oct 2026',
  counters: {
    opdVisits: 12,
    onlineConsults: 3,
    followUps: 2,
    admissions: 1,
    todayEarnings: 18500,
  },
  subscription: {
    planName: 'Professional Plan',
    status: 'Active',
    validUntil: '28 Feb 2027',
  },
  upcomingAppointments: [
    {
      id: 'apt_01',
      time: '10:00 AM',
      patientName: 'Priya Sharma',
      type: 'Follow-up',
      location: 'Sharma Clinic',
      status: 'Upcoming',
      avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    },
    {
      id: 'apt_02',
      time: '11:30 AM',
      patientName: 'Rohit Verma',
      type: 'Online • Video Call',
      location: 'Telehealth',
      status: 'Upcoming',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    },
    {
      id: 'apt_03',
      time: '04:00 PM',
      patientName: 'Sunita Rao',
      type: 'Online Consultation',
      location: 'Telehealth',
      status: 'Upcoming',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    },
  ],
};

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  category: 'Urgent' | 'Access Requests' | 'Lab Results' | 'System';
  timestamp: string;
  read: boolean;
  actionRoute?: string;
  actionParams?: Record<string, any>;
  icon: string;
  iconBg: string;
  iconColor: string;
}

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif_001',
    title: 'Critical Lab Alert: Potassium 6.2 mEq/L',
    message: 'Patient Rahul Sharma (PAT-0091) test results require immediate attention.',
    category: 'Urgent',
    timestamp: '10m ago',
    read: false,
    actionRoute: 'PatientProfile',
    actionParams: { patientId: 'PAT-0091', patientName: 'Rahul Sharma' },
    icon: 'alert-decagram',
    iconBg: '#FEE2E2',
    iconColor: '#DC2626',
  },
  {
    id: 'notif_002',
    title: 'Cross-Doctor Record Access Request',
    message: 'Dr. Rajesh Kumar requested 7-day access to Neha Singh’s cardiology records.',
    category: 'Access Requests',
    timestamp: '45m ago',
    read: false,
    actionRoute: 'RequestPatientAccess',
    actionParams: { patientId: 'PAT-007891', patientName: 'Neha Singh' },
    icon: 'shield-account',
    iconBg: '#EDE9FE',
    iconColor: '#7C3AED',
  },
  {
    id: 'notif_003',
    title: 'Lab Result Ready: Thyroid Profile',
    message: 'TSH, T3, T4 report uploaded for Priya Sharma (PAT-001245).',
    category: 'Lab Results',
    timestamp: '2h ago',
    read: false,
    actionRoute: 'PatientProfile',
    actionParams: { patientId: 'PAT-001245', patientName: 'Priya Sharma' },
    icon: 'flask-round-bottom',
    iconBg: '#E0F2FE',
    iconColor: '#0284C7',
  },
  {
    id: 'notif_004',
    title: 'New OPD Appointment Booked',
    message: 'Amit Tiwari scheduled an in-person consultation for Today at 04:30 PM.',
    category: 'System',
    timestamp: '3h ago',
    read: true,
    actionRoute: 'Appointments',
    icon: 'calendar-check',
    iconBg: '#DCFCE7',
    iconColor: '#16A34A',
  },
  {
    id: 'notif_005',
    title: 'Marketplace Service Assignment Available',
    message: 'New Elderly Care consultation match in Indore (₹1,000 fee). Review within 15 mins.',
    category: 'System',
    timestamp: '5h ago',
    read: true,
    actionRoute: 'Dashboard',
    icon: 'briefcase-check',
    iconBg: '#FEF3C7',
    iconColor: '#D97706',
  },
  {
    id: 'notif_006',
    title: 'CRM Subscription Active',
    message: 'Professional Plan renewed successfully. Next billing date: 28 Feb 2027.',
    category: 'System',
    timestamp: 'Yesterday',
    read: true,
    actionRoute: 'SubscriptionDetails',
    icon: 'crown-outline',
    iconBg: '#CCFBF1',
    iconColor: '#0D9488',
  },
];

export interface PatientInvitation {
  id: string;
  patientName: string;
  mobile: string;
  sentAt: string;
  expiresAt: string;
  expiresInHours: number;
  status: 'Pending' | 'Claimed' | 'Expired';
  claimCode: string;
  claimedAt?: string;
  relationship: string;
  channel: 'SMS' | 'WhatsApp';
}

export const MOCK_PATIENT_INVITATIONS: PatientInvitation[] = [
  {
    id: 'INV-001',
    patientName: 'Siddharth Rao',
    mobile: '+91 98255 12345',
    sentAt: 'Today, 02:15 PM',
    expiresAt: '14 Oct 2026, 02:15 PM',
    expiresInHours: 44,
    status: 'Pending',
    claimCode: 'CLAIM-8821',
    relationship: 'Self',
    channel: 'SMS',
  },
  {
    id: 'INV-002',
    patientName: 'Meera Joshi',
    mobile: '+91 98256 99881',
    sentAt: 'Yesterday, 11:30 AM',
    expiresAt: '13 Oct 2026, 11:30 AM',
    expiresInHours: 18,
    status: 'Pending',
    claimCode: 'CLAIM-7419',
    relationship: 'Spouse',
    channel: 'SMS',
  },
  {
    id: 'INV-003',
    patientName: 'Priya Sharma',
    mobile: '+91 98245 67231',
    sentAt: '12 Aug 2025, 10:00 AM',
    expiresAt: '14 Aug 2025, 10:00 AM',
    expiresInHours: 0,
    status: 'Claimed',
    claimCode: 'CLAIM-1024',
    claimedAt: '12 Aug 2025, 04:20 PM',
    relationship: 'Self',
    channel: 'SMS',
  },
  {
    id: 'INV-004',
    patientName: 'Ramesh Gupta',
    mobile: '+91 98250 44321',
    sentAt: '01 Oct 2026, 09:00 AM',
    expiresAt: '03 Oct 2026, 09:00 AM',
    expiresInHours: 0,
    status: 'Expired',
    claimCode: 'CLAIM-5012',
    relationship: 'Father',
    channel: 'SMS',
  },
];

export interface ClinicalSummary {
  patientId: string;
  allergies: Array<{ name: string; severity: 'High' | 'Moderate' | 'Low'; reaction: string }>;
  chronicConditions: Array<{ name: string; icd10: string; diagnosedDate: string; status: 'Active' | 'Controlled' }>;
  currentMedications: Array<{ name: string; dosage: string; frequency: string; duration: string; prescribedBy: string; startDate: string }>;
  vitals: {
    bloodPressure: string;
    heartRate: string;
    temperature: string;
    spo2: string;
    weight: string;
    bmi: string;
    recordedAt: string;
  };
  pastSurgeries: Array<{ procedure: string; year: string; hospital: string }>;
  familyHistory: string[];
  socialHistory: string[];
}

export const MOCK_CLINICAL_SUMMARIES: Record<string, ClinicalSummary> = {
  'PAT-001245': {
    patientId: 'PAT-001245',
    allergies: [
      { name: 'Penicillin', severity: 'High', reaction: 'Severe Urticaria / Anaphylaxis Risk' },
      { name: 'Sulfa Drugs', severity: 'Moderate', reaction: 'Mild skin rashes' },
    ],
    chronicConditions: [
      { name: 'Essential Hypertension', icd10: 'I10', diagnosedDate: '15 Oct 2025', status: 'Controlled' },
      { name: 'Mild Bronchial Asthma', icd10: 'J45.909', diagnosedDate: '12 Jan 2024', status: 'Active' },
    ],
    currentMedications: [
      {
        name: 'Telmisartan',
        dosage: '40 mg',
        frequency: '1 tab OD (Morning)',
        duration: 'Ongoing',
        prescribedBy: 'Dr. Mohammed Kaif',
        startDate: '15 Oct 2025',
      },
      {
        name: 'Montelukast + Levocetirizine',
        dosage: '10 mg / 5 mg',
        frequency: '1 tab HS (Night, SOS)',
        duration: 'As needed',
        prescribedBy: 'Dr. Mohammed Kaif',
        startDate: '12 Jan 2026',
      },
      {
        name: 'Paracetamol',
        dosage: '500 mg',
        frequency: '1 tab SOS',
        duration: 'Post headache / fever',
        prescribedBy: 'Dr. Mohammed Kaif',
        startDate: '15 Oct 2026',
      },
    ],
    vitals: {
      bloodPressure: '118/76 mmHg',
      heartRate: '82 bpm',
      temperature: '98.4 °F',
      spo2: '98 %',
      weight: '58 kg',
      bmi: '22.6 kg/m²',
      recordedAt: '15 Oct 2026, 10:30 AM',
    },
    pastSurgeries: [
      { procedure: 'Laparoscopic Appendectomy', year: '2018', hospital: 'City Care Hospital' },
    ],
    familyHistory: [
      'Father: Type 2 Diabetes Mellitus (Diagnosed at age 52)',
      'Mother: Essential Hypertension (Controlled on ARBs)',
    ],
    socialHistory: [
      'Non-smoker',
      'Occasional alcohol consumption (social)',
      'Engages in moderate aerobic exercise 3-4 days/week',
    ],
  },
};

export interface TimelineEvent {
  id: string;
  patientId: string;
  type: 'Consultation' | 'Investigation' | 'Prescription' | 'Admission' | 'Procedure';
  title: string;
  date: string;
  doctor: string;
  location: string;
  tag: string;
  details: string;
  badgeColor: string;
  icon: string;
}

export const MOCK_TIMELINE_EVENTS: Record<string, TimelineEvent[]> = {
  'PAT-001245': [
    {
      id: 'TL-01',
      patientId: 'PAT-001245',
      type: 'Consultation',
      title: 'OPD Consultation',
      date: '15 Oct 2026, 10:30 AM',
      doctor: 'Dr. Mohammed Kaif',
      location: 'Sharma Heart Care Clinic',
      tag: 'Follow-up',
      details: 'Routine hypertension review. Blood pressure stable at 118/76 mmHg. Advised continuation of Telmisartan 40mg. Follow-up scheduled in 10 days.',
      badgeColor: '#00594C',
      icon: 'clipboard-pulse-outline',
    },
    {
      id: 'TL-02',
      patientId: 'PAT-001245',
      type: 'Investigation',
      title: 'Comprehensive Metabolic Panel & Lipid Profile',
      date: '14 Oct 2026, 09:15 AM',
      doctor: 'City Labs (Certified)',
      location: 'Diagnostic Wing',
      tag: 'Lab Report',
      details: 'Total Cholesterol 185 mg/dL (Normal), Serum Creatinine 0.8 mg/dL (Normal), Fasting Glucose 94 mg/dL. Report attached with digital stamp.',
      badgeColor: '#0284C7',
      icon: 'microscope',
    },
    {
      id: 'TL-03',
      patientId: 'PAT-001245',
      type: 'Prescription',
      title: 'E-Prescription #RX-2026-901 Issued',
      date: '15 Oct 2026, 11:00 AM',
      doctor: 'Dr. Mohammed Kaif',
      location: 'Sharma Heart Care Clinic',
      tag: 'Prescription',
      details: 'Telmisartan 40mg (OD x 30 days) + Vitamin D3 60,000 IU (Weekly x 4 weeks). Digitally signed.',
      badgeColor: '#7C3AED',
      icon: 'pill',
    },
    {
      id: 'TL-04',
      patientId: 'PAT-001245',
      type: 'Consultation',
      title: 'Teleconsultation / Video OPD',
      date: '12 Sep 2026, 05:00 PM',
      doctor: 'Dr. Mohammed Kaif',
      location: 'HanuONE Telehealth Video',
      tag: 'Online',
      details: 'Seasonal cough & nasal congestion follow-up. Prescribed antihistamines and saline gargle. Resolution achieved.',
      badgeColor: '#2563EB',
      icon: 'video-outline',
    },
    {
      id: 'TL-05',
      patientId: 'PAT-001245',
      type: 'Admission',
      title: 'Day Care Observation / Ward',
      date: '10 Jun 2026, 08:00 AM',
      doctor: 'Dr. Mohammed Kaif',
      location: 'City Care Hospital - Room 102',
      tag: 'Day Care',
      details: 'Admitted for acute food poisoning & dehydration. 2 liters IV RL fluids given. Discharged stable on the same evening.',
      badgeColor: '#D97706',
      icon: 'bed-outline',
    },
    {
      id: 'TL-06',
      patientId: 'PAT-001245',
      type: 'Procedure',
      title: 'Wound Dressing & Suturing Inspection',
      date: '08 Mar 2026, 04:30 PM',
      doctor: 'Dr. Mohammed Kaif',
      location: 'Minor OT - Sharma Clinic',
      tag: 'Procedure',
      details: 'Superficial hand laceration cleaned, antiseptic dressing applied, tetanus toxoid given.',
      badgeColor: '#059669',
      icon: 'needle',
    },
  ],
};

export interface FollowUpItem {
  id: string;
  patientId: string;
  patientName: string;
  age: number;
  gender: string;
  mobile: string;
  dueDate: string;
  dueRelative: string;
  category: 'Due' | 'Upcoming' | 'Overdue';
  reason: string;
  avatarUrl?: string;
  appointmentType?: string;
}

export const MOCK_FOLLOW_UPS: FollowUpItem[] = [
  {
    id: 'FU-01',
    patientId: 'PAT-001245',
    patientName: 'Priya Sharma',
    age: 32,
    gender: 'Female',
    mobile: '+91 98245 67231',
    dueDate: '20 Oct 2026',
    dueRelative: '3 days',
    category: 'Due',
    reason: 'OPD • Viral fever',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    appointmentType: 'In-Clinic OPD',
  },
  {
    id: 'FU-02',
    patientId: 'PAT-002341',
    patientName: 'Rohit Verma',
    age: 45,
    gender: 'Male',
    mobile: '+91 98240 11876',
    dueDate: '22 Oct 2026',
    dueRelative: '5 days',
    category: 'Due',
    reason: 'Hypertension review',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    appointmentType: 'Teleconsultation',
  },
  {
    id: 'FU-03',
    patientId: 'PAT-004567',
    patientName: 'Anita Patel',
    age: 28,
    gender: 'Female',
    mobile: '+91 98246 99102',
    dueDate: '25 Oct 2026',
    dueRelative: '1 week',
    category: 'Due',
    reason: 'Post-procedure review',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    appointmentType: 'In-Clinic OPD',
  },
  {
    id: 'FU-04',
    patientId: 'PAT-007891',
    patientName: 'Neha Jain',
    age: 37,
    gender: 'Female',
    mobile: '+91 98243 77621',
    dueDate: '26 Oct 2026',
    dueRelative: '1 week',
    category: 'Due',
    reason: 'Diabetes follow-up',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    appointmentType: 'In-Clinic OPD',
  },
  {
    id: 'FU-05',
    patientId: 'PAT-008923',
    patientName: 'Amit Tiwari',
    age: 41,
    gender: 'Male',
    mobile: '+91 98244 66789',
    dueDate: '28 Oct 2026',
    dueRelative: '1 week',
    category: 'Due',
    reason: 'Lab report discussion',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    appointmentType: 'Teleconsultation',
  },
  {
    id: 'FU-06',
    patientId: 'PAT-009941',
    patientName: 'Sunita Rao',
    age: 50,
    gender: 'Female',
    mobile: '+91 98242 33412',
    dueDate: '02 Nov 2026',
    dueRelative: '2 weeks',
    category: 'Upcoming',
    reason: 'Routine check-up',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    appointmentType: 'In-Clinic OPD',
  },
  {
    id: 'FU-07',
    patientId: 'PAT-005128',
    patientName: 'Karan Mehta',
    age: 35,
    gender: 'Male',
    mobile: '+91 98247 11984',
    dueDate: '05 Nov 2026',
    dueRelative: '2.5 weeks',
    category: 'Upcoming',
    reason: 'Allergy medication review',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
    appointmentType: 'In-Clinic OPD',
  },
  {
    id: 'FU-08',
    patientId: 'PAT-006712',
    patientName: 'Vikram Singh',
    age: 52,
    gender: 'Male',
    mobile: '+91 98241 55438',
    dueDate: '10 Oct 2026',
    dueRelative: '2 days overdue',
    category: 'Overdue',
    reason: 'Post-op dressing check',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    appointmentType: 'In-Clinic OPD',
  },
];

export interface AccessRequestTimelineStep {
  step: string;
  title: string;
  timestamp?: string | null;
  status: 'COMPLETED' | 'ACTIVE' | 'PENDING' | 'REJECTED';
  description?: string;
}

export interface AccessRequestItem {
  id: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: string;
  sourceDoctorId: string;
  sourceDoctorName: string;
  sourceDoctorSpecialty: string;
  sourceDoctorClinic: string;
  requestingDoctorId: string;
  requestingDoctorName: string;
  recordCategories: string[];
  dateFrom: string;
  dateTo: string;
  purpose: string;
  expiryDays: number;
  expiresAt: string;
  expiresInText: string;
  status: 'PENDING' | 'APPROVED' | 'DENIED' | 'EXPIRED' | 'CANCELLED' | 'REVOKED';
  requestedAt: string;
  decidedAt?: string | null;
  decisionNotes?: string;
  authorizedScope?: {
    categories: string[];
    dateFrom: string;
    dateTo: string;
    validUntil: string;
  };
  timeline: AccessRequestTimelineStep[];
}

export const MOCK_ACCESS_REQUESTS: AccessRequestItem[] = [
  {
    id: 'REQ-2026-001',
    patientId: 'PAT-001245',
    patientName: 'Priya Sharma',
    patientAge: 32,
    patientGender: 'Female',
    sourceDoctorId: 'DOC-9921',
    sourceDoctorName: 'Dr. Rohit Verma',
    sourceDoctorSpecialty: 'Cardiologist',
    sourceDoctorClinic: 'Sharma Heart Care Clinic',
    requestingDoctorId: 'DOC-10294',
    requestingDoctorName: 'Dr. Mohammed Kaif',
    recordCategories: [
      'Consultations & Clinical Notes',
      'Prescriptions',
      'Investigations & Reports',
    ],
    dateFrom: '12 Aug 2025',
    dateTo: '12 Sep 2026',
    purpose: 'Clinical Treatment',
    expiryDays: 7,
    expiresAt: '25 Oct 2026',
    expiresInText: 'Expires in 5 days',
    status: 'PENDING',
    requestedAt: '18 Oct 2026, 10:24 AM',
    timeline: [
      {
        step: 'REQUEST_DISPATCHED',
        title: 'Access Request Dispatched',
        timestamp: '18 Oct 2026, 10:24 AM',
        status: 'COMPLETED',
        description: 'Dispatched to Dr. Rohit Verma and patient for consent.',
      },
      {
        step: 'AWAITING_CONSENT',
        title: 'Awaiting Patient Consent',
        timestamp: null,
        status: 'ACTIVE',
        description: 'Pending consent verification on patient mobile app.',
      },
      {
        step: 'DECISION_RECORDED',
        title: 'Decision Recorded',
        timestamp: null,
        status: 'PENDING',
      },
      {
        step: 'RECORD_ACCESS',
        title: 'Access Active',
        timestamp: null,
        status: 'PENDING',
      },
    ],
  },
  {
    id: 'REQ-2026-002',
    patientId: 'PAT-003891',
    patientName: 'Rahul Verma',
    patientAge: 45,
    patientGender: 'Male',
    sourceDoctorId: 'DOC-8812',
    sourceDoctorName: 'Dr. Anita Patel',
    sourceDoctorSpecialty: 'General Physician',
    sourceDoctorClinic: 'Apollo Clinic',
    requestingDoctorId: 'DOC-10294',
    requestingDoctorName: 'Dr. Mohammed Kaif',
    recordCategories: ['Prescriptions', 'Investigations & Reports'],
    dateFrom: '01 Aug 2025',
    dateTo: '31 Aug 2026',
    purpose: 'Second Opinion',
    expiryDays: 30,
    expiresAt: '01 Nov 2026',
    expiresInText: 'Active until 01 Nov 2026',
    status: 'APPROVED',
    requestedAt: '01 Oct 2026, 09:30 AM',
    decidedAt: '02 Oct 2026, 11:15 AM',
    authorizedScope: {
      categories: ['Prescriptions', 'Investigations & Reports'],
      dateFrom: '01 Aug 2025',
      dateTo: '31 Aug 2026',
      validUntil: '01 Nov 2026',
    },
    timeline: [
      {
        step: 'REQUEST_DISPATCHED',
        title: 'Access Request Dispatched',
        timestamp: '01 Oct 2026, 09:30 AM',
        status: 'COMPLETED',
      },
      {
        step: 'AWAITING_CONSENT',
        title: 'Patient Consent Verified',
        timestamp: '02 Oct 2026, 10:45 AM',
        status: 'COMPLETED',
      },
      {
        step: 'DECISION_RECORDED',
        title: 'Approved by Dr. Anita Patel',
        timestamp: '02 Oct 2026, 11:15 AM',
        status: 'COMPLETED',
      },
      {
        step: 'RECORD_ACCESS',
        title: 'Access Active',
        timestamp: '02 Oct 2026, 11:15 AM',
        status: 'ACTIVE',
        description: 'You can now view protected clinical notes and lab files.',
      },
    ],
  },
  {
    id: 'REQ-2026-003',
    patientId: 'PAT-004412',
    patientName: 'Suresh Iyer',
    patientAge: 58,
    patientGender: 'Male',
    sourceDoctorId: 'DOC-7721',
    sourceDoctorName: 'Dr. Suresh Iyer',
    sourceDoctorSpecialty: 'Neurologist',
    sourceDoctorClinic: 'Metro Neuro Centre',
    requestingDoctorId: 'DOC-10294',
    requestingDoctorName: 'Dr. Mohammed Kaif',
    recordCategories: ['Consultations & Clinical Notes', 'Admissions'],
    dateFrom: '10 Jul 2025',
    dateTo: '10 Aug 2026',
    purpose: 'Continuing Care',
    expiryDays: 7,
    expiresAt: '17 Aug 2026',
    expiresInText: 'Declined by patient',
    status: 'DENIED',
    requestedAt: '10 Aug 2026, 02:15 PM',
    decidedAt: '11 Aug 2026, 09:00 AM',
    decisionNotes: 'Patient declined record sharing outside primary clinic.',
    timeline: [
      {
        step: 'REQUEST_DISPATCHED',
        title: 'Access Request Dispatched',
        timestamp: '10 Aug 2026, 02:15 PM',
        status: 'COMPLETED',
      },
      {
        step: 'AWAITING_CONSENT',
        title: 'Consent Declined by Patient',
        timestamp: '11 Aug 2026, 09:00 AM',
        status: 'REJECTED',
        description: 'Patient opted not to share neurological consultation notes.',
      },
    ],
  },
  {
    id: 'REQ-2026-004',
    patientId: 'PAT-002239',
    patientName: 'Neha Sharma',
    patientAge: 29,
    patientGender: 'Female',
    sourceDoctorId: 'DOC-6619',
    sourceDoctorName: 'Dr. Neha Sharma',
    sourceDoctorSpecialty: 'Physician',
    sourceDoctorClinic: 'City Health Clinic',
    requestingDoctorId: 'DOC-10294',
    requestingDoctorName: 'Dr. Mohammed Kaif',
    recordCategories: ['Consultations & Clinical Notes'],
    dateFrom: '05 Jun 2025',
    dateTo: '05 Jul 2026',
    purpose: 'Routine Review',
    expiryDays: 7,
    expiresAt: '12 Jul 2026',
    expiresInText: 'Expired 12 Jul 2026',
    status: 'EXPIRED',
    requestedAt: '05 Jul 2026, 11:30 AM',
    timeline: [
      {
        step: 'REQUEST_DISPATCHED',
        title: 'Access Request Dispatched',
        timestamp: '05 Jul 2026, 11:30 AM',
        status: 'COMPLETED',
      },
      {
        step: 'AWAITING_CONSENT',
        title: 'Consent Window Expired',
        timestamp: '12 Jul 2026, 11:30 AM',
        status: 'REJECTED',
        description: 'No response received within the 7-day consent window.',
      },
    ],
  },
];

// BATCH 07: Patient Consent Simulation Fixtures
export interface PatientConsentSimulationItem {
  id: string;
  requesting_doctor: {
    id: string;
    name: string;
    specialty: string;
    clinic: string;
  };
  source_doctor: {
    id: string;
    name: string;
    clinic: string;
  };
  patient: {
    id: string;
    name: string;
    age: number;
    gender: string;
  };
  purpose: string;
  categories: string[];
  duration_days: number;
  created_at: string;
  expires_at: string;
  status: 'PENDING' | 'APPROVED' | 'DENIED' | 'EXPIRED' | 'CANCELLED';
}

export const MOCK_PATIENT_CONSENT_REQUESTS: PatientConsentSimulationItem[] = [
  {
    id: 'REQ-2026-001',
    requesting_doctor: {
      id: 'DOC-10294',
      name: 'Dr. Mohammed Kaif',
      specialty: 'Cardiologist',
      clinic: 'Sharma Heart Care Clinic',
    },
    source_doctor: {
      id: 'DOC-9921',
      name: 'Dr. Rohit Verma',
      clinic: 'Apex Diagnostic & Specialty Centre',
    },
    patient: {
      id: 'PAT-001245',
      name: 'Priya Sharma',
      age: 32,
      gender: 'Female',
    },
    purpose: 'Clinical Treatment & Follow-up',
    categories: [
      'Consultations & Clinical Notes',
      'Prescriptions',
      'Investigations & Reports',
    ],
    duration_days: 7,
    created_at: '2026-10-18T10:24:00Z',
    expires_at: '2026-10-25T10:24:00Z',
    status: 'PENDING',
  },
  {
    id: 'REQ-2026-005',
    requesting_doctor: {
      id: 'DOC-8841',
      name: 'Dr. Vikram Malhotra',
      specialty: 'Endocrinologist',
      clinic: 'CareMax Diabetes Clinic',
    },
    source_doctor: {
      id: 'DOC-10294',
      name: 'Dr. Mohammed Kaif',
      clinic: 'Sharma Heart Care Clinic',
    },
    patient: {
      id: 'PAT-001245',
      name: 'Priya Sharma',
      age: 32,
      gender: 'Female',
    },
    purpose: 'Endocrine & Metabolic Assessment',
    categories: ['Investigations & Reports', 'Prescriptions'],
    duration_days: 30,
    created_at: '2026-10-15T09:00:00Z',
    expires_at: '2026-11-14T09:00:00Z',
    status: 'PENDING',
  },
];

export const MOCK_ACTIVE_PATIENT_CONSENTS = [
  {
    consent_id: 'CNS-2026-880',
    request_id: 'REQ-2026-002',
    doctor_name: 'Dr. Ananya Sen',
    doctor_id: 'DOC-8812',
    clinic: 'Care Hospital, Banjara Hills',
    categories: ['Consultations', 'Prescriptions', 'Lab Reports'],
    granted_on: '2026-09-01',
    valid_until: '2026-10-01',
    status: 'ACTIVE',
  },
];

// BATCH 08: Clinical Episodes & ICD-10 Codes
export const MOCK_ICD10_DATABASE = [
  { code: 'I10', description: 'Essential (primary) hypertension', category: 'Circulatory' },
  { code: 'I11.9', description: 'Hypertensive heart disease without heart failure', category: 'Circulatory' },
  { code: 'I25.1', description: 'Atherosclerotic heart disease of native coronary artery', category: 'Circulatory' },
  { code: 'R00.2', description: 'Palpitations', category: 'Symptoms' },
  { code: 'R07.9', description: 'Chest pain, unspecified', category: 'Symptoms' },
  { code: 'E11.9', description: 'Type 2 diabetes mellitus without complications', category: 'Endocrine' },
  { code: 'J06.9', description: 'Acute upper respiratory infection, unspecified', category: 'Respiratory' },
  { code: 'K21.9', description: 'Gastro-esophageal reflux disease without esophagitis', category: 'Digestive' },
  { code: 'M54.5', description: 'Low back pain', category: 'Musculoskeletal' },
  { code: 'R51', description: 'Headache', category: 'Symptoms' },
];

export const MOCK_EPISODES: Record<string, any> = {
  'EP-2026-8801': {
    episode_id: 'EP-2026-8801',
    encounter_number: 'OPD-2026-1029',
    status: 'IN_PROGRESS',
    episode_type: 'OPD_VISIT',
    patient: {
      id: 'PAT-001245',
      name: 'Priya Sharma',
      age: 32,
      gender: 'Female',
      blood_group: 'B+',
      phone: '+91 98765 43210',
    },
    location: {
      id: 'loc_001',
      name: 'Sharma Heart Care Clinic',
    },
    visit_metadata: {
      type: 'OPD_VISIT',
      fee: 600,
      payment_status: 'PAID',
    },
    chief_complaint_category: 'Cardiovascular',
    draft_data: {
      complaints: [
        { symptom: 'Palpitations on exertion', duration: '3 days', severity: 'MODERATE' },
      ],
      vitals: {
        systolic_bp: 128,
        diastolic_bp: 82,
        heart_rate: 78,
        temperature_f: 98.4,
        spo2: 99,
        respiratory_rate: 18,
        weight_kg: 64.5,
        height_cm: 162,
      },
      systemic_examination: {
        cardiovascular: 'S1 S2 regular, no murmur audible',
        respiratory: 'Bilateral vesicular breath sounds',
        abdomen: 'Soft, non-tender',
        cns: 'Conscious, alert, oriented',
      },
      diagnoses: [
        { icd10_code: 'I10', name: 'Essential (primary) hypertension', type: 'PROVISIONAL' },
      ],
      clinical_notes: 'Patient reports sporadic palpitations especially after late-night shifts.',
      treatment_plan: 'Advised lifestyle modification, low salt diet, 24h ambulatory ECG.',
      lifestyle_advice: 'Avoid excessive caffeine, brisk walk 30 mins/day.',
      follow_up_days: 14,
    },
    started_at: '2026-10-18T11:00:00Z',
    last_saved_at: '2026-10-18T11:15:00Z',
  },
};

// --- BATCH 09: Prescription & Teleconsult Data ---
export interface MedicationMasterItem {
  id: string;
  name: string;
  generic_name: string;
  strength: string;
  dosage_form: 'Tablet' | 'Capsule' | 'Syrup' | 'Injection' | 'Ointment' | 'Inhaler' | 'Drops';
  category: string;
  manufacturer: string;
  standard_dosage: string;
}

export const MOCK_MEDICATIONS_DATABASE: MedicationMasterItem[] = [
  {
    id: 'med_001',
    name: 'Telmisartan 40mg',
    generic_name: 'Telmisartan',
    strength: '40 mg',
    dosage_form: 'Tablet',
    category: 'Antihypertensive',
    manufacturer: 'Sun Pharma',
    standard_dosage: 'OD Morning',
  },
  {
    id: 'med_002',
    name: 'Amlodipine 5mg',
    generic_name: 'Amlodipine Besylate',
    strength: '5 mg',
    dosage_form: 'Tablet',
    category: 'Calcium Channel Blocker',
    manufacturer: 'Cipla Ltd',
    standard_dosage: 'OD Bedtime',
  },
  {
    id: 'med_003',
    name: 'Metformin 500mg SR',
    generic_name: 'Metformin Hydrochloride',
    strength: '500 mg',
    dosage_form: 'Tablet',
    category: 'Antidiabetic',
    manufacturer: 'USV Ltd',
    standard_dosage: 'BD After meals',
  },
  {
    id: 'med_004',
    name: 'Atorvastatin 10mg',
    generic_name: 'Atorvastatin Calcium',
    strength: '10 mg',
    dosage_form: 'Tablet',
    category: 'Lipid-lowering / Statin',
    manufacturer: 'Dr. Reddy Labs',
    standard_dosage: 'OD Bedtime',
  },
  {
    id: 'med_005',
    name: 'Paracetamol 650mg (Dolo)',
    generic_name: 'Paracetamol / Acetaminophen',
    strength: '650 mg',
    dosage_form: 'Tablet',
    category: 'Analgesic / Antipyretic',
    manufacturer: 'Micro Labs',
    standard_dosage: 'TID SOS',
  },
  {
    id: 'med_006',
    name: 'Pantoprazole 40mg (Pan-40)',
    generic_name: 'Pantoprazole Sodium',
    strength: '40 mg',
    dosage_form: 'Tablet',
    category: 'Proton Pump Inhibitor (PPI)',
    manufacturer: 'Alkem Laboratories',
    standard_dosage: 'OD Empty stomach',
  },
  {
    id: 'med_007',
    name: 'Amoxicillin + Clavulanate 625mg (Augmentin)',
    generic_name: 'Amoxicillin and Clavulanate Potassium',
    strength: '625 mg',
    dosage_form: 'Tablet',
    category: 'Broad Spectrum Antibiotic',
    manufacturer: 'GSK India',
    standard_dosage: 'BD After meals for 5 days',
  },
  {
    id: 'med_008',
    name: 'Cetirizine 10mg',
    generic_name: 'Cetirizine Hydrochloride',
    strength: '10 mg',
    dosage_form: 'Tablet',
    category: 'Antihistamine / Antiallergic',
    manufacturer: 'Zydus Cadila',
    standard_dosage: 'OD Night',
  },
];

export interface PrescribedItem {
  id: string;
  medication_id: string;
  name: string;
  dosage_form: string;
  frequency: 'OD' | 'BD' | 'TID' | 'QID' | 'SOS';
  timing: 'BEFORE_FOOD' | 'AFTER_FOOD' | 'WITH_FOOD' | 'EMPTY_STOMACH' | 'BEDTIME';
  duration_days: number;
  quantity: number;
  instructions: string;
}

export const MOCK_PRESCRIPTIONS: Record<string, any> = {
  'EP-2026-8801': {
    prescription_id: 'RX-2026-9041',
    episode_id: 'EP-2026-8801',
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
    medications: [
      {
        id: 'rx_item_1',
        medication_id: 'med_001',
        name: 'Telmisartan 40mg',
        dosage_form: 'Tablet',
        frequency: 'OD',
        timing: 'AFTER_FOOD',
        duration_days: 14,
        quantity: 14,
        instructions: 'Take once daily after breakfast. Do not discontinue without consultation.',
      },
      {
        id: 'rx_item_2',
        medication_id: 'med_006',
        name: 'Pantoprazole 40mg (Pan-40)',
        dosage_form: 'Tablet',
        frequency: 'OD',
        timing: 'EMPTY_STOMACH',
        duration_days: 10,
        quantity: 10,
        instructions: 'Take in the morning 30 minutes before breakfast.',
      },
    ],
    general_advice: 'Limit dietary sodium to < 2g/day. Regular 30 min brisk walk. Maintain home BP log.',
    follow_up_date: '2026-11-01',
    status: 'FINALIZED',
    finalized_at: '2026-10-18T11:25:00Z',
    signature_hash: 'SIG-SHA256-KAIF-MPMC123456-20261018',
    pdf_url: 'https://cdn.hanuone.com/rx/RX-2026-9041.pdf',
  },
};

export const MOCK_TELECONSULT_QUEUE = [
  {
    session_id: 'TC-2026-101',
    patient_id: 'PAT-001245',
    patient_name: 'Priya Sharma',
    patient_age: 32,
    patient_gender: 'Female',
    chief_complaint: 'Palpitations review & BP check',
    scheduled_time: '11:30 AM',
    waiting_minutes: 6,
    status: 'WAITING',
    payment_status: 'PAID',
    consultation_fee: 600,
    room_id: 'room_tc_101_priya',
  },
  {
    session_id: 'TC-2026-102',
    patient_id: 'PAT-001890',
    patient_name: 'Rajesh Gupta',
    patient_age: 48,
    patient_gender: 'Male',
    chief_complaint: 'Blood sugar reading elevated post-dinner',
    scheduled_time: '11:45 AM',
    waiting_minutes: 18,
    status: 'WAITING',
    payment_status: 'PAID',
    consultation_fee: 600,
    room_id: 'room_tc_102_rajesh',
  },
  {
    session_id: 'TC-2026-103',
    patient_id: 'PAT-002100',
    patient_name: 'Sunita Rao',
    patient_age: 55,
    patient_gender: 'Female',
    chief_complaint: 'Follow-up on lipid panel & diet query',
    scheduled_time: '11:00 AM',
    waiting_minutes: 0,
    status: 'COMPLETED',
    payment_status: 'PAID',
    consultation_fee: 600,
    room_id: 'room_tc_103_sunita',
  },
];

// --- BATCH 10: Clinical Notes & Documents Data ---
export interface ClinicalNoteItem {
  note_id: string;
  patient_id: string;
  patient_name: string;
  encounter_id?: string;
  author_doctor_name: string;
  note_type: 'SOAP' | 'PROGRESS' | 'DISCHARGE' | 'REFERRAL';
  title: string;
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
  created_at: string;
  status: 'FINALIZED' | 'DRAFT';
  amendments: Array<{
    amendment_id: string;
    doctor_name: string;
    timestamp: string;
    reason: string;
    addendum_text: string;
  }>;
}

export const MOCK_CLINICAL_NOTES: ClinicalNoteItem[] = [
  {
    note_id: 'NOTE-2026-401',
    patient_id: 'PAT-001245',
    patient_name: 'Priya Sharma',
    encounter_id: 'OPD-2026-1029',
    author_doctor_name: 'Dr. Mohammed Kaif',
    note_type: 'SOAP',
    title: 'Essential Hypertension Review & Palpitation Investigation',
    subjective: 'Patient reports 3 episodes of sudden palpitations over the last week, lasting 5-10 minutes each, typically during stressful project deadlines. No syncope or chest tightness.',
    objective: 'BP: 128/82 mmHg sitting. Pulse: 78 bpm regular. SpO2: 99% on room air. BMI: 24.6 kg/m². Heart: S1 S2 heard normal, no murmurs. Lungs clear.',
    assessment: 'Essential hypertension well controlled. Suspected stress-induced sinus tachycardia; rule out early arrhythmia.',
    plan: '1. Start Telmisartan 40mg OD morning.\n2. Advised 24-hr Holter monitoring & serum TSH/electrolytes.\n3. Lifestyle counsel: limit caffeine to 1 cup/day, 30 min daily brisk walking.\n4. Review after Holter report.',
    created_at: '2026-10-18T11:20:00Z',
    status: 'FINALIZED',
    amendments: [
      {
        amendment_id: 'AMD-01',
        doctor_name: 'Dr. Mohammed Kaif',
        timestamp: '2026-10-19T14:10:00Z',
        reason: 'Patient called regarding mild gastroesophageal reflux',
        addendum_text: 'Added Pantoprazole 40mg OD before breakfast for 10 days.',
      },
    ],
  },
  {
    note_id: 'NOTE-2026-388',
    patient_id: 'PAT-001245',
    patient_name: 'Priya Sharma',
    author_doctor_name: 'Dr. Mohammed Kaif',
    note_type: 'PROGRESS',
    title: 'Routine Preventive Health Checkup',
    subjective: 'Annual workplace medical checkup. Complaining of occasional morning fatigue.',
    objective: 'BP: 132/86 mmHg. Weight: 64.5 kg. Normal heart and chest exam.',
    assessment: 'Borderline elevated blood pressure (Stage 1).',
    plan: 'Dietary sodium reduction, regular aerobic exercises, recheck BP in 3 months.',
    created_at: '2026-08-10T10:00:00Z',
    status: 'FINALIZED',
    amendments: [],
  },
];

export interface PatientDocumentItem {
  document_id: string;
  patient_id: string;
  patient_name: string;
  title: string;
  category: 'LAB_REPORT' | 'RADIOLOGY' | 'PRESCRIPTION' | 'DISCHARGE_SUMMARY' | 'OTHER';
  issuing_facility: string;
  document_date: string;
  file_format: 'PDF' | 'JPG' | 'PNG';
  file_size_kb: number;
  preview_url: string;
  verified: boolean;
  uploaded_at: string;
  doctor_notes?: string;
}

export const MOCK_PATIENT_DOCUMENTS: PatientDocumentItem[] = [
  {
    document_id: 'DOC-2026-701',
    patient_id: 'PAT-001245',
    patient_name: 'Priya Sharma',
    title: 'Comprehensive Metabolic Panel & Lipid Profile',
    category: 'LAB_REPORT',
    issuing_facility: 'Dr. Lal PathLabs, Indiranagar',
    document_date: '2026-10-16',
    file_format: 'PDF',
    file_size_kb: 420,
    preview_url: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800',
    verified: true,
    uploaded_at: '2026-10-16T15:30:00Z',
    doctor_notes: 'Total cholesterol 192 mg/dL, LDL 112 mg/dL. Fasting glucose normal at 88 mg/dL.',
  },
  {
    document_id: 'DOC-2026-702',
    patient_id: 'PAT-001245',
    patient_name: 'Priya Sharma',
    title: '12-Lead Electrocardiogram (ECG)',
    category: 'RADIOLOGY',
    issuing_facility: 'Sharma Heart Care Clinic',
    document_date: '2026-10-18',
    file_format: 'PNG',
    file_size_kb: 890,
    preview_url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
    verified: true,
    uploaded_at: '2026-10-18T11:05:00Z',
    doctor_notes: 'Normal sinus rhythm at 76 bpm. PR interval 150ms. No ST-T changes or acute ischemic features.',
  },
  {
    document_id: 'DOC-2026-703',
    patient_id: 'PAT-001245',
    patient_name: 'Priya Sharma',
    title: 'Prior Discharge Summary - Acute Gastritis',
    category: 'DISCHARGE_SUMMARY',
    issuing_facility: 'Manipal Hospital, Bangalore',
    document_date: '2025-11-20',
    file_format: 'PDF',
    file_size_kb: 650,
    preview_url: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800',
    verified: true,
    uploaded_at: '2026-05-12T09:15:00Z',
    doctor_notes: 'Managed conservatively with IV PPI and rehydration. Discharged stable on oral omeprazole.',
  },
  {
    document_id: 'DOC-2026-704',
    patient_id: 'PAT-001245',
    patient_name: 'Priya Sharma',
    title: 'Prescription - Cardiology Initial Consultation',
    category: 'PRESCRIPTION',
    issuing_facility: 'Sharma Heart Care Clinic',
    document_date: '2026-10-18',
    file_format: 'PDF',
    file_size_kb: 280,
    preview_url: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800',
    verified: true,
    uploaded_at: '2026-10-18T11:26:00Z',
    doctor_notes: 'Prescribed Telmisartan 40mg OD and Pantoprazole 40mg OD.',
  },
];

export interface InpatientAdmissionItem {
  id: string;
  admission_number: string;
  patient_id: string;
  patient_name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  avatar_url?: string;
  facility_id: string;
  facility_name: string;
  ward: string;
  bed_number: string;
  admission_date: string;
  admitting_diagnosis: string;
  attending_physician: string;
  status: 'ACTIVE' | 'DISCHARGED' | 'TRANSFERRED';
  estimated_stay_days: number;
  day_of_stay: number;
  severity: 'CRITICAL' | 'MODERATE' | 'STABLE';
  vitals_summary: {
    bp: string;
    hr: number;
    spo2: number;
    temp: string;
    rr: number;
  };
  care_team_count: number;
  rounds_count: number;
  clinical_notes: string;
  daily_orders: string[];
  discharge_date?: string;
  discharge_condition?: 'RECOVERED' | 'IMPROVED' | 'STABLE';
}

export interface InpatientRoundItem {
  id: string;
  admission_id: string;
  patient_id: string;
  patient_name: string;
  ward: string;
  bed_number: string;
  round_date: string;
  round_time: string;
  attending_doctor: string;
  status: 'COMPLETED' | 'PENDING' | 'FLAGGED';
  observation: string;
  vitals: {
    bp: string;
    pulse: number;
    temp: string;
    spo2: number;
    rr: number;
  };
  medication_adjustments: string;
  nursing_instructions: string;
  plan_for_day: string;
  discharge_readiness: 'READY' | 'NOT_READY' | 'UNDER_EVALUATION';
}

export const MOCK_ADMISSIONS: InpatientAdmissionItem[] = [
  {
    id: 'ADM-2026-001',
    admission_number: 'IPD-9901',
    patient_id: 'PAT-001245',
    patient_name: 'Priya Sharma',
    age: 38,
    gender: 'Female',
    avatar_url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200',
    facility_id: 'loc_002',
    facility_name: 'City Care Hospital',
    ward: 'Deluxe Ward (Floor 4)',
    bed_number: 'Bed 402-A',
    admission_date: '2026-10-18T09:30:00Z',
    admitting_diagnosis: 'Acute Exacerbation of Asthma / Severe Bronchospasm',
    attending_physician: 'Dr. Mohammed Kaif',
    status: 'ACTIVE',
    estimated_stay_days: 5,
    day_of_stay: 4,
    severity: 'STABLE',
    vitals_summary: {
      bp: '124/80',
      hr: 78,
      spo2: 98,
      temp: '98.4°F',
      rr: 16,
    },
    care_team_count: 4,
    rounds_count: 3,
    clinical_notes: 'Patient responding well to nebulization and oral steroids. Wheezing resolved bilaterally. Stable on room air.',
    daily_orders: [
      'Duolin + Budecort Nebulization TDS',
      'Prednisolone 20mg OD post breakfast',
      'Monitor SpO2 & Peak Expiratory Flow Q6H',
      'Soft diet, adequate hydration',
    ],
  },
  {
    id: 'ADM-2026-002',
    admission_number: 'IPD-9902',
    patient_id: 'PAT-001246',
    patient_name: 'Rahul Verma',
    age: 46,
    gender: 'Male',
    avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    facility_id: 'loc_002',
    facility_name: 'City Care Hospital',
    ward: 'ICU (Block B)',
    bed_number: 'ICU-Bed 04',
    admission_date: '2026-10-20T14:15:00Z',
    admitting_diagnosis: 'Hypertensive Emergency with Left Ventricular Strain',
    attending_physician: 'Dr. Mohammed Kaif',
    status: 'ACTIVE',
    estimated_stay_days: 4,
    day_of_stay: 2,
    severity: 'MODERATE',
    vitals_summary: {
      bp: '148/94',
      hr: 88,
      spo2: 97,
      temp: '98.6°F',
      rr: 18,
    },
    care_team_count: 5,
    rounds_count: 2,
    clinical_notes: 'BP controlled from initial 210/120 with IV Labetalol infusion. Transitioned to oral Amlodipine + Telmisartan. No chest pain.',
    daily_orders: [
      'Amlodipine 5mg + Telmisartan 40mg OD',
      'Low salt cardiac diet (less than 2g Na/day)',
      'Continuous telemetry monitoring',
      'Strict fluid balance chart',
    ],
  },
  {
    id: 'ADM-2026-003',
    admission_number: 'IPD-9884',
    patient_id: 'PAT-001247',
    patient_name: 'Ananya Sen',
    age: 29,
    gender: 'Female',
    avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
    facility_id: 'loc_002',
    facility_name: 'City Care Hospital',
    ward: 'General Medical Ward (Floor 2)',
    bed_number: 'Bed 214',
    admission_date: '2026-10-14T11:00:00Z',
    discharge_date: '2026-10-18T16:00:00Z',
    admitting_diagnosis: 'Acute Pyelonephritis / UTI',
    attending_physician: 'Dr. Mohammed Kaif',
    status: 'DISCHARGED',
    estimated_stay_days: 4,
    day_of_stay: 4,
    severity: 'STABLE',
    discharge_condition: 'RECOVERED',
    vitals_summary: {
      bp: '118/76',
      hr: 72,
      spo2: 99,
      temp: '98.2°F',
      rr: 14,
    },
    care_team_count: 3,
    rounds_count: 4,
    clinical_notes: 'Afebrile for 72 hours. Urine culture cleared. Completed IV Ceftriaxone course. Discharged with oral Cefixime for 5 days.',
    daily_orders: [
      'Oral Cefixime 200mg BD x 5 days',
      'Hydration 2.5 - 3 liters daily',
      'Follow-up in OPD after 7 days',
    ],
  },
];

export const MOCK_ROUNDS: InpatientRoundItem[] = [
  {
    id: 'RND-2026-101',
    admission_id: 'ADM-2026-001',
    patient_id: 'PAT-001245',
    patient_name: 'Priya Sharma',
    ward: 'Deluxe Ward (Floor 4)',
    bed_number: 'Bed 402-A',
    round_date: '2026-10-21T08:30:00Z',
    round_time: '08:30 AM',
    attending_doctor: 'Dr. Mohammed Kaif',
    status: 'COMPLETED',
    observation: 'Patient sitting upright comfortably. Chest clear on auscultation, no rhonchi. Cough infrequent, non-productive. Good oral intake.',
    vitals: {
      bp: '124/80',
      pulse: 78,
      temp: '98.4°F',
      spo2: 98,
      rr: 16,
    },
    medication_adjustments: 'Step down nebulization to BD. Continue oral Prednisolone 20mg OD.',
    nursing_instructions: 'Check PEFR prior to noon nebulization. Spirometry exercise thrice daily.',
    plan_for_day: 'Taper oxygen to room air, evaluate for discharge tomorrow morning.',
    discharge_readiness: 'UNDER_EVALUATION',
  },
  {
    id: 'RND-2026-102',
    admission_id: 'ADM-2026-002',
    patient_id: 'PAT-001246',
    patient_name: 'Rahul Verma',
    ward: 'ICU (Block B)',
    bed_number: 'ICU-Bed 04',
    round_date: '2026-10-21T09:15:00Z',
    round_time: '09:15 AM',
    attending_doctor: 'Dr. Mohammed Kaif',
    status: 'COMPLETED',
    observation: 'Patient oriented, headache significantly improved. Peripheral pulses full. No signs of pulmonary edema or orthopnea.',
    vitals: {
      bp: '148/94',
      pulse: 88,
      temp: '98.6°F',
      spo2: 97,
      rr: 18,
    },
    medication_adjustments: 'Amlodipine 5mg OD + Telmisartan 40mg OD confirmed. Stop IV infusions.',
    nursing_instructions: 'Strict hourly blood pressure recording. Alert if systolic > 160 or < 100.',
    plan_for_day: 'Shift from ICU to High Dependency Unit (HDU) by evening if BP remains below 150/90.',
    discharge_readiness: 'NOT_READY',
  },
  {
    id: 'RND-2026-103',
    admission_id: 'ADM-2026-001',
    patient_id: 'PAT-001245',
    patient_name: 'Priya Sharma',
    ward: 'Deluxe Ward (Floor 4)',
    bed_number: 'Bed 402-A',
    round_date: '2026-10-22T08:00:00Z',
    round_time: '08:00 AM',
    attending_doctor: 'Dr. Mohammed Kaif',
    status: 'COMPLETED',
    observation: 'Excellent progress. Slept well without cough or nocturnal dyspnea. Lungs clear. Peak flow at 420 L/min (baseline 440).',
    vitals: {
      bp: '120/78',
      pulse: 74,
      temp: '98.2°F',
      spo2: 99,
      rr: 15,
    },
    medication_adjustments: 'Switch to maintenance inhaler (Formoterol/Budesonide 6/200 2 puffs BD).',
    nursing_instructions: 'Prepare discharge medication summary and instruct on inhaler spacer technique.',
    plan_for_day: 'Ready for discharge today after final vitals and bill settlement.',
    discharge_readiness: 'READY',
  },
];

export interface CareTeamMemberItem {
  id: string;
  admission_id: string;
  patient_id: string;
  staff_id: string;
  name: string;
  role: 'DUTY_DOCTOR' | 'INPATIENT_NURSE' | 'SPECIALIST_CONSULTANT' | 'DIETITIAN' | 'PHYSIOTHERAPIST';
  specialty?: string;
  phone: string;
  avatar_url?: string;
  assigned_at: string;
  valid_till: string;
  is_primary: boolean;
  permissions: {
    can_view_records: boolean;
    can_add_clinical_notes: boolean;
    can_record_vitals: boolean;
    can_administer_medications: boolean;
    can_add_orders: boolean;
  };
}

export interface CareTeamInstructionItem {
  id: string;
  admission_id: string;
  patient_id: string;
  title: string;
  category: 'STAT_ORDER' | 'VITALS_MONITORING' | 'DIET' | 'NURSING_CARE' | 'MEDICATION_ADMIN';
  priority: 'HIGH' | 'MEDIUM' | 'ROUTINE';
  instruction_text: string;
  assigned_to_role: string;
  created_by_doctor: string;
  created_at: string;
  status: 'PENDING' | 'EXECUTED' | 'CANCELLED';
  executed_by?: string;
  executed_at?: string;
}

export interface StaffDirectoryItem {
  id: string;
  name: string;
  role: 'DUTY_DOCTOR' | 'INPATIENT_NURSE' | 'SPECIALIST_CONSULTANT' | 'DIETITIAN' | 'PHYSIOTHERAPIST';
  department: string;
  phone: string;
  avatar_url?: string;
  experience_years: number;
}

export const MOCK_STAFF_DIRECTORY: StaffDirectoryItem[] = [
  {
    id: 'STF-001',
    name: 'Dr. Neha Patel',
    role: 'DUTY_DOCTOR',
    department: 'Internal Medicine / Inpatient Ward',
    phone: '+91 98260 11223',
    avatar_url: 'https://images.unsplash.com/photo-1594824813593-559385fb989e?w=200',
    experience_years: 5,
  },
  {
    id: 'STF-002',
    name: 'Sister Priya Singh',
    role: 'INPATIENT_NURSE',
    department: 'Critical Care & Deluxe Ward Nursing',
    phone: '+91 98260 44556',
    avatar_url: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200',
    experience_years: 7,
  },
  {
    id: 'STF-003',
    name: 'Dr. Amit Trivedi',
    role: 'SPECIALIST_CONSULTANT',
    department: 'Pulmonology / Chest Medicine',
    phone: '+91 98260 77889',
    avatar_url: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200',
    experience_years: 12,
  },
  {
    id: 'STF-004',
    name: 'Sunita Roy',
    role: 'DIETITIAN',
    department: 'Clinical Nutrition & Dietetics',
    phone: '+91 98260 99001',
    avatar_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200',
    experience_years: 6,
  },
  {
    id: 'STF-005',
    name: 'Rohan Mehra',
    role: 'PHYSIOTHERAPIST',
    department: 'Rehabilitation & Chest Physiotherapy',
    phone: '+91 98260 33445',
    avatar_url: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200',
    experience_years: 8,
  },
];

export const MOCK_CARE_TEAM: CareTeamMemberItem[] = [
  {
    id: 'CTM-101',
    admission_id: 'ADM-2026-001',
    patient_id: 'PAT-001245',
    staff_id: 'STF-001',
    name: 'Dr. Neha Patel',
    role: 'DUTY_DOCTOR',
    specialty: 'Inpatient Medicine',
    phone: '+91 98260 11223',
    avatar_url: 'https://images.unsplash.com/photo-1594824813593-559385fb989e?w=200',
    assigned_at: '2026-10-18T10:00:00Z',
    valid_till: 'Valid till Discharge',
    is_primary: true,
    permissions: {
      can_view_records: true,
      can_add_clinical_notes: true,
      can_record_vitals: true,
      can_administer_medications: true,
      can_add_orders: true,
    },
  },
  {
    id: 'CTM-102',
    admission_id: 'ADM-2026-001',
    patient_id: 'PAT-001245',
    staff_id: 'STF-002',
    name: 'Sister Priya Singh',
    role: 'INPATIENT_NURSE',
    specialty: 'Head Ward Nurse',
    phone: '+91 98260 44556',
    avatar_url: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200',
    assigned_at: '2026-10-18T10:30:00Z',
    valid_till: 'Valid till Discharge',
    is_primary: false,
    permissions: {
      can_view_records: true,
      can_add_clinical_notes: false,
      can_record_vitals: true,
      can_administer_medications: true,
      can_add_orders: false,
    },
  },
  {
    id: 'CTM-103',
    admission_id: 'ADM-2026-001',
    patient_id: 'PAT-001245',
    staff_id: 'STF-003',
    name: 'Dr. Amit Trivedi',
    role: 'SPECIALIST_CONSULTANT',
    specialty: 'Pulmonology',
    phone: '+91 98260 77889',
    avatar_url: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200',
    assigned_at: '2026-10-19T08:00:00Z',
    valid_till: 'Valid till Discharge',
    is_primary: false,
    permissions: {
      can_view_records: true,
      can_add_clinical_notes: true,
      can_record_vitals: false,
      can_administer_medications: false,
      can_add_orders: true,
    },
  },
  {
    id: 'CTM-104',
    admission_id: 'ADM-2026-001',
    patient_id: 'PAT-001245',
    staff_id: 'STF-004',
    name: 'Sunita Roy',
    role: 'DIETITIAN',
    specialty: 'Clinical Nutrition',
    phone: '+91 98260 99001',
    avatar_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200',
    assigned_at: '2026-10-18T14:00:00Z',
    valid_till: 'Valid till Discharge',
    is_primary: false,
    permissions: {
      can_view_records: true,
      can_add_clinical_notes: true,
      can_record_vitals: false,
      can_administer_medications: false,
      can_add_orders: false,
    },
  },
];

export const MOCK_CARE_TEAM_INSTRUCTIONS: CareTeamInstructionItem[] = [
  {
    id: 'INS-001',
    admission_id: 'ADM-2026-001',
    patient_id: 'PAT-001245',
    title: 'Peak Flow Spirometry & Nebulization',
    category: 'STAT_ORDER',
    priority: 'HIGH',
    instruction_text: 'Administer Duolin + Budecort nebulization TDS. Measure and log Peak Expiratory Flow Rate (PEFR) before each nebulization session.',
    assigned_to_role: 'Sister Priya Singh (Inpatient Nurse)',
    created_by_doctor: 'Dr. Mohammed Kaif',
    created_at: '2026-10-21T09:00:00Z',
    status: 'EXECUTED',
    executed_by: 'Sister Priya Singh',
    executed_at: '2026-10-21T10:15:00Z',
  },
  {
    id: 'INS-002',
    admission_id: 'ADM-2026-001',
    patient_id: 'PAT-001245',
    title: 'SpO2 & Respiratory Rate Monitoring',
    category: 'VITALS_MONITORING',
    priority: 'HIGH',
    instruction_text: 'Record continuous pulse oximetry. Maintain SpO2 above 95% on room air. Notify attending doctor if saturation drops below 94%.',
    assigned_to_role: 'Duty Nursing Staff',
    created_by_doctor: 'Dr. Mohammed Kaif',
    created_at: '2026-10-22T08:15:00Z',
    status: 'PENDING',
  },
  {
    id: 'INS-003',
    admission_id: 'ADM-2026-001',
    patient_id: 'PAT-001245',
    title: 'Soft Anti-Reflux Diet',
    category: 'DIET',
    priority: 'MEDIUM',
    instruction_text: 'High-protein soft diet, non-spicy, small frequent meals. Avoid cold water and citrus juices to prevent bronchospasm trigger.',
    assigned_to_role: 'Sunita Roy (Dietitian)',
    created_by_doctor: 'Dr. Mohammed Kaif',
    created_at: '2026-10-21T11:00:00Z',
    status: 'EXECUTED',
    executed_by: 'Sunita Roy',
    executed_at: '2026-10-21T12:30:00Z',
  },
  {
    id: 'INS-004',
    admission_id: 'ADM-2026-001',
    patient_id: 'PAT-001245',
    title: 'Incentive Spirometry Coaching',
    category: 'NURSING_CARE',
    priority: 'ROUTINE',
    instruction_text: 'Encourage incentive spirometry 10 breaths every 2 hours while awake. Demonstrate proper diaphragmatic breathing.',
    assigned_to_role: 'Rohan Mehra (Physiotherapist)',
    created_by_doctor: 'Dr. Mohammed Kaif',
    created_at: '2026-10-22T08:30:00Z',
    status: 'PENDING',
  },
];

export interface ClinicalProcedureItem {
  id: string;
  patient_id: string;
  patient_name: string;
  procedure_name: string;
  category: 'DIAGNOSTIC' | 'THERAPEUTIC' | 'MINOR_OT' | 'EMERGENCY';
  date: string;
  time: string;
  performed_by: string;
  facility_name: string;
  anesthesia_type: 'LOCAL' | 'TOPICAL' | 'CONSCIOUS_SEDATION' | 'NONE';
  indication: string;
  findings: string;
  complications: string;
  post_procedure_care: string;
  status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
  fee: number;
}

export interface SurgeryRecordItem {
  id: string;
  admission_id?: string;
  patient_id: string;
  patient_name: string;
  surgery_name: string;
  ot_room: string;
  facility_name: string;
  surgery_date: string;
  start_time: string;
  end_time: string;
  lead_surgeon: string;
  assistant_surgeon?: string;
  anesthesiologist: string;
  anesthesia_type: 'GENERAL' | 'SPINAL' | 'EPIDURAL' | 'REGIONAL_BLOCK' | 'LOCAL';
  pre_op_diagnosis: string;
  post_op_diagnosis: string;
  operative_findings: string;
  implants_used: string[];
  blood_loss_ml: number;
  post_op_destination: 'ICU' | 'HDU' | 'RECOVERY_ROOM' | 'WARD';
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED';
}

export interface DischargeSummaryItem {
  id: string;
  admission_id: string;
  patient_id: string;
  patient_name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  admission_date: string;
  discharge_date: string;
  admitting_diagnosis: string;
  final_diagnosis: string;
  hospital_course_summary: string;
  condition_at_discharge: 'RECOVERED' | 'IMPROVED' | 'STABLE';
  vitals_at_discharge: {
    bp: string;
    pulse: number;
    temp: string;
    spo2: number;
    rr: number;
  };
  discharge_medications: {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions: string;
  }[];
  dietary_advice: string;
  activity_restrictions: string;
  urgent_warning_signs: string[];
  follow_up_date: string;
  follow_up_physician: string;
  signing_doctor: string;
  digital_signature_seal: string;
}

export const MOCK_PROCEDURES: ClinicalProcedureItem[] = [
  {
    id: 'PRC-2026-101',
    patient_id: 'PAT-001245',
    patient_name: 'Priya Sharma',
    procedure_name: 'Therapeutic Thoracentesis (Pleural Tap)',
    category: 'THERAPEUTIC',
    date: '2026-10-19',
    time: '11:30 AM',
    performed_by: 'Dr. Mohammed Kaif',
    facility_name: 'City Care Hospital',
    anesthesia_type: 'LOCAL',
    indication: 'Left-sided moderate pleural effusion causing exertional dyspnea',
    findings: '450 mL of straw-colored clear pleural fluid aspirated under aseptic ultrasound guidance. No hemothorax.',
    complications: 'Nil. Post-procedure chest X-ray showed good lung re-expansion.',
    post_procedure_care: 'Monitor SpO2 Q2H for 6 hours. Bed rest for 4 hours. Fluid sent for cytology, biochemistry, and AFB culture.',
    status: 'COMPLETED',
    fee: 3500,
  },
  {
    id: 'PRC-2026-102',
    patient_id: 'PAT-001246',
    patient_name: 'Rahul Verma',
    procedure_name: 'Central Venous Catheterization (Internal Jugular)',
    category: 'MINOR_OT',
    date: '2026-10-20',
    time: '03:15 PM',
    performed_by: 'Dr. Mohammed Kaif',
    facility_name: 'City Care Hospital (ICU)',
    anesthesia_type: 'LOCAL',
    indication: 'Requirement for continuous central hemodynamic monitoring & IV vasoactive infusions',
    findings: 'Triple-lumen 7 Fr catheter placed in right internal jugular vein under real-time ultrasound guidance.',
    complications: 'Nil. Flush and blood return brisk from all 3 lumens. Good dressing applied.',
    post_procedure_care: 'CXR confirmation obtained. Sterile dressing protocol every 48 hours.',
    status: 'COMPLETED',
    fee: 4500,
  },
];

export const MOCK_SURGERIES: SurgeryRecordItem[] = [
  {
    id: 'SRG-2026-201',
    admission_id: 'ADM-2026-002',
    patient_id: 'PAT-001246',
    patient_name: 'Rahul Verma',
    surgery_name: 'Coronary Angiography ± PTCA Stenting',
    ot_room: 'Cath Lab 01',
    facility_name: 'City Care Hospital',
    surgery_date: '2026-10-21',
    start_time: '10:00 AM',
    end_time: '11:45 AM',
    lead_surgeon: 'Dr. Mohammed Kaif',
    assistant_surgeon: 'Dr. Neha Patel',
    anesthesiologist: 'Dr. Amit Trivedi',
    anesthesia_type: 'LOCAL',
    pre_op_diagnosis: 'Unstable Angina / Hypertensive Heart Disease',
    post_op_diagnosis: 'Single Vessel CAD (90% LAD stenosis), Successful DES Stenting',
    operative_findings: 'Right radial approach. Selective cannulation of LCA showed 90% discrete eccentric stenosis in mid-LAD. Deployed 3.0 x 24mm Drug Eluting Stent with excellent TIMI III flow.',
    implants_used: ['Xience Sierra Everolimus DES 3.0 x 24mm (Lot: 994201)'],
    blood_loss_ml: 20,
    post_op_destination: 'HDU',
    status: 'COMPLETED',
  },
];

export const MOCK_DISCHARGE_SUMMARIES: DischargeSummaryItem[] = [
  {
    id: 'DSC-2026-301',
    admission_id: 'ADM-2026-003',
    patient_id: 'PAT-001247',
    patient_name: 'Ananya Sen',
    age: 29,
    gender: 'Female',
    admission_date: '2026-10-14T11:00:00Z',
    discharge_date: '2026-10-18T16:00:00Z',
    admitting_diagnosis: 'Acute Pyelonephritis / Severe UTI with Fever',
    final_diagnosis: 'Acute Uncomplicated Pyelonephritis (E. coli sensitive to Cephalosporins) - Resolved',
    hospital_course_summary: '29-year-old female admitted with high-grade spiking fevers, right flank pain, and dysuria. Urine culture grew E. coli > 10^5 CFU/mL. Started on IV Ceftriaxone 1g BD with antipyretics and IV hydration. Patient became afebrile after 48 hours. Repeated inflammatory markers showed complete normalization of WBC and CRP. Discharged in stable condition on oral switch.',
    condition_at_discharge: 'RECOVERED',
    vitals_at_discharge: {
      bp: '118/76',
      pulse: 72,
      temp: '98.2°F',
      spo2: 99,
      rr: 14,
    },
    discharge_medications: [
      {
        name: 'Cefixime 200mg',
        dosage: '200mg',
        frequency: '1-0-1 (Twice daily)',
        duration: '5 Days',
        instructions: 'Take after meals. Complete full course.',
      },
      {
        name: 'Paracetamol 650mg',
        dosage: '650mg',
        frequency: 'SOS (As needed)',
        duration: '3 Days',
        instructions: 'Take only if temperature exceeds 99.5°F or body pain.',
      },
    ],
    dietary_advice: 'High fluid intake (minimum 2.5 - 3 liters water/day). Avoid excess caffeine and carbonated drinks.',
    activity_restrictions: 'Normal daily activities permitted. Avoid heavy physical lifting for 5 days.',
    urgent_warning_signs: [
      'Recurrence of fever > 100°F or severe chills/rigors',
      'Persistent severe loin/flank pain or vomiting',
      'Blood in urine (hematuria)',
    ],
    follow_up_date: '2026-10-25',
    follow_up_physician: 'Dr. Mohammed Kaif (OPD Room 4)',
    signing_doctor: 'Dr. Mohammed Kaif (MBBS, MD)',
    digital_signature_seal: 'SHA-256: 7b2c99a0...kaif_sealed_20261018',
  },
];

// --- BATCH 15 & 16: Professional Fees, Earnings & Settlements Data ---
export interface ProfessionalFeeEntry {
  id: string;
  encounter_id: string;
  encounter_type: 'OPD_CONSULTATION' | 'INPATIENT_ROUND' | 'PROCEDURE' | 'SURGERY' | 'TELECONSULTATION';
  patient_id: string;
  patient_name: string;
  date: string;
  gross_fee: number;
  tds_deduction: number;
  platform_fee: number;
  net_fee: number;
  settlement_status: 'SETTLED' | 'PENDING' | 'PROCESSING';
  settlement_id?: string;
}

export interface SettlementBatchItem {
  id: string;
  settlement_number: string;
  payout_period: string;
  gross_amount: number;
  tds_deductions: number;
  platform_deductions: number;
  net_payout: number;
  status: 'PAID' | 'PROCESSING' | 'PENDING';
  utr_number?: string;
  bank_name: string;
  bank_account_masked: string;
  transferred_at?: string;
  transactions_count: number;
  items: Array<{
    id: string;
    patient_name: string;
    type: string;
    date: string;
    amount: number;
  }>;
}

export interface PhysicianBankDetails {
  account_holder_name: string;
  bank_name: string;
  account_number_masked: string;
  ifsc_code: string;
  branch: string;
  is_verified: boolean;
  pan_number: string;
  gstin?: string;
}

export const MOCK_LEDGER_ENTRIES: ProfessionalFeeEntry[] = [
  {
    id: 'FEE-101',
    encounter_id: 'OPD-2026-1029',
    encounter_type: 'OPD_CONSULTATION',
    patient_id: 'PAT-001245',
    patient_name: 'Priya Sharma',
    date: '2026-10-18',
    gross_fee: 800,
    tds_deduction: 80,
    platform_fee: 40,
    net_fee: 680,
    settlement_status: 'SETTLED',
    settlement_id: 'SET-2026-101',
  },
  {
    id: 'FEE-102',
    encounter_id: 'PRC-2026-101',
    encounter_type: 'PROCEDURE',
    patient_id: 'PAT-001245',
    patient_name: 'Priya Sharma',
    date: '2026-10-19',
    gross_fee: 3500,
    tds_deduction: 350,
    platform_fee: 175,
    net_fee: 2975,
    settlement_status: 'SETTLED',
    settlement_id: 'SET-2026-101',
  },
  {
    id: 'FEE-103',
    encounter_id: 'SRG-2026-201',
    encounter_type: 'SURGERY',
    patient_id: 'PAT-001246',
    patient_name: 'Rahul Verma',
    date: '2026-10-21',
    gross_fee: 25000,
    tds_deduction: 2500,
    platform_fee: 1250,
    net_fee: 21250,
    settlement_status: 'PROCESSING',
    settlement_id: 'SET-2026-102',
  },
  {
    id: 'FEE-104',
    encounter_id: 'RND-2026-101',
    encounter_type: 'INPATIENT_ROUND',
    patient_id: 'PAT-001245',
    patient_name: 'Priya Sharma',
    date: '2026-10-21',
    gross_fee: 1200,
    tds_deduction: 120,
    platform_fee: 60,
    net_fee: 1020,
    settlement_status: 'PENDING',
  },
  {
    id: 'FEE-105',
    encounter_id: 'TC-2026-101',
    encounter_type: 'TELECONSULTATION',
    patient_id: 'PAT-001890',
    patient_name: 'Rajesh Gupta',
    date: '2026-10-22',
    gross_fee: 600,
    tds_deduction: 60,
    platform_fee: 30,
    net_fee: 510,
    settlement_status: 'PENDING',
  },
];

export const MOCK_SETTLEMENTS: SettlementBatchItem[] = [
  {
    id: 'SET-2026-101',
    settlement_number: 'STL-994101',
    payout_period: '01 Oct 2026 - 15 Oct 2026',
    gross_amount: 45000,
    tds_deductions: 4500,
    platform_deductions: 2250,
    net_payout: 38250,
    status: 'PAID',
    utr_number: 'HDFC000992817412',
    bank_name: 'HDFC Bank Ltd',
    bank_account_masked: '•••• •••• •••• 4012',
    transferred_at: '2026-10-16T14:30:00Z',
    transactions_count: 14,
    items: [
      { id: 'tx_01', patient_name: 'Priya Sharma', type: 'OPD Consultation', date: '02 Oct 2026', amount: 800 },
      { id: 'tx_02', patient_name: 'Rahul Mehta', type: 'Teleconsultation', date: '04 Oct 2026', amount: 600 },
      { id: 'tx_03', patient_name: 'Amit Verma', type: 'Clinical Procedure', date: '08 Oct 2026', amount: 3500 },
      { id: 'tx_04', patient_name: 'Suresh Kumar', type: 'Major Surgery', date: '12 Oct 2026', amount: 20000 },
    ],
  },
  {
    id: 'SET-2026-102',
    settlement_number: 'STL-994102',
    payout_period: '16 Oct 2026 - 31 Oct 2026',
    gross_amount: 32500,
    tds_deductions: 3250,
    platform_deductions: 1625,
    net_payout: 27625,
    status: 'PROCESSING',
    bank_name: 'HDFC Bank Ltd',
    bank_account_masked: '•••• •••• •••• 4012',
    transactions_count: 8,
    items: [
      { id: 'tx_05', patient_name: 'Rahul Verma', type: 'Coronary Stenting Surgery', date: '21 Oct 2026', amount: 25000 },
      { id: 'tx_06', patient_name: 'Ananya Sen', type: 'Inpatient Round', date: '18 Oct 2026', amount: 1200 },
    ],
  },
];

export const MOCK_BANK_DETAILS: PhysicianBankDetails = {
  account_holder_name: 'Dr. Mohammed Kaif',
  bank_name: 'HDFC Bank Ltd',
  account_number_masked: '50100294814012',
  ifsc_code: 'HDFC0001234',
  branch: 'Indiranagar Main Branch, Bangalore',
  is_verified: true,
  pan_number: 'ABCDE1234F',
  gstin: '29ABCDE1234F1Z5',
};

// ==========================================
// BATCH 11: AI DOCUMENT ASSISTANT MOCK DATA
// ==========================================
export interface ExtractedMedication {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  confidence: number;
}

export interface ExtractedVital {
  vital: string;
  value: string;
  unit: string;
  confidence: number;
}

export interface AIExtractionResult {
  extractionId: string;
  documentId: string;
  documentName: string;
  documentType: string;
  confidenceScore: number;
  extractedAt: string;
  summary: string;
  diagnoses: string[];
  vitals: ExtractedVital[];
  medications: ExtractedMedication[];
  investigations: string[];
  clinicalObservations: string[];
  disclaimer: string;
}

export const MOCK_AI_EXTRACTION: AIExtractionResult = {
  extractionId: 'EXT-AI-2026-9081',
  documentId: 'DOC-LAB-102',
  documentName: 'Discharge_Summary_Fortis_Cardiology.pdf',
  documentType: 'DISCHARGE_SUMMARY',
  confidenceScore: 0.94,
  extractedAt: '2026-10-22T08:30:00Z',
  summary: '58-year-old male admitted with Non-ST Elevation Myocardial Infarction. Successfully underwent PCI to LAD with 1 DES. Post-procedure hemodynamic stability achieved. Advised dual antiplatelet therapy and lifestyle modifications.',
  diagnoses: [
    'Coronary Artery Disease - Acute NSTEMI (ICD-10 I21.4)',
    'Essential Hypertension (ICD-10 I10)',
    'Type 2 Diabetes Mellitus without complications (ICD-10 E11.9)',
  ],
  vitals: [
    { vital: 'Blood Pressure', value: '124/82', unit: 'mmHg', confidence: 0.98 },
    { vital: 'Heart Rate', value: '72', unit: 'bpm', confidence: 0.96 },
    { vital: 'SpO2', value: '98', unit: '%', confidence: 0.99 },
    { vital: 'Body Temperature', value: '98.4', unit: '°F', confidence: 0.95 },
    { vital: 'Random Blood Sugar', value: '138', unit: 'mg/dL', confidence: 0.92 },
  ],
  medications: [
    { name: 'Tab Ticagrelor', dosage: '90 mg', frequency: '1-0-1 (BID)', duration: '12 months', confidence: 0.96 },
    { name: 'Tab Ecosprin', dosage: '75 mg', frequency: '0-1-0 (After lunch)', duration: 'Indefinite', confidence: 0.97 },
    { name: 'Tab Rosuvastatin', dosage: '40 mg', frequency: '0-0-1 (Night)', duration: 'Ongoing', confidence: 0.95 },
    { name: 'Tab Metoprolol Succinate XL', dosage: '25 mg', frequency: '1-0-0 (Morning)', duration: 'Ongoing', confidence: 0.91 },
    { name: 'Tab Telmisartan', dosage: '40 mg', frequency: '1-0-0 (Morning)', duration: 'Ongoing', confidence: 0.94 },
  ],
  investigations: [
    'Coronary Angiogram: 90% stenosis in mid-LAD, LCx minor plaquing',
    '2D Echocardiogram: LVEF 50%, regional wall motion abnormality in anterior wall',
    'Serum Creatinine: 1.0 mg/dL (Normal)',
  ],
  clinicalObservations: [
    'Puncture site femoral sheath removed without hematoma',
    'No active chest pain or dyspnea on minimal exertion',
    'Discharge status: Hemodynamically stable',
  ],
  disclaimer: 'AI Document Assistance is non-diagnostic. Clinical review and verification by the attending physician is legally required before committing to the patient electronic health record.',
};

// ==========================================
// BATCH 17 & 18: MARKETPLACE SERVICES & ASSIGNMENTS
// ==========================================
export interface MarketplaceService {
  id: string;
  title: string;
  category: 'TELECONSULT' | 'ON_CALL_EMERGENCY' | 'SECOND_OPINION' | 'HOME_VISIT_SUPERVISION' | 'SURGICAL_ASSIST';
  description: string;
  compensation_range: string;
  base_rate_inr: number;
  rate_type: 'PER_SESSION' | 'HOURLY' | 'PER_PROCEDURE';
  eligibility_specialties: string[];
  min_experience_years: number;
  is_enrolled: boolean;
  enrollment_status?: 'PENDING_REVIEW' | 'ACTIVE' | 'PAUSED' | 'REJECTED';
  active_assignments_count?: number;
  rating?: number;
  badge?: string;
}

export interface ServiceParticipation {
  id: string;
  service_id: string;
  service_title: string;
  enrolled_date: string;
  is_available: boolean;
  custom_fee_inr: number;
  available_slots: string;
  auto_accept: boolean;
  rating: number;
  completed_assignments: number;
  total_earned_inr: number;
}

export interface MarketplaceAssignment {
  id: string;
  service_id: string;
  service_name: string;
  patient_id: string;
  patient_name: string;
  patient_age: number;
  patient_gender: string;
  patient_location: string;
  urgency: 'HIGH' | 'EMERGENCY' | 'STANDARD' | 'ROUTINE';
  chief_complaint: string;
  match_score: number;
  remuneration_inr: number;
  sla_minutes_remaining: number;
  status: 'OFFERED' | 'ACCEPTED' | 'IN_PROGRESS' | 'COMPLETED' | 'DECLINED' | 'EXPIRED';
  channel: 'VIDEO' | 'IN_PERSON' | 'ASYNC_OPINION';
  created_at: string;
  milestones?: { title: string; done: boolean; timestamp?: string }[];
}

export const MOCK_MARKETPLACE_SERVICES: MarketplaceService[] = [
  {
    id: 'SRV-TC-01',
    title: 'HanuONE Priority Teleconsultation',
    category: 'TELECONSULT',
    description: 'Provide on-demand 15-minute high-definition video consultations to pre-triaged acute care patients across the national network.',
    compensation_range: '₹800 – ₹1,200 per session',
    base_rate_inr: 950,
    rate_type: 'PER_SESSION',
    eligibility_specialties: ['General Medicine', 'Cardiology', 'Pulmonology', 'Pediatrics'],
    min_experience_years: 3,
    is_enrolled: true,
    enrollment_status: 'ACTIVE',
    active_assignments_count: 2,
    rating: 4.9,
    badge: 'High Demand',
  },
  {
    id: 'SRV-EM-02',
    title: 'Hospital Emergency On-Call Duty',
    category: 'ON_CALL_EMERGENCY',
    description: 'Serve as dedicated tier-1 emergency telephone/video consultant during night shifts and holiday periods for partner community health centers.',
    compensation_range: '₹3,500 – ₹5,000 per 4hr block',
    base_rate_inr: 4000,
    rate_type: 'HOURLY',
    eligibility_specialties: ['Cardiology', 'Internal Medicine', 'Emergency Medicine'],
    min_experience_years: 5,
    is_enrolled: true,
    enrollment_status: 'ACTIVE',
    active_assignments_count: 1,
    rating: 4.8,
    badge: 'Premium Rate',
  },
  {
    id: 'SRV-SO-03',
    title: 'Complex Case Second Opinion',
    category: 'SECOND_OPINION',
    description: 'Provide comprehensive written secondary reviews on complex multi-vessel CAD, structural heart disease, and surgical triage within 24 hours.',
    compensation_range: '₹2,500 – ₹4,000 per review',
    base_rate_inr: 3000,
    rate_type: 'PER_SESSION',
    eligibility_specialties: ['Cardiology', 'Cardiothoracic Surgery', 'Oncology'],
    min_experience_years: 7,
    is_enrolled: false,
    rating: 5.0,
    badge: 'Super-Specialist',
  },
  {
    id: 'SRV-HV-04',
    title: 'Home Nurse Care Tele-Supervision',
    category: 'HOME_VISIT_SUPERVISION',
    description: 'Remote sign-off and live triage during nursing home visits for bedridden chronic care patients requiring catheterization or wound care.',
    compensation_range: '₹600 – ₹900 per review',
    base_rate_inr: 750,
    rate_type: 'PER_SESSION',
    eligibility_specialties: ['General Medicine', 'Geriatrics', 'Palliative Care'],
    min_experience_years: 2,
    is_enrolled: false,
  },
];

export const MOCK_MY_PARTICIPATIONS: ServiceParticipation[] = [
  {
    id: 'PART-01',
    service_id: 'SRV-TC-01',
    service_title: 'HanuONE Priority Teleconsultation',
    enrolled_date: '15 Aug 2026',
    is_available: true,
    custom_fee_inr: 1000,
    available_slots: 'Mon–Sat: 06:00 PM – 09:00 PM',
    auto_accept: false,
    rating: 4.9,
    completed_assignments: 48,
    total_earned_inr: 48000,
  },
  {
    id: 'PART-02',
    service_id: 'SRV-EM-02',
    service_title: 'Hospital Emergency On-Call Duty',
    enrolled_date: '01 Sep 2026',
    is_available: true,
    custom_fee_inr: 4500,
    available_slots: 'Weekend Nights: 10:00 PM – 06:00 AM',
    auto_accept: true,
    rating: 4.8,
    completed_assignments: 8,
    total_earned_inr: 36000,
  },
];

export const MOCK_ASSIGNMENTS: MarketplaceAssignment[] = [
  {
    id: 'ASG-2026-901',
    service_id: 'SRV-TC-01',
    service_name: 'HanuONE Priority Teleconsultation',
    patient_id: 'PAT-8812',
    patient_name: 'Sunita Sharma',
    patient_age: 52,
    patient_gender: 'Female',
    patient_location: 'Indiranagar, Bangalore (4.2 km)',
    urgency: 'HIGH',
    chief_complaint: 'Sudden onset chest tightness radiating to left shoulder with diaphoresis for 45 minutes.',
    match_score: 98,
    remuneration_inr: 1200,
    sla_minutes_remaining: 12,
    status: 'OFFERED',
    channel: 'VIDEO',
    created_at: '2026-10-22T10:35:00Z',
    milestones: [
      { title: 'Triage Intake Form Completed', done: true, timestamp: '10:32 AM' },
      { title: 'Pre-consult ECG Uploaded', done: true, timestamp: '10:34 AM' },
      { title: 'Doctor Connect & Consultation', done: false },
      { title: 'Clinical Prescription & Advice Sign-off', done: false },
    ],
  },
  {
    id: 'ASG-2026-902',
    service_id: 'SRV-EM-02',
    service_name: 'Hospital Emergency On-Call Duty',
    patient_id: 'PAT-7740',
    patient_name: 'Karan Malhotra',
    patient_age: 64,
    patient_gender: 'Male',
    patient_location: 'Apollo Clinic Hub - Whitefield',
    urgency: 'EMERGENCY',
    chief_complaint: 'Wide complex tachycardia at 165 bpm with hypotension (86/55 mmHg). Immediate guidance needed.',
    match_score: 99,
    remuneration_inr: 2500,
    sla_minutes_remaining: 5,
    status: 'OFFERED',
    channel: 'VIDEO',
    created_at: '2026-10-22T10:40:00Z',
    milestones: [
      { title: 'Emergency Room Alarm Triggered', done: true, timestamp: '10:38 AM' },
      { title: 'Live 12-lead Telemetry Stream Active', done: true, timestamp: '10:39 AM' },
      { title: 'Direct Attending Physician Video Bridge', done: false },
      { title: 'Resuscitation Protocol Order Entry', done: false },
    ],
  },
  {
    id: 'ASG-2026-890',
    service_id: 'SRV-TC-01',
    service_name: 'HanuONE Priority Teleconsultation',
    patient_id: 'PAT-6612',
    patient_name: 'Vivek Oberoi',
    patient_age: 44,
    patient_gender: 'Male',
    patient_location: 'Koramangala, Bangalore',
    urgency: 'STANDARD',
    chief_complaint: 'Routine follow-up for post-stenting dual antiplatelet medication adjustment.',
    match_score: 94,
    remuneration_inr: 950,
    sla_minutes_remaining: 0,
    status: 'ACCEPTED',
    channel: 'VIDEO',
    created_at: '2026-10-22T09:15:00Z',
    milestones: [
      { title: 'Intake Completed', done: true, timestamp: '09:10 AM' },
      { title: 'Accepted by Dr. Kaif', done: true, timestamp: '09:18 AM' },
      { title: 'Video Call in Waiting Room', done: true, timestamp: '09:20 AM' },
      { title: 'Prescription & Summary Generation', done: false },
    ],
  },
  {
    id: 'ASG-2026-880',
    service_id: 'SRV-SO-03',
    service_name: 'Complex Case Second Opinion',
    patient_id: 'PAT-5531',
    patient_name: 'Devika Rani',
    patient_age: 69,
    patient_gender: 'Female',
    patient_location: 'Hyderabad, Telangana',
    urgency: 'ROUTINE',
    chief_complaint: 'Review of surgical eligibility between CABG vs multi-vessel PCI with high SYNTAX score.',
    match_score: 95,
    remuneration_inr: 3500,
    sla_minutes_remaining: 0,
    status: 'COMPLETED',
    channel: 'ASYNC_OPINION',
    created_at: '2026-10-21T14:00:00Z',
    milestones: [
      { title: 'DICOM Angiogram Uploaded', done: true, timestamp: 'Yesterday 02:00 PM' },
      { title: 'Detailed Operative Review Drafted', done: true, timestamp: 'Yesterday 06:15 PM' },
      { title: 'Signed Secondary Opinion Issued', done: true, timestamp: 'Yesterday 07:30 PM' },
      { title: 'Payment Credited to Ledger', done: true, timestamp: 'Yesterday 08:00 PM' },
    ],
  },
];



