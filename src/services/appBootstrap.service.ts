import storageService from './storage/storageService';

export interface BootstrapResult {
  destination: 'Onboarding' | 'Login' | 'Main';
}

export const bootstrapApp = async (): Promise<BootstrapResult> => {
  try {
    const token = await storageService.getAuthToken();
    if (token) {
      return { destination: 'Main' };
    }

    const onboardingCompleted = await storageService.isOnboardingCompleted();
    if (onboardingCompleted) {
      return { destination: 'Login' };
    }

    // Default for first-time launch
    return { destination: 'Onboarding' };
  } catch (error) {
    console.error('[bootstrapApp] Error checking bootstrap state:', error);
    return { destination: 'Onboarding' };
  }
};

export default bootstrapApp;
