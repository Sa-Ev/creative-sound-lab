import {env} from 'src/config/env';
import jwt from 'jsonwebtoken';

interface JwtPayload {
  id: number;
}

/**
 * Generates JWT token for admin
 * @param id - Admin ID
 * @returns JWT token string
 */
export const generateToken = (id: number): string => {
  return jwt.sign(
    {id},
    String(env.JWT_SECRET),
    {expiresIn: env.JWT_EXPIRE as jwt.SignOptions['expiresIn']},
  );
};

/**
 * Verifies JWT token
 * @param token - JWT token string
 * @returns Decoded payload or null if invalid
 */
export const verifyToken = (token: string): JwtPayload | null => {
  try {
    return jwt.verify(token, env.JWT_SECRET) as JwtPayload;
  } catch {
    return null;
  }
};
