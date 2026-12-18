export type RegisterStep = 1 | 2 | 3 | 4;

export interface RegisterFormState {
  firstName: string;
  lastName: string;
  mobile: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface PasswordRulesState {
  length: boolean;
  upper: boolean;
  number: boolean;
  special: boolean;
}
