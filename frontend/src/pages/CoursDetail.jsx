import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api } from '../lib/api'
import { useAuth } from '../contexts/AuthContext'

export default function CoursDetail() {
  const { id } = useParams()
  const { user, isAuthenticated } = useAuth()
  const [cours, setCours] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [inscription, setInscription] = useState({ statut: 'inactive', message: '' })

  useEffect(() => {
    let annule = false
    setIsLoading(true)
    setError('')

    api
      .get(`/cours/${id}`)
      .then((res) => {
        if (!annule) setCours(res.data)
      })
      .catch(() => {
        if (!annule) setError('Ce cours est introuvable ou n’est plus disponible.')
      })
      .finally(() => {
        if (!annule) setIsLoading(false)
      })

    return () => {
      annule = true
    }
  }, [id])

  async function handleInscription() {
    setInscription({ statut: 'chargement', message: '' })
    try {
      if (cours.prix === 0) {
        await api.post('/inscriptions', { coursId: id })
        setInscription({
          statut: 'succes',
          message: 'Inscription confirmée ! Retrouvez ce cours dans votre espace « Mes cours ».',
        })
      } else {
        const { data } = await api.post('/paiements/initier', { coursId: id })
        window.location.href = data.paymentUrl
      }
    } catch (err) {
      setInscription({
        statut: 'erreur',
        message:
          err.response?.data?.error ??
          'Impossible de finaliser l’inscription pour le moment, réessayez plus tard.',
      })
    }
  }

  if (isLoading) {
    return <p className="max-w-container mx-auto px-4 py-24 text-center text-body">Chargement…</p>
  }

  if (error || !cours) {
    return (
      <div className="max-w-container mx-auto px-4 py-24 text-center">
        <p className="text-secondary">{error}</p>
        <Link to="/catalogue" className="mt-4 inline-block font-medium text-primary-dark">
          ← Retour au catalogue
        </Link>
      </div>
    )
  }

  return (
    <main className="max-w-container mx-auto px-4 py-16 sm:px-6">
      <Link to="/catalogue" className="text-sm font-medium text-primary-dark">
        ← Retour au catalogue
      </Link>

      <p className="mt-6 text-xs font-medium uppercase tracking-[0.1em] text-primary">
        {cours.categorie}
      </p>
      <h1 className="mt-2 text-3xl">{cours.titre}</h1>
      <p className="mt-4 text-body">{cours.description}</p>
      <p className="mt-4 text-xl font-semibold text-secondary">
        {cours.prix === 0 ? 'Gratuit' : `${cours.prix.toLocaleString('fr-FR')} FCFA`}
      </p>

      <div className="mt-6">
        {!isAuthenticated && (
          <Link
            to="/connexion"
            state={{ from: `/cours/${id}` }}
            className="inline-block rounded-md bg-primary px-7 py-3 font-medium text-white transition hover:bg-primary-dark"
          >
            Se connecter pour s’inscrire
          </Link>
        )}

        {isAuthenticated && user.role === 'APPRENANT' && inscription.statut !== 'succes' && (
          <button
            type="button"
            onClick={handleInscription}
            disabled={inscription.statut === 'chargement'}
            className="rounded-md bg-primary px-7 py-3 font-medium text-white transition hover:bg-primary-dark disabled:opacity-60"
          >
            {inscription.statut === 'chargement'
              ? 'Traitement…'
              : cours.prix === 0
                ? "S'inscrire gratuitement"
                : 'Payer et s’inscrire'}
          </button>
        )}

        {inscription.statut === 'succes' && (
          <p className="font-medium text-primary-dark">{inscription.message}</p>
        )}
        {inscription.statut === 'erreur' && <p className="text-secondary">{inscription.message}</p>}
      </div>

      <h2 className="mt-10 text-xl">Programme du cours</h2>
      {cours.modules.length === 0 ? (
        <p className="mt-4 text-body">Le programme détaillé sera bientôt disponible.</p>
      ) : (
        <ol className="mt-4 space-y-2">
          {cours.modules.map((module) => (
            <li
              key={module.id}
              className="rounded-md border border-body/10 px-4 py-3 text-body"
            >
              {module.ordre}. {module.titre}
            </li>
          ))}
        </ol>
      )}
    </main>
  )
}
