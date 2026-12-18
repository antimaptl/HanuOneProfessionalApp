/**
 * Phone utilities for HanuOne Professional App
 */
export {
  cleanMobile,
  formatMobile,
  isValidMobile,
  validateMobile,
} from './validation';

import {
  cleanMobile,
  formatMobile,
  isValidMobile,
  validateMobile,
} from './validation';

export const phone = {
  clean: cleanMobile,
  format: formatMobile,
  isValid: isValidMobile,
  validate: validateMobile,
};

export default phone;
