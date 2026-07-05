import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'
import { AppError } from '../utils/AppError.js'

// Vérifie le JWT dans le header Authorization et attache req.user = { id, email, role }.
export function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization

  if (!authHeader?.startsWith('Bearer ')) {
    return next(new AppError('Authentification requise', 401))
  }

  const token = authHeader.slice('Bearer '.length)

  try {
    const payload = jwt.verify(token, env.jwtSecret)
    req.user = { id: payload.id, email: payload.email, role: payload.role }
    next()
  } catch (error) {
    next(new AppError('Token invalide ou expiré', 401))
  }
}

// Restreint l'accès aux utilisateurs dont le rôle figure dans `roles`.
// À utiliser après authMiddleware (nécessite req.user).
export function roleGuard(roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(new AppError('Accès refusé', 403))
    }
    next()
  }
}
