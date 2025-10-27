import {HTTP_STATUS} from 'src/constants/httpStatus';
import {prisma} from 'src/db/prisma';
import {
  AuditEvent,
  logError,
} from 'src/utils/auditLogger';
import {Request, Response} from 'express';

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
