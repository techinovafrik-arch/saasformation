import { z } from 'zod'

export const listCoursQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  categorie: z.string().min(1).optional(),
})

export const createCoursSchema = z.object({
  titre: z.string().min(1, 'Le titre est requis'),
  description: z.string().min(1, 'La description est requise'),
  prix: z.coerce.number().int().nonnegative('Le prix doit être positif'),
  categorie: z.string().min(1, 'La catégorie est requise'),
  imageUrl: z.string().url('URL invalide').optional(),
})

// Le statut permet au formateur/admin de publier ou archiver un cours existant.
export const updateCoursSchema = createCoursSchema
  .partial()
  .extend({
    statut: z.enum(['BROUILLON', 'PUBLIE', 'ARCHIVE']).optional(),
  })
