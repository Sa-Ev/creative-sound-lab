import {env} from 'src/config/env';
import {Request} from 'express';

// Constants for logging
const USER_AGENT_MAX_LENGTH = 100;
const LOG_INDENT_SPACES = 2;

/**
 *Event types for audit logging
 */
export enum AuditEvent {
  // Successful actions
  ADMIN_REGISTERED = 'ADMIN_REGISTERED',
  ADMIN_LOGIN_SUCCESS = 'ADMIN_LOGIN_SUCCESS',
  PASSWORD_CHANGED = 'PASSWORD_CHANGED',
  PASSWORD_RESET_REQUESTED = 'PASSWORD_RESET_REQUESTED',
  PASSWORD_RESET_SUCCESS = 'PASSWORD_RESET_SUCCESS',
  EMAIL_TRANSPORT_CREATED = 'EMAIL_TRANSPORT_CREATED',
  EMAIL_SEND_ATTEMPT = 'EMAIL_SEND_ATTEMPT',
  EMAIL_CONNECTION_VERIFIED = 'EMAIL_CONNECTION_VERIFIED',
  EMAIL_SENT_SUCCESS = 'EMAIL_SENT_SUCCESS',
  ADMIN_DELETED = 'ADMIN_DELETED',
  ARTIST_CREATED = 'ARTIST_CREATED',
  ARTIST_UPDATED = 'ARTIST_UPDATED',
  ARTIST_DELETED = 'ARTIST_DELETED',
  SERVER_STARTED = 'SERVER_STARTED',

  // Failed attempts (suspicious activities)
  ADMIN_LOGIN_FAILED = 'ADMIN_LOGIN_FAILED',
  PASSWORD_CHANGE_FAILED = 'PASSWORD_CHANGE_FAILED',
  DUPLICATE_ADMIN_ATTEMPT = 'DUPLICATE_ADMIN_ATTEMPT',
  CORS_BLOCKED = 'CORS_BLOCKED',
  EMAIL_CONNECTION_ERROR = 'EMAIL_CONNECTION_ERROR',

  // System errors
  DATABASE_ERROR = 'DATABASE_ERROR',
  EMAIL_SEND_ERROR = 'EMAIL_SEND_ERROR',
  HASH_ERROR = 'HASH_ERROR',
  ARTIST_OPERATION_ERROR = 'ARTIST_OPERATION_ERROR',
  ARTIST_VALIDATION_ERROR = 'ARTIST_VALIDATION_ERROR',
}

/**
 * Log importance levels
 */
export enum LogLevel {
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
  SECURITY = 'SECURITY',
}

interface AuditLogData {
  event: AuditEvent;
  level: LogLevel;
  adminId?: number;
  email?: string;
  ip?: string;
  userAgent?: string;
  details?: Record<string, unknown>;
  error?: Error | unknown;
}

/**
 * Formats the log for output
 */
const formatLog = (data: AuditLogData): string => {
  const timestamp = new Date().toISOString();
  const {event, level, adminId, email, ip, userAgent, details, error} = data;

  const logObject: Record<string, unknown> = {
    timestamp,
    level,
    event,
  };

  if (adminId) {
    logObject.adminId = adminId;
  }
  if (email) {
    logObject.email = email;
  }
  if (ip) {
    logObject.ip = ip;
  }
  if (userAgent) {
    logObject.userAgent = userAgent.substring(0, USER_AGENT_MAX_LENGTH);
  }
  if (details) {
    logObject.details = details;
  }
  if (error) {
    logObject.error =
      error instanceof Error
        ? {
          message: error.message,
          stack: env.ENV_TYPE === 'dev' ? error.stack : undefined,
        }
        : error;
  }

  return JSON.stringify(logObject, null, LOG_INDENT_SPACES);
};

/**
 * Extracts IP address from request
 */
const getClientIp = (req: Request): string => {
  return (
    (req.headers['x-forwarded-for'] as string)?.split(',')[0] ||
    req.ip ||
    'unknown'
  );
};

/**
 * Main audit logging function
 */
export const auditLog = (
  event: AuditEvent,
  level: LogLevel,
  req?: Request,
  data?: {
    adminId?: number;
    email?: string;
    details?: Record<string, unknown>;
    error?: Error | unknown;
  },
): void => {
  const logData: AuditLogData = {
    event,
    level,
    adminId: data?.adminId,
    email: data?.email,
    ip: req ? getClientIp(req) : undefined,
    userAgent: req?.get('user-agent'),
    details: data?.details,
    error: data?.error,
  };

  const formattedLog = formatLog(logData);

  // Console output with colors (for dev)
  switch (level) {
    case LogLevel.INFO:
      // eslint-disable-next-line no-console
      console.log(`ℹ️ ${formattedLog}`);
      break;
    case LogLevel.WARN:
      // eslint-disable-next-line no-console
      console.warn(`⚠️ ${formattedLog}`);
      break;
    case LogLevel.ERROR:
      // eslint-disable-next-line no-console
      console.error(`❌ ${formattedLog}`);
      break;
    case LogLevel.SECURITY:
      // eslint-disable-next-line no-console
      console.warn(`🔒 ${formattedLog}`);
      break;
  }

  // TODO: In production can add a record to external logging services:
  // - Winston for file logging
  // - Sentry for error monitoring
  // - CloudWatch / Datalog for cloud logging
};

/**
 * Helper functions for fast logging
 */
export const logSuccess = (
  event: AuditEvent,
  req?: Request,
  data?: {
    adminId?: number;
    email?: string;
    details?: Record<string, unknown>;
    error?: Error | unknown;
  },
): void => {
  auditLog(event, LogLevel.INFO, req, data);
};

export const logWarning = (
  event: AuditEvent,
  req?: Request,
  data?: {
    adminId?: number;
    email?: string;
    details?: Record<string, unknown>;
    error?: Error | unknown;
  },
): void => {
  auditLog(event, LogLevel.WARN, req, data);
};

export const logError = (
  event: AuditEvent,
  req?: Request,
  data?: {
    adminId?: number;
    email?: string;
    details?: Record<string, unknown>;
    error?: Error | unknown;
  },
): void => {
  auditLog(event, LogLevel.ERROR, req, data);
};

export const logSecurity = (
  event: AuditEvent,
  req?: Request,
  data?: {
    adminId?: number;
    email?: string;
    details?: Record<string, unknown>;
    error?: Error | unknown;
  },
): void => {
  auditLog(event, LogLevel.SECURITY, req, data);
};
