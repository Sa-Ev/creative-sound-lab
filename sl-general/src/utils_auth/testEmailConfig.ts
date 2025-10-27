import {env} from 'src/config/env';
import {HTTP_STATUS} from 'src/constants/httpStatus';
import {VALIDATION} from 'src/constants/validation';
import {Request, Response} from 'express';

export const testEmailConfig = (req: Request, res: Response): void => {
  try {
    const requiredVars = [
      'EMAIL_HOST',
      'EMAIL_PORT',
      'EMAIL_ADMIN',
      'EMAIL_ADMIN_PASS',
    ] as const;

    // Collect missing variables
    const missing = requiredVars.filter((key) => !env[key]);
    // If any are missing, return 400 with details
    if (missing.length > 0) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({
        success: false,
        message: 'Email configuration is incomplete',
        missing,
      });

      return;
    }

    // If all required vars are present, return config (mask password)
    res.status(HTTP_STATUS.OK).json({
      success: true,
      message: 'Email configuration is valid',
      config: {
        host: env.EMAIL_HOST,
        port: env.EMAIL_PORT,
        user: env.EMAIL_ADMIN
          ? `${env.EMAIL_ADMIN.substring(0, VALIDATION.EMAIL_ADMIN_VISIBLE_CHARS)}...`
          : 'not specified',
      },
    });

    return;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error checking email configuration:', error);

    res.status(HTTP_STATUS.SERVER_ERROR).json({
      success: false,
      message: 'Error checking email configuration',
      error:
        error instanceof Error
          ? {message: error.message, stack: error.stack}
          : error,
    });

    return;
  }
};
