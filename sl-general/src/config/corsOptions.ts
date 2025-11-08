import {env} from 'src/config/env';
import {
  AuditEvent,
  logSecurity,
} from 'src/utils/auditLogger';
import cors, {CorsOptions} from 'cors';

// Transform string ALLOWED_ORIGINS to array
const allowedOrigins = env.ALLOWED_ORIGINS

  .map((origin) => origin.trim());

export const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    // Allow requests without origin (Postman, curl)
    if (!origin) {
      return callback(null, true);
    }

    // Check if origin is in the list of allowed ones or if all are allowed (*)
    if (allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    // Block requests
    logSecurity(AuditEvent.CORS_BLOCKED, undefined, {
      details: {
        blockedOrigin: origin,
        allowedOrigins: allowedOrigins,
      },
    });

    return callback(new Error('Not allowed by CORS'));
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
};

export const corsMiddleware = cors(corsOptions);
