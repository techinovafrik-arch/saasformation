import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link } from 'react-router-dom'
import { api } from '../../lib/api'

// Miroir du schéma backend (validators/cours.validator.js).
const schema = z.object({
  titre: z.string().min(1, 'Le titre est requis'),
  description: z.string().min(1, 'La description est requise'),
  prix: z.coerce.number().int('Nombre entier requis').nonnegative('Le prix doit être positif'),
  categorie: z.string().min(1, 'La catégorie est requise'),
})

const BADGES_STATUT = {
  PUBLIE: { label: 'Publié', className: 'bg-primary-soft text-primary-dark' },
  BROUILLON: { label: 'Brouillon', className: 'bg-surface text-heading' },
  ARCHIVE: { label: 'Archivé', className: 'bg-secondary-soft text-secondary' },
}

export default function FormateurCours() {
  const [cours, setCours] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [afficherFormulaire, setAfficherFormulaire] = useState(false)
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) })

  function chargerCours() {
    setIsLoading(true)
    setError('')
    return api
      .get('/cours/formateur/moi')
      .then((res) => setCours(res.data.data))
      .catch(() => setError('Impossible de charger vos formations pour le moment.'))
      .finally(() => setIsLoading(false))
  }

  useEffect(() => {
    chargerCours()
  }, [])

  async function onSubmit(values) {
    setServerError('')
    try {
      await api.post('/cours', values)
      reset()
      setAfficherFormulaire(false)
      await chargerCours()
    } catch (err) {
      setServerError(err.response?.data?.error ?? 'Une erreur est survenue, réessayez.')
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl">Mes formations</h1>
        <button
          type="button"
          onClick={() => setAfficherFormulaire((valeur) => !valeur)}
          className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary-dark"
        >
          {afficherFormulaire ? 'Annuler' : '+ Nouveau cours'}
        </button>
      </div>

      {afficherFormulaire && (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 max-w-xl space-y-4" noValidate>
          <div>
            <label htmlFor="titre" className="mb-1 block text-sm font-medium text-heading">
              Titre
            </label>
            <input
              id="titre"
              {...register('titre')}
              className="w-full rounded-md border border-body/30 px-4 py-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
            {errors.titre && <p className="mt-1 text-sm text-secondary">{errors.titre.message}</p>}
          </div>

          <div>
            <label htmlFor="description" className="mb-1 block text-sm font-medium text-heading">
              Description
            </label>
            <textarea
              id="description"
              rows={4}
              {...register('description')}
              className="w-full rounded-md border border-body/30 px-4 py-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
            {errors.description && (
              <p className="mt-1 text-sm text-secondary">{errors.description.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="categorie" className="mb-1 block text-sm font-medium text-heading">
                Catégorie
              </label>
              <input
                id="categorie"
                {...register('categorie')}
                className="w-full rounded-md border border-body/30 px-4 py-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
              {errors.categorie && (
                <p className="mt-1 text-sm text-secondary">{errors.categorie.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="prix" className="mb-1 block text-sm font-medium text-heading">
                Prix (FCFA, 0 = gratuit)
              </label>
              <input
                id="prix"
                type="number"
                min="0"
                {...register('prix')}
                className="w-full rounded-md border border-body/30 px-4 py-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
              {errors.prix && <p className="mt-1 text-sm text-secondary">{errors.prix.message}</p>}
            </div>
          </div>

          {serverError && <p className="text-sm text-secondary">{serverError}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-md bg-primary px-7 py-3 font-medium text-white transition hover:bg-primary-dark disabled:opacity-60"
          >
            {isSubmitting ? 'Création…' : 'Créer le cours (en brouillon)'}
          </button>
        </form>
      )}

      {isLoading && <p className="mt-8 text-body">Chargement…</p>}
      {error && <p className="mt-8 text-secondary">{error}</p>}

      {!isLoading && !error && cours.length === 0 && (
        <p className="mt-8 text-body">Vous n’avez pas encore créé de formation.</p>
      )}

      {!isLoading && !error && cours.length > 0 && (
        <div className="mt-8 space-y-4">
          {cours.map((unCours) => {
            const badge = BADGES_STATUT[unCours.statut] ?? BADGES_STATUT.BROUILLON
            return (
              <div
                key={unCours.id}
                className="flex items-center justify-between rounded-xl border border-body/10 bg-white p-5 shadow-[0_10px_30px_rgba(0,0,0,0.05)]"
              >
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.1em] text-primary">
                    {unCours.categorie}
                  </p>
                  {unCours.statut === 'PUBLIE' ? (
                    <Link to={`/cours/${unCours.id}`} className="mt-1 block text-lg hover:text-primary-dark">
                      {unCours.titre}
                    </Link>
                  ) : (
                    <p className="mt-1 text-lg">{unCours.titre}</p>
                  )}
                  <p className="mt-1 text-sm text-body">
                    {unCours._count.inscriptions} inscrit(s) ·{' '}
                    {unCours.prix === 0 ? 'Gratuit' : `${unCours.prix.toLocaleString('fr-FR')} FCFA`}
                  </p>
                </div>
                <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${badge.className}`}>
                  {badge.label}
                </span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
