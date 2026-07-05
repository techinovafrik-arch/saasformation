import { z } from 'zod'

export const initierPaiementSchema = z.object({
  coursId: z.string().uuid('coursId invalide'),
})
