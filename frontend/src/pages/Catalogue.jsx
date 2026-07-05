import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { api } from '../lib/api'

export default function Catalogue() {
  const [searchParams] = useSearchParams()
  const categorie = searchParams.get('categorie') ?? ''
  const [data, setData] = useState({ data: [], total: 0, page: 1, totalPages: 1 })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let annule = false
    setIsLoading(true)
    setError('')

    api
      .get('/cours', { params: categorie ? { categorie } : undefined })
      .then((res) => {
        if (!annule) setData(res.data)
      })
      .catch(() => {
        if (!annule) setError('Impossible de charger les formations pour le moment.')
      })
      .finally(() => {
        if (!annule) setIsLoading(false)
      })

    return () => {
      annule = true
    }
  }, [categorie])

  return (
    <main className="max-w-container mx-auto px-4 py-16 sm:px-6">
      <h1 className="text-center text-3xl">Nos formations</h1>

      {isLoading && <p className="mt-8 text-center text-body">Chargement…</p>}
      {error && <p className="mt-8 text-center text-secondary">{error}</p>}

      {!isLoading && !error && data.data.length === 0 && (
        <p className="mt-8 text-center text-body">Aucune formation disponible pour le moment.</p>
      )}

      {!isLoading && !error && data.data.length > 0 && (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.data.map((cours) => (
            <Link
              key={cours.id}
              to={`/cours/${cours.id}`}
              className="rounded-xl border border-body/10 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition hover:-translate-y-1 hover:shadow-lg"
            >
              <p className="text-xs font-medium uppercase tracking-[0.1em] text-primary">
                {cours.categorie}
              </p>
              <h2 className="mt-2 text-xl">{cours.titre}</h2>
              <p className="mt-2 line-clamp-2 text-sm text-body">{cours.description}</p>
              <p className="mt-4 font-semibold text-secondary">
                {cours.prix === 0 ? 'Gratuit' : `${cours.prix.toLocaleString('fr-FR')} FCFA`}
              </p>
            </Link>
          ))}
        </div>
      )}
    </main>
  )
}
