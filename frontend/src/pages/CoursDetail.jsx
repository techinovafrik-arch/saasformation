import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api } from '../lib/api'

export default function CoursDetail() {
  const { id } = useParams()
  const [cours, setCours] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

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
