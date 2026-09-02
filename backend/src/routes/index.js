import { Router } from 'express'
import { healthRouter } from './health.route.js'
import { authRouter } from './auth.routes.js'
import { coursRouter } from './cours.routes.js'
import { paiementRouter } from './paiement.routes.js'
import { inscriptionRouter } from './inscription.routes.js'
import { adminRouter } from './admin.routes.js'

export const apiRouter = Router()

apiRouter.use('/health', healthRouter)
apiRouter.use('/auth', authRouter)
apiRouter.use('/cours', coursRouter)
apiRouter.use('/paiements', paiementRouter)
apiRouter.use('/inscriptions', inscriptionRouter)
apiRouter.use('/admin', adminRouter)
