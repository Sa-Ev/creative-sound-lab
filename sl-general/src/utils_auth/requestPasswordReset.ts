import {env} from 'src/config/env';
import {HTTP_STATUS} from 'src/constants/httpStatus';
import {VALIDATION} from 'src/constants/validation';
import {prisma} from 'src/db/prisma';
import {AuditEvent, logError, logSuccess, logWarning} from 'src/utils/auditLogger';
import {sendPasswordResetEmail} from 'src/utils/emailService';
import {hashPassword} from 'src/utils/passwordUtils';
import crypto from 'crypto';
import {Request, Response} from 'express';

// Request password reset
interface RequestPasswordResetBody {
  email: string;
}

/**
 * @desc Request password reset - generates temporary password
 * @route POST /api/auth/reset-password
 * @access Public
 */
export const requestPasswordReset = async (
  req: Request<Record<string, never>, unknown, RequestPasswordResetBody>,
  res: Response,
): Promise<void> => {
  try {
    const {email} = req.body;
    if (!email) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({message: 'Email is required'});

      return;
    }

    const admin = await prisma.admin.findUnique({where: {email}});

    if (!admin) {
      logWarning(AuditEvent.PASSWORD_RESET_REQUESTED, req, {
        email,
        details: {reason: 'Email not found'},
      });
      // For security, don't reveal if email exists
      res.json({message: 'If this email is registered, you will receive a password reset email.'});

      return;
    }

    // Generate temporary password
    const tempPassword = crypto.randomBytes(VALIDATION.TEMP_PASSWORD_BYTES).toString('hex');

    // Set expiry time (1 hour from now)
    const tempPasswordExpiry = new Date(Date.now() + VALIDATION.TEMP_PASSWORD_EXPIRY_MS);

    logSuccess(AuditEvent.PASSWORD_RESET_REQUESTED, req, {
      adminId: admin.id,
      email: admin.email,
      details: {expiresAt: tempPasswordExpiry},
    });

    // ✅ FIRST: Try to send email
    const emailSent = await sendPasswordResetEmail(email, tempPassword);

    if (!emailSent) {
      logError(AuditEvent.EMAIL_SEND_ERROR, req, {
        adminId: admin.id,
        email,
        details: {
          reason: 'Email service unavailable',
          tempPassword: env.ENV_TYPE === 'dev' ? tempPassword : '[HIDDEN]',
        },
      });

      // ❌ Email failed - DO NOT save anything to database
      res.status(HTTP_STATUS.SERVICE_UNAVAILABLE).json({
        message: 'Error sending email. Please try again later or contact support.',
        // In dev mode, return temp password for testing
        ...(env.ENV_TYPE === 'dev' && {
          debug: {
            tempPassword,
            expiresAt: tempPasswordExpiry,
            note: 'Email service failed. Use this password to login (DEV ONLY)',
          },
        }),
      });

      return;
    }

    // ✅ Email sent successfully - NOW save temporary password to database
    const hashedTempPassword = await hashPassword(tempPassword);

    await prisma.admin.update({
      where: {id: admin.id},
      data: {
        tempPassword: hashedTempPassword,
        tempPasswordExpiry,
      },
    });

    logSuccess(AuditEvent.PASSWORD_RESET_SUCCESS, req, {
      adminId: admin.id,
      email,
      details: {expiresAt: tempPasswordExpiry},
    });

    res.json({
      message: 'A temporary password has been sent to your email. It will expire in 1 hour.',
      // In dev mode, show password for testing
      // In production, this will not be included !!!
      ...(env.ENV_TYPE === 'dev' && {
        debug: {
          tempPassword,
          expiresAt: tempPasswordExpiry,
        },
      }),
    });
  } catch (error) {
    logError(AuditEvent.DATABASE_ERROR, req, {
      email: req.body.email,
      error,
    });
    res.status(HTTP_STATUS.SERVER_ERROR).json({
      message: 'Password reset error',
      error,
    });
  }
};
