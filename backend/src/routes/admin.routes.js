import { Router } from 'express'
import { stats, utilisateurs, cours } from '../controllers/admin.controller.js'
import { authMiddleware, roleGuard } from '../middlewares/auth.middleware.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const adminRouter = Router()

adminRouter.use(authMiddleware, roleGuard(['ADMIN', 'SUPER_ADMIN']))

adminRouter.get('/stats', asyncHandler(stats))
adminRouter.get('/utilisateurs', asyncHandler(utilisateurs))
adminRouter.get('/cours', asyncHandler(cours))
