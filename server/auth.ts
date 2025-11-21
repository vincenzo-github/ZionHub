import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import type { Request, Response, NextFunction } from 'express';
import type { AuthUser } from '@shared/schema';

const JWT_SECRET = process.env.JWT_SECRET || 'zionhub-dev-secret-change-in-production';

export interface AuthRequest extends Request {
  user?: AuthUser;
}

export async function comparePassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(plainPassword, hashedPassword);
}

export function generateToken(payload: { userId: string; email: string; churchId: string }): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): { userId: string; email: string; churchId: string } {
  try {
    return jwt.verify(token, JWT_SECRET) as { userId: string; email: string; churchId: string };
  } catch (error) {
    throw new Error('Token inválido ou expirado');
  }
}

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Token não fornecido' });
    }

    const token = authHeader.substring(7); // Remove 'Bearer '
    const decoded = verifyToken(token);
    
    // Token válido - podemos prosseguir (user será carregado nas rotas se necessário)
    (req as any).userId = decoded.userId;
    (req as any).churchId = decoded.churchId;
    
    next();
  } catch (error: any) {
    return res.status(401).json({ error: error.message || 'Não autorizado' });
  }
}
