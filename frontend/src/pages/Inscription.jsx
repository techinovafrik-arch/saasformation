import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { api } from '../lib/api'

// Miroir du schéma backend (validators/auth.validator.js) : l'auto-inscription
// n'autorise jamais ADMIN/SUPER_ADMIN, uniquement FORMATEUR/APPRENANT.
const schema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(8, 'Le mot de passe doit contenir au moins 8 caractères'),
  nom: z.string().min(1, 'Le nom est requis'),
  prenom: z.string().min(1, 'Le prénom est requis'),
  role: z.enum(['APPRENANT', 'FORMATEUR']),
})

export default function Inscription() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema), defaultValues: { role: 'APPRENANT' } })

  async function onSubmit(values) {
    setServerError('')
    try {
      await api.post('/auth/register', values)
      await login(values.email, values.password)
      navigate('/', { replace: true })
    } catch (error) {
      setServerError(error.response?.data?.error ?? 'Une erreur est survenue, réessayez.')
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-24 sm:px-6">
      <h1 className="text-3xl text-center">Créer un compte</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5" noValidate>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="prenom" className="mb-1 block text-sm font-medium text-heading">
              Prénom
            </label>
            <input
              id="prenom"
              autoComplete="given-name"
              {...register('prenom')}
              className="w-full rounded-md border border-body/30 px-4 py-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
            {errors.prenom && (
              <p className="mt-1 text-sm text-secondary">{errors.prenom.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="nom" className="mb-1 block text-sm font-medium text-heading">
              Nom
            </label>
            <input
              id="nom"
              autoComplete="family-name"
              {...register('nom')}
              className="w-full rounded-md border border-body/30 px-4 py-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
            {errors.nom && <p className="mt-1 text-sm text-secondary">{errors.nom.message}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-heading">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            {...register('email')}
            className="w-full rounded-md border border-body/30 px-4 py-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
          {errors.email && <p className="mt-1 text-sm text-secondary">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium text-heading">
            Mot de passe
          </label>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            {...register('password')}
            className="w-full rounded-md border border-body/30 px-4 py-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
          {errors.password && (
            <p className="mt-1 text-sm text-secondary">{errors.password.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="role" className="mb-1 block text-sm font-medium text-heading">
            Je m’inscris en tant que
          </label>
          <select
            id="role"
            {...register('role')}
            className="w-full rounded-md border border-body/30 px-4 py-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <option value="APPRENANT">Apprenant</option>
            <option value="FORMATEUR">Formateur</option>
          </select>
          {errors.role && <p className="mt-1 text-sm text-secondary">{errors.role.message}</p>}
        </div>

        {serverError && <p className="text-sm text-secondary">{serverError}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-md bg-primary px-7 py-3.5 font-medium text-white transition hover:bg-primary-dark disabled:opacity-60"
        >
          {isSubmitting ? 'Création…' : 'Créer mon compte'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-body">
        Déjà un compte ?{' '}
        <Link to="/connexion" className="font-medium text-primary-dark">
          Se connecter
        </Link>
      </p>
    </div>
  )
}
