import { Router } from 'express'
import { initier, webhook } from '../controllers/paiement.controller.js'
import { validate } from '../middlewares/validate.js'
import { authMiddleware, roleGuard } from '../middlewares/auth.middleware.js'
import { initierPaiementSchema } from '../validators/paiement.validator.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const paiementRouter = Router()

paiementRouter.post(
  '/initier',
  authMiddleware,
  roleGuard(['APPRENANT']),
  validate(initierPaiementSchema),
  asyncHandler(initier),
)

// Public : appelé par les serveurs CinetPay, jamais par le navigateur de l'apprenant.
paiementRouter.post('/webhook', asyncHandler(webhook))
