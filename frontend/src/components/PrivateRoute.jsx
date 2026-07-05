import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

/**
 * Garde de route : redirige vers /connexion si non authentifié, affiche une page
 * 403 si le rôle de l'utilisateur ne figure pas dans `allowedRoles`.
 */
export function PrivateRoute({ allowedRoles }) {
  const { isAuthenticated, isLoading, user } = useAuth()
  const location = useLocation()

  if (isLoading) {
    return (
      <div className="max-w-container mx-auto px-4 py-24 text-center text-body">
        Chargement…
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/connexion" state={{ from: location.pathname }} replace />
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="max-w-container mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl">403 — Accès refusé</h1>
        <p className="mt-4 text-body">
          Vous n’avez pas les autorisations nécessaires pour accéder à cette page.
        </p>
      </div>
    )
  }

  return <Outlet />
}
