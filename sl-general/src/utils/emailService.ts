import {env} from 'src/config/env';
import {
  AuditEvent,
  logError,
  logSuccess,
} from 'src/utils/auditLogger';
import nodemailer from 'nodemailer';

const SMTP_SSL_PORT = 465;

const createTransport = () => {
  logSuccess(AuditEvent.EMAIL_TRANSPORT_CREATED, undefined, {
    details: {
      host: env.EMAIL_HOST,
      port: env.EMAIL_PORT,
      secure: env.EMAIL_PORT === SMTP_SSL_PORT,
    },
  });

  return nodemailer.createTransport({
    host: env.EMAIL_HOST,
    port: env.EMAIL_PORT,
    secure: env.EMAIL_PORT === SMTP_SSL_PORT,
    auth: {
      user: env.EMAIL_ADMIN,
      pass: env.EMAIL_ADMIN_PASS,
    },
    tls: {rejectUnauthorized: false},
    debug: true,
  });
};

export const sendPasswordResetEmail = async (
  email: string,
  tempPassword: string,
): Promise<boolean> => {
  try {
    logSuccess(AuditEvent.EMAIL_SEND_ATTEMPT, undefined, {
      email,
      details: {operation: 'sendPasswordResetEmail'},
    });
    const transporter = createTransport();

    try {
      const verify = await transporter.verify();
      logSuccess(AuditEvent.EMAIL_CONNECTION_VERIFIED, undefined, {details: {verified: verify}});
    } catch (verifyError) {
      logError(AuditEvent.EMAIL_CONNECTION_ERROR, undefined, {
        details: {operation: 'SMTP connection verification'},
        error: verifyError,
      });
    }

    const info = await transporter.sendMail({
      from: `"Creative Sound Lab Admin" <${process.env.EMAIL_ADMIN}>`,
      to: email,
      subject: 'Password Reset for Admin Panel',
      // eslint-disable-next-line max-len
      text: `Your new temporary password: ${tempPassword}\n\nWe recommend changing your password to a more secure one after logging in.`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px;">
          <h2>Admin Panel Password Reset</h2>
          <p>You requested a password reset for the Creative Sound Lab admin panel.</p>
          <p>Your new temporary password: <strong>${tempPassword}</strong></p>
          <p>We recommend changing your password to a more secure one after logging in.</p>
          <p>Best regards,<br>Creative Sound Lab Team</p>
        </div>
      `,
    });

    logSuccess(AuditEvent.EMAIL_SENT_SUCCESS, undefined, {
      email,
      details: {
        messageId: info.messageId,
        response: info.response,
      },
    });

    return true;
  } catch (error) {
    logError(AuditEvent.EMAIL_SEND_ERROR, undefined, {
      email,
      details: {operation: 'sendPasswordResetEmail'},
      error,
    });

    return false;
  }
};
