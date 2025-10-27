import {HTTP_STATUS} from 'src/constants/httpStatus';
import {VALIDATION} from 'src/constants/validation';
import {prisma} from 'src/db/prisma';
import {
  AuditEvent,
  logError,
  logSuccess,
  logWarning,
} from 'src/utils/auditLogger';
import {comparePassword, hashPassword} from 'src/utils/passwordUtils';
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
