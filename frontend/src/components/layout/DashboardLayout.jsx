import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

// Liens de navigation propres à chaque rôle (en plus du lien "Tableau de bord" commun).
const LIENS_PAR_ROLE = {
  APPRENANT: [{ to: '/dashboard/mes-cours', label: 'Mes cours' }],
  FORMATEUR: [{ to: '/dashboard/formateur/cours', label: 'Mes formations' }],
  ADMIN: [{ to: '/dashboard/admin', label: 'Administration' }],
}

function lienClasses({ isActive }) {
  return [
    'block rounded-md px-4 py-2.5 text-sm font-medium transition',
    isActive ? 'bg-primary-soft text-primary-dark' : 'text-body hover:bg-surface',
  ].join(' ')
}

export default function DashboardLayout() {
  const { user, logout } = useAuth()
  const liens = LIENS_PAR_ROLE[user.role] ?? []

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 shrink-0 border-r border-body/10 bg-surface px-4 py-8">
        <p className="px-4 text-sm font-medium text-heading">
          {user.prenom} {user.nom}
        </p>
        <p className="px-4 text-xs uppercase tracking-[0.1em] text-primary">{user.role}</p>

        <nav className="mt-8 space-y-1">
          <NavLink to="/dashboard" end className={lienClasses}>
            Tableau de bord
          </NavLink>
          {liens.map((lien) => (
            <NavLink key={lien.to} to={lien.to} className={lienClasses}>
              {lien.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={logout}
          className="mt-8 px-4 text-sm font-medium text-secondary"
        >
          Se déconnecter
        </button>
      </aside>

      <main className="flex-1 px-8 py-8">
        <Outlet />
      </main>
    </div>
  )
}
