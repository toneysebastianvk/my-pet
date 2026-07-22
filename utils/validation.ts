export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const PASSWORD_MIN_LENGTH = 8;

export function isValidEmail(value: string): boolean {
  return EMAIL_REGEX.test(value.trim());
}

export function isValidPassword(value: string): boolean {
  return value.length >= PASSWORD_MIN_LENGTH;
}

export function validateEmail(value: string): string | null {
  const trimmed = value.trim();

  if (!trimmed) {
    return "Email is required.";
  }

  if (!isValidEmail(trimmed)) {
    return "Enter a valid email address.";
  }

  return null;
}

export function validatePassword(value: string): string | null {
  if (!value) {
    return "Password is required.";
  }

  if (!isValidPassword(value)) {
    return `Password must be at least ${PASSWORD_MIN_LENGTH} characters.`;
  }

  return null;
}

export function validateConfirmPassword(
  password: string,
  confirmPassword: string,
): string | null {
  if (!confirmPassword) {
    return "Confirm password is required.";
  }

  if (confirmPassword !== password) {
    return "Passwords do not match.";
  }

  return null;
}

export const AGE_GROUPS = [
  "Under 18",
  "18–24",
  "25–34",
  "35–44",
  "45–54",
  "55+",
] as const;

export type AgeGroup = (typeof AGE_GROUPS)[number];

export function isValidAgeGroup(value: string): value is AgeGroup {
  return (AGE_GROUPS as readonly string[]).includes(value);
}

export function validateAgeGroup(value: string): string | null {
  if (!value) {
    return "Age group is required.";
  }

  if (!isValidAgeGroup(value)) {
    return "Select a valid age group.";
  }

  return null;
}

/** Allows optional leading +, spaces, dashes, and parentheses around digits. */
export const PHONE_REGEX = /^\+?[\d\s()-]+$/;

export const PHONE_MIN_DIGITS = 10;
export const PHONE_MAX_DIGITS = 15;

export function getPhoneDigits(value: string): string {
  return value.replace(/\D/g, "");
}

export function isValidPhone(value: string): boolean {
  const trimmed = value.trim();

  if (!PHONE_REGEX.test(trimmed)) {
    return false;
  }

  const digits = getPhoneDigits(trimmed);
  return (
    digits.length >= PHONE_MIN_DIGITS && digits.length <= PHONE_MAX_DIGITS
  );
}

export function validatePhone(value: string): string | null {
  const trimmed = value.trim();

  if (!trimmed) {
    return "Phone number is required.";
  }

  if (!isValidPhone(trimmed)) {
    return "Enter a valid phone number.";
  }

  return null;
}
