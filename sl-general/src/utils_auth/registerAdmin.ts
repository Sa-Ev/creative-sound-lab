import {HTTP_STATUS} from 'src/constants/httpStatus';
import {VALIDATION} from 'src/constants/validation';
import {prisma} from 'src/db/prisma';
import {
  AuditEvent,
  logError,
  logSecurity,
  logSuccess,
} from 'src/utils/auditLogger';
import {generateToken} from 'src/utils/jwtUtils';
import {hashPassword} from 'src/utils/passwordUtils';
import {Request, Response} from 'express';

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
