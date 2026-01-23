import {env} from 'src/config/env';
import {AuditEvent, logError, logSuccess} from 'src/utils/auditLogger';
import nodemailer from 'nodemailer';

const transporter = (() => {
  logSuccess(AuditEvent.EMAIL_TRANSPORT_CREATED, undefined, {
    details: {
      host: env.EMAIL_HOST,
      port: env.EMAIL_PORT,
      secure: env.EMAIL_PORT === env.SMTP_SSL_PORT,
    },
  });

  const transport = nodemailer.createTransport({
    host: env.EMAIL_HOST,
    port: env.EMAIL_PORT,
    secure: env.EMAIL_PORT === env.SMTP_SSL_PORT,
    auth: {
      user: env.EMAIL_ADMIN,
      pass: env.EMAIL_ADMIN_PASS,
    },
    tls: env.ENV_TYPE === 'dev' ? {rejectUnauthorized: false} : undefined,
    debug: true,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 10000,
  });

  transport
    .verify()
    .then(() =>
      logSuccess(AuditEvent.EMAIL_CONNECTION_VERIFIED, undefined, {details: {verified: true}}),
    )
    .catch((error) =>
      logError(AuditEvent.EMAIL_CONNECTION_ERROR, undefined, {
        details: {operation: 'SMTP connection verification'},
        error,
      }),
    );

  return transport;
})();

export const sendContactEmail = async (data: {
  name: string;
  email: string;
  subject: string;
  message: string;
  consent: boolean;
}) => {
  const {name, email, subject, message, consent} = data;

  if (
    !env.EMAIL_HOST ||
    !env.EMAIL_PORT ||
    !env.EMAIL_ADMIN ||
    !env.EMAIL_ADMIN_PASS ||
    !env.EMAIL_FROM
  ) {
    const missing = [
      !env.EMAIL_HOST && 'EMAIL_HOST',
      !env.EMAIL_PORT && 'EMAIL_PORT',
      !env.EMAIL_ADMIN && 'EMAIL_ADMIN',
      !env.EMAIL_ADMIN_PASS && 'EMAIL_ADMIN_PASS',
      !env.EMAIL_FROM && 'EMAIL_FROM',
    ].filter(Boolean);

    logError(AuditEvent.EMAIL_SEND_ERROR, undefined, {
      details: {
        operation: 'sendContactEmail',
        message: `Missing SMTP env variables: ${missing.join(', ')}`,
      },
    });

    return false;
  }

  try {
    logSuccess(AuditEvent.EMAIL_SEND_ATTEMPT, undefined, {
      email,
      details: {operation: 'contactFormEmail'},
    });

    const info = await transporter.sendMail({
      from: `"Creative Sound Lab Website" <${env.EMAIL_ADMIN}>`,
      to: env.EMAIL_ADMIN,
      replyTo: email,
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
  } catch (error: unknown) {
    let errorMessage = 'Unknown error';
    let errorStack: string | undefined;
    let errorCode: string | undefined;

    if (error instanceof Error) {
      errorMessage = error.message;
      errorStack = error.stack;

      if ('code' in error) {
        errorCode = (error as { code?: string }).code;
      }
    }

    logError(AuditEvent.EMAIL_SEND_ERROR, undefined, {
      email,
      details: {
        operation: 'contactFormEmail',
        name,
        subject,
        consent,
        errorMessage,
        errorCode,
        errorStack,
      },
      error,
    });

    return false;
  }
};
