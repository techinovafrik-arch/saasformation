import { Router } from 'express'
import { register, login, me } from '../controllers/auth.controller.js'
import { validate } from '../middlewares/validate.js'
import { authMiddleware } from '../middlewares/auth.middleware.js'
import { registerSchema, loginSchema } from '../validators/auth.validator.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const authRouter = Router()

authRouter.post('/register', validate(registerSchema), asyncHandler(register))
authRouter.post('/login', validate(loginSchema), asyncHandler(login))
authRouter.get('/me', authMiddleware, asyncHandler(me))
