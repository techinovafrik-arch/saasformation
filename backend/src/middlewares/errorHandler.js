import { AppError } from '../utils/AppError.js'

export function notFoundHandler(req, res) {
  res.status(404).json({ error: 'Ressource introuvable' })
}

// Gestionnaire d'erreurs centralisé — doit être le dernier middleware monté.
// Toute erreur métier (validation, règle applicative) doit être une AppError ;
// tout le reste est traité comme une erreur serveur inattendue et loggé.
export function errorHandler(err, req, res, next) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: err.publicMessage,
      ...(err.details ? { details: err.details } : {}),
    })
  }

  console.error(err)
  res.status(500).json({ error: 'Erreur interne du serveur' })
}
