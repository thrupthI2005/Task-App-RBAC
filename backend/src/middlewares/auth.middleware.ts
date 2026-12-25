import { Request, Response, NextFunction } from 'express'
import { verifyToken } from '../utils/jwt'

interface AuthRequest extends Request {
  user?: { userId: string; role: string }
}

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Unauthorized' })
  }

  const token = authHeader.split(' ')[1]
  try {
    req.user = verifyToken(token)
    next()
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Unauthorized' })
  }
}
