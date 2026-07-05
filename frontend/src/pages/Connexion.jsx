import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const schema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(1, 'Le mot de passe est requis'),
})

export default function Connexion() {
  const { login, isAuthenticated, isLoading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) })

  if (!isLoading && isAuthenticated) {
    return <Navigate to={location.state?.from ?? '/'} replace />
  }

  async function onSubmit(values) {
    setServerError('')
    try {
      await login(values.email, values.password)
      navigate(location.state?.from ?? '/', { replace: true })
    } catch (error) {
      setServerError(error.response?.data?.error ?? 'Une erreur est survenue, réessayez.')
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-24 sm:px-6">
      <h1 className="text-3xl text-center">Connexion</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5" noValidate>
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
            autoComplete="current-password"
            {...register('password')}
            className="w-full rounded-md border border-body/30 px-4 py-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
          {errors.password && (
            <p className="mt-1 text-sm text-secondary">{errors.password.message}</p>
          )}
        </div>

        {serverError && <p className="text-sm text-secondary">{serverError}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-md bg-primary px-7 py-3.5 font-medium text-white transition hover:bg-primary-dark disabled:opacity-60"
        >
          {isSubmitting ? 'Connexion…' : 'Se connecter'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-body">
        Pas encore de compte ?{' '}
        <Link to="/inscription" className="font-medium text-primary-dark">
          Créer un compte
        </Link>
      </p>
    </div>
  )
}
