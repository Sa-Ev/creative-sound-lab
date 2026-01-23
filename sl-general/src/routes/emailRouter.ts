import {HTTP_STATUS} from 'src/constants/httpStatus';
import {sendContactEmail} from 'src/services/sendContactEmail';
import {AuditEvent, logError} from 'src/utils/auditLogger';
import {Request, Response, Router} from 'express';

export const emailRouter = Router();

const verifyRecaptcha = async (token: string): Promise<boolean> => {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) {
    logError(AuditEvent.EMAIL_SEND_ERROR, undefined, {details: {operation: 'reCAPTCHA secret missing'}});

    return false;
  }

  try {
    const params = new URLSearchParams({secret, response: token});
    const RECAPTCHA_TIMEOUT_MS = 10000;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), RECAPTCHA_TIMEOUT_MS);

    const res = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: {'Content-Type': 'application/x-www-form-urlencoded'},
      body: params.toString(),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    const data = await res.json();
    if (!data.success) {
      logError(AuditEvent.EMAIL_SEND_ERROR, undefined, {details: {operation: 'reCAPTCHA verification failed', data}});
    }

    return data.success === true;
  } catch (error: unknown) {
    logError(AuditEvent.EMAIL_SEND_ERROR, undefined, {
      details: {operation: 'reCAPTCHA verification error'},
      error,
    });

    return false;
  }
};

emailRouter.post('/email', async (req: Request, res: Response) => {
  try {
    const {name, email, subject, message, consent, recaptchaToken} = req.body;

    if (
      !name ||
      !email ||
      !subject ||
      !message ||
      typeof consent !== 'boolean' ||
      !recaptchaToken
    ) {
      logError(AuditEvent.EMAIL_SEND_ERROR, req, {details: {message: 'Missing required fields'}});

      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json({error: 'Missing required fields'});
    }

    const recaptchaValid = await verifyRecaptcha(recaptchaToken);
    if (!recaptchaValid) {
      logError(AuditEvent.EMAIL_SEND_ERROR, req, {details: {message: 'reCAPTCHA validation failed'}});

      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json({error: 'reCAPTCHA validation failed'});
    }

    const success = await sendContactEmail({
      name,
      email,
      subject,
      message,
      consent,
    });

    if (!success) {
      logError(AuditEvent.EMAIL_SEND_ERROR, req, {details: {message: 'Email service failed'}});

      return res
        .status(HTTP_STATUS.SERVER_ERROR)
        .json({error: 'Failed to send email'});
    }

    return res.status(HTTP_STATUS.OK).json({success: true});
  } catch (err) {
    logError(AuditEvent.EMAIL_SEND_ERROR, req, {
      details: {message: 'Unexpected error in /api/email route'},
      error: err,
    });

    return res
      .status(HTTP_STATUS.SERVER_ERROR)
      .json({error: 'Internal server error'});
  }
});
