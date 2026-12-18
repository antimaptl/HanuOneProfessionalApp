/**
 * Validation utilities for HanuOne Professional App
 * Production-ready mobile and email validation and formatting helpers
 */

// Regular expression for validating standard email addresses
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// Indian mobile regex: 10 digits starting with 6, 7, 8, or 9
const MOBILE_REGEX = /^[6-9]\d{9}$/;

/**
 * Strips all non-digit characters and removes country code (+91 or 91) if prepended.
 * Returns a clean digit string (up to 10 digits).
 */
export const cleanMobile = (input: string): string => {
  if (!input) return '';
  let digits = input.replace(/\D/g, '');
  // If user entered +91 or 91 followed by 10 digits
  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  return digits.slice(0, 10);
};

/**
 * Checks whether a given string is a valid 10-digit mobile number.
 */
export const isValidMobile = (mobile: string): boolean => {
  const cleaned = cleanMobile(mobile);
  return MOBILE_REGEX.test(cleaned);
};

/**
 * Formats a 10-digit mobile number into 'XXXXX XXXXX' format for display.
 */
export const formatMobile = (mobile: string): string => {
  const cleaned = cleanMobile(mobile);
  if (cleaned.length <= 5) return cleaned;
  return `${cleaned.slice(0, 5)} ${cleaned.slice(5, 10)}`;
};

/**
 * Checks whether a given string is a valid email address.
 */
export const isValidEmail = (email: string): boolean => {
  if (!email) return false;
  const trimmed = email.trim().toLowerCase();
  return EMAIL_REGEX.test(trimmed);
};

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Validates an email string and returns validation status and helpful error message.
 */
export const validateEmail = (email: string, required: boolean = true): ValidationResult => {
  const trimmed = email.trim();
  if (!trimmed) {
    if (!required) return { isValid: true };
    return { isValid: false, error: 'Email address is required.' };
  }
  if (!isValidEmail(trimmed)) {
    return { isValid: false, error: 'Please enter a valid email address (e.g. doctor@hanuone.com).' };
  }
  return { isValid: true };
};

/**
 * Validates a mobile number and returns validation status and helpful error message.
 */
export const validateMobile = (mobile: string, required: boolean = true): ValidationResult => {
  const cleaned = cleanMobile(mobile);
  if (!cleaned) {
    if (!required) return { isValid: true };
    return { isValid: false, error: 'Mobile number is required.' };
  }
  if (cleaned.length < 10) {
    return { isValid: false, error: 'Mobile number must be 10 digits.' };
  }
  if (!isValidMobile(cleaned)) {
    return { isValid: false, error: 'Mobile number must start with 6, 7, 8, or 9.' };
  }
  return { isValid: true };
};

export type IdentifierType = 'email' | 'mobile' | 'empty' | 'invalid';

export interface IdentifierValidationResult {
  isValid: boolean;
  type: IdentifierType;
  cleanedValue: string;
  error?: string;
}

/**
 * Universal helper for screens that accept either a Mobile Number or Email (such as Login).
 * Automatically detects whether the input looks like an email or phone and validates accordingly.
 */
export const validateIdentifier = (input: string): IdentifierValidationResult => {
  const trimmed = input.trim();
  if (!trimmed) {
    return {
      isValid: false,
      type: 'empty',
      cleanedValue: '',
      error: 'Please enter your mobile number or email address.',
    };
  }

  // If input contains '@', treat as email
  if (trimmed.includes('@')) {
    const emailResult = validateEmail(trimmed, true);
    return {
      isValid: emailResult.isValid,
      type: 'email',
      cleanedValue: trimmed.toLowerCase(),
      error: emailResult.error,
    };
  }

  // If input contains only digits or looks like a phone number
  const cleanedDigits = cleanMobile(trimmed);
  if (/^[\d+\s-]+$/.test(trimmed)) {
    const mobileResult = validateMobile(cleanedDigits, true);
    return {
      isValid: mobileResult.isValid,
      type: 'mobile',
      cleanedValue: cleanedDigits,
      error: mobileResult.error,
    };
  }

  // Mixed invalid input
  return {
    isValid: false,
    type: 'invalid',
    cleanedValue: trimmed,
    error: 'Please enter a valid 10-digit mobile number or email address.',
  };
};

export const validation = {
  isValidEmail,
  isValidMobile,
  cleanMobile,
  formatMobile,
  validateEmail,
  validateMobile,
  validateIdentifier,
};

export default validation;
