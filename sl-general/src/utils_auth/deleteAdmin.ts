import {HTTP_STATUS} from 'src/constants/httpStatus';
import {prisma} from 'src/db/prisma';
import {AuditEvent, logError, logSuccess} from 'src/utils/auditLogger';
import {Request, Response} from 'express';/**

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
    const adminId = req.user.id; // From auth middleware
    const adminEmail = req.user.email;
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
