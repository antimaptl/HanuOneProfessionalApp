export interface OnboardingFeatureCard {
  icon: string;
  label: string;
}

export interface OnboardingSlide {
  id: 'practice' | 'care' | 'growth';
  title: string;
  description: string;
  artwork: any;
  featureCards: OnboardingFeatureCard[];
}

export const ONBOARDING_SLIDES: OnboardingSlide[] = [
  {
    id: 'practice',
    title: 'Your Practice\nAll in One Place',
    description: 'Manage patients, consultations, admissions, and more — with HanuONE Doctor CRM.',
    artwork: require('../assets/images/onboarding/onboarding_1.png'),
    featureCards: [
      { icon: 'account-multiple', label: 'Patients' },
      { icon: 'clipboard-pulse-outline', label: 'OPD' },
      { icon: 'medical-bag', label: 'Admissions' },
      { icon: 'account-multiple-outline', label: 'Care Team' },
    ],
  },
  {
    id: 'care',
    title: 'Save Time\nFocus on Care',
    description: 'Smart tools, seamless workflows and secure access to patient records — anytime, anywhere.',
    artwork: require('../assets/images/onboarding/onboarding_2.png'),
    featureCards: [
      { icon: 'file-document-edit-outline', label: 'Clinical Notes' },
      { icon: 'file-document-outline', label: 'Documents' },
      { icon: 'clipboard-text-outline', label: 'Prescriptions' },
      { icon: 'auto-fix', label: 'AI Support' },
    ],
  },
  {
    id: 'growth',
    title: 'Grow Your Practice\nwith Confidence',
    description: 'Track your earnings, manage locations and schedules, and deliver better patient experiences.',
    artwork: require('../assets/images/onboarding/onboarding_3.jpg'),
    featureCards: [
      { icon: 'calendar-clock-outline', label: 'Schedules' },
      { icon: 'shield-map-outline', label: 'Locations' },
    ],
  },
];

export default ONBOARDING_SLIDES;
