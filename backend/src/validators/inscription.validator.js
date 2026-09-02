import { z } from 'zod'

export const inscrireSchema = z.object({
  coursId: z.string().uuid('coursId invalide'),
})
