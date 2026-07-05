import { ZodError } from 'zod'
import { AppError } from '../utils/AppError.js'

/**
 * Middleware générique de validation Zod.
 * Valide req[source] ('body' | 'query' | 'params') et remplace sa valeur par
 * la donnée parsée (types coercés, valeurs par défaut appliquées).
 */
export function validate(schema, source = 'body') {
  return (req, res, next) => {
    try {
      req[source] = schema.parse(req[source])
      next()
    } catch (error) {
      if (error instanceof ZodError) {
        const details = error.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message,
        }))
        return next(new AppError('Données invalides', 422, details))
      }
      next(error)
    }
  }
}
