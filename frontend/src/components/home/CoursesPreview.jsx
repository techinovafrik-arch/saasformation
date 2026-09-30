import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../../lib/api'

// Icônes + couleurs par catégorie (mêmes tokens que la charte, aucune couleur en dur).
// Catégorie inconnue -> style par défaut (icône livre générique).
const STYLE_PAR_CATEGORIE = {
  Informatique: {
    bg: 'bg-secondary-soft',
    fg: 'text-secondary',
    icon: (
      <>
        <path d="M9 8l-5 4 5 4" />
        <path d="M15 8l5 4-5 4" />
      </>
    ),
  },
  Comptabilité: {
    bg: 'bg-violet-soft',
    fg: 'text-violet',
    icon: <path d="M4 20V10M10 20V4M16 20v-7M4 20h16" />,
  },
  Langues: {
    bg: 'bg-accent-soft',
    fg: 'text-accent',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.5 4 5.7 4 9s-1.5 6.5-4 9c-2.5-2.5-4-5.7-4-9s1.5-6.5 4-9z" />
      </>
    ),
  },
  Bureautique: {
    bg: 'bg-primary-soft',
    fg: 'text-primary-dark',
    icon: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </>
    ),
  },
  'Certification professionnelle': {
    bg: 'bg-secondary-soft',
    fg: 'text-secondary',
    icon: (
      <>
        <circle cx="12" cy="9" r="5" />
        <path d="M9 13.5L7.5 21l4.5-2.5L16.5 21 15 13.5" />
      </>
    ),
  },
  Entrepreneuriat: {
    bg: 'bg-primary-soft',
    fg: 'text-primary-dark',
    icon: (
      <>
        <path d="M12 2c3 2 4.5 5 4.5 8.5 0 2-1 4-2 5l-.5 3-2-1.5-2 1.5-.5-3c-1-1-2-3-2-5C7.5 7 9 4 12 2z" />
        <circle cx="12" cy="10" r="1.5" />
      </>
    ),
  },
  'Développement personnel': {
    bg: 'bg-accent-soft',
    fg: 'text-accent',
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="12" cy="12" r="1" />
      </>
    ),
  },
  'Marketing digital': {
    bg: 'bg-violet-soft',
    fg: 'text-violet',
    icon: (
      <>
        <path d="M3 10v4h3l6 4V6l-6 4H3z" />
        <path d="M15 9c1 1 1 5 0 6" />
        <path d="M18 7c2 2 2 8 0 10" />
      </>
    ),
  },
}

const STYLE_PAR_DEFAUT = {
  bg: 'bg-surface',
  fg: 'text-body',
  icon: (
    <>
      <path d="M4 5.5c0-1 .8-1.5 2-1.5h6v15H6c-1.2 0-2 .5-2 1.5v-15z" />
      <path d="M20 5.5c0-1-.8-1.5-2-1.5h-6v15h6c1.2 0 2 .5 2 1.5v-15z" />
    </>
  ),
}

export default function CoursesPreview() {
  const [cours, setCours] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let annule = false

    api
      .get('/cours', { params: { limit: 4 } })
      .then((res) => {
        if (!annule) setCours(res.data.data)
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
  }, [])

  if (!isLoading && !error && cours.length === 0) {
    return null
  }

  return (
    <section className="bg-white py-20">
      <div className="max-w-container mx-auto px-4 sm:px-6">
        <div className="mx-auto max-w-xl text-center">
          <span className="text-sm font-medium uppercase tracking-[0.1em] text-primary">
            Nos formations
          </span>
          <h2 className="mt-3 text-3xl">
            Découvrez nos <span className="text-secondary">formations</span>
          </h2>
          <p className="mt-4 text-body">
            Un catalogue pensé pour la bureautique, le numérique, les langues et la gestion
            d'entreprise.
          </p>
        </div>

        {isLoading && <p className="mt-12 text-center text-body">Chargement…</p>}
        {error && <p className="mt-12 text-center text-secondary">{error}</p>}

        {!isLoading && !error && (
          <>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {cours.map((unCours) => {
                const style = STYLE_PAR_CATEGORIE[unCours.categorie] ?? STYLE_PAR_DEFAUT
                return (
                  <Link
                    key={unCours.id}
                    to={`/cours/${unCours.id}`}
                    className="flex gap-5 rounded-xl border border-body/10 bg-white p-5 shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <span
                      className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-lg ${style.bg}`}
                    >
                      <svg
                        width="32"
                        height="32"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={style.fg}
                      >
                        {style.icon}
                      </svg>
                    </span>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <span className={`text-xs font-medium uppercase tracking-[0.06em] ${style.fg}`}>
                        {unCours.categorie}
                      </span>
                      <h3 className="mt-1 line-clamp-2 text-base font-semibold text-heading">
                        {unCours.titre}
                      </h3>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <span className="text-xs text-body">
                          Par {unCours.formateur.prenom} {unCours.formateur.nom}
                        </span>
                        <span
                          className={`shrink-0 font-semibold ${
                            unCours.prix === 0 ? 'text-primary-dark' : 'text-secondary'
                          }`}
                        >
                          {unCours.prix === 0 ? 'Gratuit' : `${unCours.prix.toLocaleString('fr-FR')} FCFA`}
                        </span>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>

            <div className="mt-12 flex justify-center">
              <Link
                to="/catalogue"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-7 py-3.5 font-medium text-white transition hover:bg-primary-dark"
              >
                Voir toutes les formations
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
