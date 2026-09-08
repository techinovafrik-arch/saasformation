import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

// Liens communs à tout le public (non connecté ou connecté) : uniquement des routes
// qui existent réellement dans l'app, pas de lien mort (pas de "Formateurs" tant que
// cette page n'existe pas).
const LIENS_PUBLICS = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/catalogue', label: 'Formations' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

function navLinkClasses({ isActive }) {
  return [
    'text-sm font-medium transition',
    isActive ? 'text-primary-dark' : 'text-heading hover:text-primary-dark',
  ].join(' ')
}

export default function Header() {
  const { user, isAuthenticated, logout } = useAuth()
  const [menuOuvert, setMenuOuvert] = useState(false)

  function fermerMenu() {
    setMenuOuvert(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-body/10 bg-white">
      <div className="max-w-container mx-auto flex h-[72px] items-center justify-between px-4 sm:px-6">
        <Link to="/" onClick={fermerMenu} className="flex items-center gap-2">
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-primary"
          >
            <path d="M2 9l10-4.5L22 9l-10 4.5L2 9z" />
            <path d="M6 11v5c0 1.3 2.7 3 6 3s6-1.7 6-3v-5" />
            <path d="M22 9v6" />
          </svg>
          <span className="text-lg font-semibold text-heading">
            Tech<span className="text-primary">InovaLearnHub</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {LIENS_PUBLICS.map((lien) => (
            <NavLink key={lien.to} to={lien.to} end={lien.end} className={navLinkClasses}>
              {lien.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          {isAuthenticated ? (
            <>
              <span className="text-sm text-body">
                Bonjour, <span className="font-medium text-heading">{user.prenom}</span>
              </span>
              <Link
                to="/dashboard"
                className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary-dark"
              >
                Tableau de bord
              </Link>
              <button
                type="button"
                onClick={logout}
                className="text-sm font-medium text-secondary"
              >
                Se déconnecter
              </button>
            </>
          ) : (
            <>
              <Link to="/connexion" className="text-sm font-medium text-heading hover:text-primary-dark">
                Connexion
              </Link>
              <Link
                to="/inscription"
                className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary-dark"
              >
                Créer un compte
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMenuOuvert((valeur) => !valeur)}
          aria-label={menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOuvert}
          className="flex h-10 w-10 items-center justify-center text-heading md:hidden"
        >
          {menuOuvert ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {menuOuvert && (
        <div className="border-t border-body/10 px-4 py-4 md:hidden sm:px-6">
          <nav className="flex flex-col gap-1">
            {LIENS_PUBLICS.map((lien) => (
              <NavLink
                key={lien.to}
                to={lien.to}
                end={lien.end}
                onClick={fermerMenu}
                className={({ isActive }) =>
                  [
                    'rounded-md px-3 py-2.5 text-sm font-medium',
                    isActive ? 'bg-primary-soft text-primary-dark' : 'text-heading',
                  ].join(' ')
                }
              >
                {lien.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2 border-t border-body/10 pt-4">
            {isAuthenticated ? (
              <>
                <span className="px-3 text-sm text-body">
                  Bonjour, <span className="font-medium text-heading">{user.prenom}</span>
                </span>
                <Link
                  to="/dashboard"
                  onClick={fermerMenu}
                  className="rounded-md bg-primary px-3 py-2.5 text-center text-sm font-medium text-white"
                >
                  Tableau de bord
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    fermerMenu()
                    logout()
                  }}
                  className="rounded-md px-3 py-2.5 text-center text-sm font-medium text-secondary"
                >
                  Se déconnecter
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/connexion"
                  onClick={fermerMenu}
                  className="rounded-md px-3 py-2.5 text-center text-sm font-medium text-heading"
                >
                  Connexion
                </Link>
                <Link
                  to="/inscription"
                  onClick={fermerMenu}
                  className="rounded-md bg-primary px-3 py-2.5 text-center text-sm font-medium text-white"
                >
                  Créer un compte
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
