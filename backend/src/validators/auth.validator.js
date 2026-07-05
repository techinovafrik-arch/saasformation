import { z } from 'zod'

// L'auto-inscription publique ne peut jamais attribuer ADMIN ou SUPER_ADMIN :
// ces rôles ne sont accordés que par un administrateur via un canal séparé.
export const registerSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(8, 'Le mot de passe doit contenir au moins 8 caractères'),
  nom: z.string().min(1, 'Le nom est requis'),
  prenom: z.string().min(1, 'Le prénom est requis'),
  role: z.enum(['FORMATEUR', 'APPRENANT']).default('APPRENANT'),
})

export const loginSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(1, 'Le mot de passe est requis'),
})
