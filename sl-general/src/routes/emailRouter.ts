import {HTTP_STATUS} from 'src/constants/httpStatus';
import {sendContactEmail} from 'src/services/sendContactEmail';
import {AuditEvent, logError, logSuccess} from 'src/utils/auditLogger';
import {Request, Response, Router} from 'express';

export const emailRouter = Router();

emailRouter.post('/email', async (req: Request, res: Response) => {
  try {
    const {name, email, subject, message, consent, recaptchaToken} = req.body;

    if (
      !name ||
      !email ||
      !subject ||
      !message ||
      consent === undefined ||
      !recaptchaToken
    ) {
      logError(AuditEvent.EMAIL_SEND_ERROR, req, {details: {message: 'Missing required fields'}});

      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json({error: 'Missing required fields'});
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

    logSuccess(AuditEvent.EMAIL_SENT_SUCCESS, req, {details: {operation: 'sendContactEmail', email}});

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
