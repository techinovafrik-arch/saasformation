import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../../lib/api'

const BADGES_STATUT = {
  ACTIVE: { label: 'En cours', className: 'bg-primary-soft text-primary-dark' },
  EN_ATTENTE: { label: 'Paiement en attente', className: 'bg-accent-soft text-accent' },
  TERMINEE: { label: 'Terminé', className: 'bg-surface text-heading' },
  ANNULEE: { label: 'Annulé', className: 'bg-secondary-soft text-secondary' },
}

export default function MesCours() {
  const [inscriptions, setInscriptions] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let annule = false

    api
      .get('/inscriptions/moi')
      .then((res) => {
        if (!annule) setInscriptions(res.data.data)
      })
      .catch(() => {
        if (!annule) setError('Impossible de charger vos cours pour le moment.')
      })
      .finally(() => {
        if (!annule) setIsLoading(false)
      })

    return () => {
      annule = true
    }
  }, [])

  return (
    <div>
      <h1 className="text-2xl">Mes cours</h1>
      <p className="mt-2 text-body">Vos formations en cours et terminées.</p>

      {isLoading && <p className="mt-8 text-body">Chargement…</p>}
      {error && <p className="mt-8 text-secondary">{error}</p>}

      {!isLoading && !error && inscriptions.length === 0 && (
        <p className="mt-8 text-body">
          Vous n’êtes inscrit à aucune formation pour le moment.{' '}
          <Link to="/catalogue" className="font-medium text-primary-dark">
            Parcourir le catalogue
          </Link>
        </p>
      )}

      {!isLoading && !error && inscriptions.length > 0 && (
        <div className="mt-8 space-y-4">
          {inscriptions.map((inscription) => {
            const badge = BADGES_STATUT[inscription.statut] ?? BADGES_STATUT.EN_ATTENTE
            return (
              <Link
                key={inscription.id}
                to={`/cours/${inscription.cours.id}`}
                className="flex items-center justify-between rounded-xl border border-body/10 bg-white p-5 shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.1em] text-primary">
                    {inscription.cours.categorie}
                  </p>
                  <h2 className="mt-1 text-lg">{inscription.cours.titre}</h2>
                </div>
                <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${badge.className}`}>
                  {badge.label}
                </span>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
