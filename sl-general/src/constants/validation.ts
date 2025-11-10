/**
 * Validation constants
 * Constants for validation in the application
 */
export const VALIDATION = {

  /** Number of visible characters of the admin's email in the configuration responce */
  EMAIL_ADMIN_VISIBLE_CHARS: 3,

  /** Minimum length for a new password */
  NEW_PASSWORD_MIN_LENGTH: 8,

  /** Number of bytes used to generate a temporary password */
  TEMP_PASSWORD_BYTES: 6,

  /** Temporary password expiry time in milliseconds (1 hour) */
  TEMP_PASSWORD_EXPIRY_MS: 3600000,
} as const;
