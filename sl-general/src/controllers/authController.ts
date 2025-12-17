import {env} from 'src/config/env';
import {HTTP_STATUS} from 'src/constants/httpStatus';
import {VALIDATION} from 'src/constants/validation';
import {prisma} from 'src/db/prisma';
import {
  AuditEvent,
  logError,
  logSecurity,
  logSuccess,
  logWarning,
} from 'src/utils/auditLogger';
import {sendPasswordResetEmail} from 'src/utils/emailService';
import {generateToken} from 'src/utils/jwtUtils';
import {comparePassword, hashPassword} from 'src/utils/passwordUtils';
import crypto from 'crypto';
import {Request, Response} from 'express';

// Change password
export const changePassword = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const {currentPassword, newPassword, confirmPassword} = req.body;

    if (!currentPassword || !newPassword || !confirmPassword) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({message: 'All fields are required'});

      return;
    }

    if (newPassword !== confirmPassword) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({message: 'The passwords do not match'});

      return;
    }

    if (newPassword.length < VALIDATION.NEW_PASSWORD_MIN_LENGTH) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({message: 'The new password must contain at least 8 characters.'});

      return;
    }

    if (newPassword === currentPassword) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({message: 'The new password must be different from the current one.'});

      return;
    }

    if (!req.user) {
      res.status(HTTP_STATUS.UNAUTHORIZED).json({message: 'User not authenticated'});

      return;
    }

    const adminId = req.user.id;

    const admin = await prisma.admin.findUnique({where: {id: adminId}});

    if (!admin) {
      res.status(HTTP_STATUS.NOT_FOUND).json({message: 'Admin not found'});

      return;
    }

    let isMatch = await comparePassword(currentPassword, admin.password);
    if (!isMatch && admin.tempPassword && admin.tempPasswordExpiry) {
      const now = new Date();
      const tempPasswordValid = now < admin.tempPasswordExpiry;
      if (tempPasswordValid) {
        isMatch = await comparePassword(currentPassword, admin.tempPassword);
      }
    }
    // Verify current password
    if (!isMatch) {
      logWarning(AuditEvent.PASSWORD_CHANGE_FAILED, req, {
        adminId,
        email: req.user.email,
        details: {reason: 'Invalid current password'},
      });
      res.status(HTTP_STATUS.UNAUTHORIZED).json({message: 'The current password is incorrect.'});

      return;
    }

    // Hash and update new password
    const hashedPassword = await hashPassword(newPassword);
    await prisma.admin.update({
      where: {id: adminId},
      data: {password: hashedPassword, tempPassword: null, tempPasswordExpiry: null},
    });

    logSuccess(AuditEvent.PASSWORD_CHANGED, req, {
      adminId,
      email: req.user.email,
    });
    res.json({
      success: true,
      message: 'Password successfully changed',
    });
  } catch (error) {
    logError(AuditEvent.DATABASE_ERROR, req, {
      adminId: req.user?.id,
      email: req.user?.email,
      error,
    });
    res.status(HTTP_STATUS.SERVER_ERROR).json({
      success: false,
      message: 'Error changing password',
      error,
    });
  }
};

export const checkAdminExists = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const adminCount = await prisma.admin.count();
    const adminExists = adminCount > 0;
    res.json({adminExists});
  } catch (error) {
    logError(AuditEvent.DATABASE_ERROR, req, {error});
    res.status(HTTP_STATUS.SERVER_ERROR).json({
      message: 'Admin verification error',
      error,
    });
  }
};

/**
 * @desc Delete admin (and all related data)
 * @route DELETE /api/auth/delete-admin
 * @access Private (only authenticated admin can delete their account)
 */
export const deleteAdmin = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(HTTP_STATUS.UNAUTHORIZED).json({message: 'User not authenticated'});

      return;
    }

    const adminId = req.user.id;
    const adminEmail = req.user.email;

    // ✅ ДОБАВЛЕНО: Получаем пароль из тела запроса
    const {password} = req.body;

    // ✅ ДОБАВЛЕНО: Проверка наличия пароля
    if (!password) {
      logWarning(AuditEvent.ADMIN_DELETED, req, {
        adminId,
        email: adminEmail,
        details: {reason: 'Password not provided'},
      });
      res.status(HTTP_STATUS.BAD_REQUEST).json({message: 'Password is required to delete admin account'});

      return;
    }

    // ✅ ДОБАВЛЕНО: Получаем админа из БД
    const admin = await prisma.admin.findUnique({where: {id: adminId}});

    if (!admin) {
      res.status(HTTP_STATUS.NOT_FOUND).json({message: 'Admin not found'});

      return;
    }

    // ✅ ДОБАВЛЕНО: Проверяем пароль (основной или временный)
    let isPasswordValid = await comparePassword(password, admin.password);

    // Если основной пароль не подошел, проверяем временный (если есть)
    if (!isPasswordValid && admin.tempPassword && admin.tempPasswordExpiry) {
      const now = new Date();
      const tempPasswordValid = now < admin.tempPasswordExpiry;
      if (tempPasswordValid) {
        isPasswordValid = await comparePassword(password, admin.tempPassword);
      }
    }

    // ✅ ДОБАВЛЕНО: Если пароль неверный - возвращаем ошибку
    if (!isPasswordValid) {
      logWarning(AuditEvent.ADMIN_DELETED, req, {
        adminId,
        email: adminEmail,
        details: {reason: 'Invalid password'},
      });
      res.status(HTTP_STATUS.UNAUTHORIZED).json({message: 'Incorrect password. Admin account was not deleted.'});

      return;
    }

    // ✅ Удаляем админа ТОЛЬКО если пароль верный
    await prisma.admin.delete({where: {id: adminId}});

    logSuccess(AuditEvent.ADMIN_DELETED, req, {
      adminId,
      email: adminEmail,
    });

    res.json({message: 'Admin registration removed'});
  } catch (error) {
    logError(AuditEvent.DATABASE_ERROR, req, {
      adminId: req.user?.id,
      error,
    });
    res.status(HTTP_STATUS.SERVER_ERROR).json({
      message: 'Error removing administrator',
      error,
    });
  }
};

/**
 * @desc Admin login - checks both main and temporary password
 * @route POST /api/auth/app-data
 * @access Public
 */
interface LoginAdminBody {
  login: string;
  password: string;
}
export const loginAdmin = async (
  req: Request<Record<string, never>, unknown, LoginAdminBody>,
  res: Response,
): Promise<void> => {
  try {
    const {login, password} = req.body;

    if (!login || !password) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({message: 'Enter your login and password'});

      return;
    }

    // Find admin by email or username
    const admin = await prisma.admin.findFirst({where: {OR: [{email: login}, {username: login}]}});

    if (!admin) {
      logWarning(AuditEvent.ADMIN_LOGIN_FAILED, req, {details: {login, reason: 'Admin not found'}});
      res.status(HTTP_STATUS.UNAUTHORIZED).json({message: 'Incorrect login or password'});

      return;
    }

    //  Check main password
    const isMainPasswordMatch = await comparePassword(password, admin.password);

    //  Check temporary password (if exists and not expired)
    let isTempPasswordMatch = false;
    let tempPasswordExpired = false;
    let hasTempPassword = false;

    if (admin.tempPassword && admin.tempPasswordExpiry) {
      hasTempPassword = true;
      const now = new Date();
      tempPasswordExpired = now > admin.tempPasswordExpiry;

      if (!tempPasswordExpired) {
        isTempPasswordMatch = await comparePassword(password, admin.tempPassword);
      }
    }

    // Check if any password matched
    if (!isMainPasswordMatch && !isTempPasswordMatch) {
      logWarning(AuditEvent.ADMIN_LOGIN_FAILED, req, {
        adminId: admin.id,
        email: admin.email,
        details: {
          reason: tempPasswordExpired
            ? 'Invalid password (temp password expired)'
            : hasTempPassword
              ? 'Invalid password (has temp password)'
              : 'Invalid password',
        },
      });

      // Provide specific message if temp password expired
      if (tempPasswordExpired) {
        res.status(HTTP_STATUS.UNAUTHORIZED).json({message: 'Temporary password has expired. Please request a new one.'});
      } else {
        res.status(HTTP_STATUS.UNAUTHORIZED).json({message: 'Incorrect login or password'});
      }

      return;
    }

    //  Determine which password was used
    const usedTempPassword = isTempPasswordMatch && !isMainPasswordMatch;

    // If logged in with temporary password - clear it (one-time use)
    if (usedTempPassword) {
      logSuccess(AuditEvent.ADMIN_LOGIN_SUCCESS, req, {
        adminId: admin.id,
        email: admin.email,
        details: {usedTempPassword: true},
      });
    } else {
      logSuccess(AuditEvent.ADMIN_LOGIN_SUCCESS, req, {
        adminId: admin.id,
        email: admin.email,
      });
    }

    // Successful authorization
    res.json({
      id: admin.id,
      email: admin.email,
      fullName: admin.fullName,
      username: admin.username,
      token: generateToken(admin.id),
      // ⚠️ Flag for frontend - show password change form
      requirePasswordChange: usedTempPassword,
    });
  } catch (error) {
    logError(AuditEvent.DATABASE_ERROR, req, {
      details: {login: req.body.login},
      error,
    });
    res.status(HTTP_STATUS.SERVER_ERROR).json({
      message: 'Authorization error',
      error,
    });
  }
};

export const registerAdmin = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    // Check if admin already exists
    const adminCount = await prisma.admin.count();
    if (adminCount > 0) {
      logSecurity(AuditEvent.DUPLICATE_ADMIN_ATTEMPT, req, {email: req.body.email});
      res.status(HTTP_STATUS.BAD_REQUEST).json({message: 'Admin is already registered'});

      return;
    }

    const {email, fullName, username, password} = req.body;

    // Validate required fields
    if (!email || !fullName || !username || !password) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({message: 'All fields are required'});

      return;
    }

    // Check password length
    if (password.length < VALIDATION.NEW_PASSWORD_MIN_LENGTH) {

      res.status(
        HTTP_STATUS.BAD_REQUEST).json({message: `Password must be minimum ${VALIDATION.NEW_PASSWORD_MIN_LENGTH} symbols long`});

      return;
    }
    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create new Admin
    const admin = await prisma.admin.create({
      data: {
        email,
        fullName,
        username,
        password: hashedPassword,
      },
    });

    logSuccess(AuditEvent.ADMIN_REGISTERED, req, {
      adminId: admin.id,
      email: admin.email,
    });
    // Return data and token
    res.status(HTTP_STATUS.CREATED).json({
      id: admin.id,
      email: admin.email,
      fullName: admin.fullName,
      username: admin.username,
      token: generateToken(admin.id),
    });
  } catch (error: unknown) {
    logError(AuditEvent.DATABASE_ERROR, req, {
      email: req.body.email,
      error,
    });

    res.status(HTTP_STATUS.SERVER_ERROR).json({
      message: 'Registration error',
      error: error instanceof Error ? error.message : String(error),
    });
  }
};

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

    //  FIRST: Try to send email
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

    //  Email sent successfully - NOW save temporary password to database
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
