import { useAuth } from '../../contexts/AuthContext'

export default function DashboardHome() {
  const { user } = useAuth()

  return (
    <div>
      <h1 className="text-2xl">Bienvenue, {user.prenom}</h1>
      <p className="mt-2 text-body">{user.email}</p>
    </div>
  )
}
