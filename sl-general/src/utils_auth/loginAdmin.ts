import {HTTP_STATUS} from 'src/constants/httpStatus';
import {prisma} from 'src/db/prisma';
import {
  AuditEvent,
  logError,
  logSuccess,
  logWarning,
} from 'src/utils/auditLogger';
import {generateToken} from 'src/utils/jwtUtils';
import {comparePassword} from 'src/utils/passwordUtils';
import {Request, Response} from 'express';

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
