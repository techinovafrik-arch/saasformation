import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { env } from './config/env.js'
import { apiRouter } from './routes/index.js'
import { errorHandler, notFoundHandler } from './middlewares/errorHandler.js'

export const app = express()

app.use(helmet())
app.use(cors({ origin: env.corsOrigin }))
app.use(express.json())
// CinetPay envoie ses notifications de webhook en application/x-www-form-urlencoded.
app.use(express.urlencoded({ extended: true }))

app.use('/api', apiRouter)

app.use(notFoundHandler)
app.use(errorHandler)
