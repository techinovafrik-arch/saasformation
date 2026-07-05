import { Router } from 'express'
import { list, detail, create, update, remove } from '../controllers/cours.controller.js'
import { validate } from '../middlewares/validate.js'
import { authMiddleware, roleGuard } from '../middlewares/auth.middleware.js'
import { listCoursQuerySchema, createCoursSchema, updateCoursSchema } from '../validators/cours.validator.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const coursRouter = Router()

coursRouter.get('/', validate(listCoursQuerySchema, 'query'), asyncHandler(list))
coursRouter.get('/:id', asyncHandler(detail))

coursRouter.post(
  '/',
  authMiddleware,
  roleGuard(['FORMATEUR', 'ADMIN', 'SUPER_ADMIN']),
  validate(createCoursSchema),
  asyncHandler(create),
)

// Propriétaire (formateur du cours) ou admin : vérifié dans le contrôleur (nécessite le cours en base).
coursRouter.put('/:id', authMiddleware, validate(updateCoursSchema), asyncHandler(update))

coursRouter.delete('/:id', authMiddleware, roleGuard(['ADMIN', 'SUPER_ADMIN']), asyncHandler(remove))
