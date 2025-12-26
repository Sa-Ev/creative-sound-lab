import {env} from 'src/config/env';
import {AuditEvent, logError, logSuccess} from 'src/utils/auditLogger';
import nodemailer from 'nodemailer';

const createTransport = () => {
  logSuccess(AuditEvent.EMAIL_TRANSPORT_CREATED, undefined, {
    details: {
      host: env.EMAIL_HOST,
      port: env.EMAIL_PORT,
      secure: env.EMAIL_PORT === env.SMTP_SSL_PORT,
    },
  });

  return nodemailer.createTransport({
    host: env.EMAIL_HOST,
    port: env.EMAIL_PORT,
    secure: env.EMAIL_PORT === env.SMTP_SSL_PORT,
    auth: {
      user: env.EMAIL_ADMIN,
      pass: env.EMAIL_ADMIN_PASS,
    },
    tls: {rejectUnauthorized: false},
    debug: true,
  });
};

export const sendContactEmail = async (data: {
  name: string;
  email: string;
  subject: string;
  message: string;
  consent: boolean;
}) => {
  const {name, email, subject, message, consent} = data;

  try {
    logSuccess(AuditEvent.EMAIL_SEND_ATTEMPT, undefined, {
      email,
      details: {operation: 'contactFormEmail'},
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
      from: `"Creative Sound Lab Website" <${env.EMAIL_ADMIN}>`,
      to: env.EMAIL_ADMIN,
      subject: `Neue Kontaktanfrage – ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px;">
          <h2>Neue Kontaktanfrage</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>E-Mail:</strong> ${email}</p>
          <p><strong>Betreff:</strong> ${subject}</p>
          <p><strong>Nachricht:</strong><br>${message}</p>
          <p><strong>Datenschutzerklärung akzeptiert:</strong> ${consent ? 'Ja' : 'Nein'}</p>
        </div>
      `,
    });

    logSuccess(AuditEvent.EMAIL_SENT_SUCCESS, undefined, {
      email,
      details: {messageId: info.messageId, response: info.response},
    });

    return true;
  } catch (error) {
    logError(AuditEvent.EMAIL_SEND_ERROR, undefined, {
      email,
      details: {operation: 'contactFormEmail'},
      error,
    });

    return false;
  }
};
