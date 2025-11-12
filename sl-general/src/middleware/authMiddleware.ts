import {env} from 'src/config/env';
import {HTTP_STATUS} from 'src/constants/httpStatus';
import {getAdminById} from 'src/services/adminService';
import {NextFunction, Request, Response} from 'express';
import jwt from 'jsonwebtoken';

/* eslint-disable @typescript-eslint/no-namespace */
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: number;
        email: string;
        fullName: string | null;
        username: string;
      };
    }
  }
}
interface JwtPayload {
  id: number;
}

const BEARER_TOKEN_INDEX = 1;

export const protect = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    let token;

    if (req.headers.authorization?.startsWith('Bearer')
    ) {
      try {
        token = req.headers.authorization.split(' ')[BEARER_TOKEN_INDEX];

        const decoded = jwt.verify(
          String(token),
          String(env.JWT_SECRET)) as JwtPayload;

        const admin = await getAdminById(decoded.id);

        if (!admin) {
          res.status(HTTP_STATUS.UNAUTHORIZED).json({message: 'User not found'});

          return;
        }

        req.user = admin;
        next();
      } catch {
        res.status(HTTP_STATUS.UNAUTHORIZED).json({message: 'Not authorized, invalid token'});

        return;
      }
    } else {
      res.status(HTTP_STATUS.UNAUTHORIZED).json({message: 'Not authorized, token missing'});

      return;
    }
  } catch {
    res.status(HTTP_STATUS.SERVER_ERROR).json({message: 'Authentication error'});
  }
};

export const protectArtistRoutes = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  await protect(req, res, () => {
    if (!req.user) {
      res.status(HTTP_STATUS.FORBIDDEN).json({message: 'Access Denied. Administrator rights required.'});

      return;
    }
    next();
  });
};

