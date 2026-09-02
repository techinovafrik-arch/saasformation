import { Router } from 'express'
import { mesInscriptions, inscrire } from '../controllers/inscription.controller.js'
import { validate } from '../middlewares/validate.js'
import { authMiddleware, roleGuard } from '../middlewares/auth.middleware.js'
import { inscrireSchema } from '../validators/inscription.validator.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const inscriptionRouter = Router()

inscriptionRouter.use(authMiddleware, roleGuard(['APPRENANT']))

inscriptionRouter.get('/moi', asyncHandler(mesInscriptions))
inscriptionRouter.post('/', validate(inscrireSchema), asyncHandler(inscrire))
