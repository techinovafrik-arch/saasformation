import { Router } from 'express'
import { getHealth } from '../controllers/health.controller.js'

export const healthRouter = Router()

// Route de vérification simple pour le monitoring (uptime, healthcheck Docker/VPS).
healthRouter.get('/', getHealth)
