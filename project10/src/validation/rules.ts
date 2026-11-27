export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_REGEX = /^\+?[0-9\s-]{10,15}$/;

// Custom rule: value must not be only spaces
export const notBlank = (value: string): true | string =>
  value.trim().length > 0 || 'Cannot be only spaces';

// Custom rule: date must be today or later
export const notInPast = (value: string): true | string => {
  if (!value) return true;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(value) >= today || 'Start date cannot be in the past';
};