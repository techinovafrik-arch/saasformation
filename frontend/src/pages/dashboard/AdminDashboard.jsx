import { useEffect, useState } from 'react'
import { api } from '../../lib/api'

const LABELS_ROLE = { SUPER_ADMIN: 'Super admin', ADMIN: 'Admin', FORMATEUR: 'Formateur', APPRENANT: 'Apprenant' }
const STATUTS_COURS = ['BROUILLON', 'PUBLIE', 'ARCHIVE']

function Tuile({ label, valeur }) {
  return (
    <div className="rounded-xl border border-body/10 bg-white p-5 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
      <p className="text-sm text-body">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-heading">{valeur}</p>
    </div>
  )
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [utilisateurs, setUtilisateurs] = useState([])
  const [cours, setCours] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [enregistrementId, setEnregistrementId] = useState('')

  function chargerTout() {
    setIsLoading(true)
    setError('')
    return Promise.all([
      api.get('/admin/stats').then((res) => setStats(res.data)),
      api.get('/admin/utilisateurs').then((res) => setUtilisateurs(res.data.data)),
      api.get('/admin/cours').then((res) => setCours(res.data.data)),
    ])
      .catch(() => setError('Impossible de charger les données d’administration pour le moment.'))
      .finally(() => setIsLoading(false))
  }

  useEffect(() => {
    chargerTout()
  }, [])

  async function changerStatut(coursId, statut) {
    setEnregistrementId(coursId)
    try {
      await api.put(`/cours/${coursId}`, { statut })
      setCours((liste) => liste.map((c) => (c.id === coursId ? { ...c, statut } : c)))
    } catch {
      setError('Impossible de modifier le statut de ce cours.')
    } finally {
      setEnregistrementId('')
    }
  }

  if (isLoading) return <p className="text-body">Chargement…</p>
  if (error) return <p className="text-secondary">{error}</p>

  return (
    <div>
      <h1 className="text-2xl">Administration</h1>
      <p className="mt-2 text-body">Pilotage des utilisateurs, des formations et des statistiques de la plateforme.</p>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Tuile label="Apprenants" valeur={stats.utilisateursParRole.APPRENANT ?? 0} />
        <Tuile label="Formateurs" valeur={stats.utilisateursParRole.FORMATEUR ?? 0} />
        <Tuile label="Inscriptions actives" valeur={stats.inscriptionsActives} />
        <Tuile label="Revenu cumulé" valeur={`${stats.revenuTotal.toLocaleString('fr-FR')} FCFA`} />
      </div>

      <h2 className="mt-10 text-xl">Formations ({cours.length})</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-body/10 text-body">
              <th className="py-2 pr-4 font-medium">Titre</th>
              <th className="py-2 pr-4 font-medium">Formateur</th>
              <th className="py-2 pr-4 font-medium">Prix</th>
              <th className="py-2 pr-4 font-medium">Statut</th>
            </tr>
          </thead>
          <tbody>
            {cours.map((unCours) => (
              <tr key={unCours.id} className="border-b border-body/10">
                <td className="py-3 pr-4">{unCours.titre}</td>
                <td className="py-3 pr-4 text-body">
                  {unCours.formateur.prenom} {unCours.formateur.nom}
                </td>
                <td className="py-3 pr-4 text-body">
                  {unCours.prix === 0 ? 'Gratuit' : `${unCours.prix.toLocaleString('fr-FR')} FCFA`}
                </td>
                <td className="py-3 pr-4">
                  <select
                    value={unCours.statut}
                    disabled={enregistrementId === unCours.id}
                    onChange={(e) => changerStatut(unCours.id, e.target.value)}
                    className="rounded-md border border-body/30 px-2 py-1.5 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {STATUTS_COURS.map((statut) => (
                      <option key={statut} value={statut}>
                        {statut}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 text-xl">Utilisateurs ({utilisateurs.length})</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead>
            <tr className="border-b border-body/10 text-body">
              <th className="py-2 pr-4 font-medium">Nom</th>
              <th className="py-2 pr-4 font-medium">Email</th>
              <th className="py-2 pr-4 font-medium">Rôle</th>
            </tr>
          </thead>
          <tbody>
            {utilisateurs.map((utilisateur) => (
              <tr key={utilisateur.id} className="border-b border-body/10">
                <td className="py-3 pr-4">
                  {utilisateur.prenom} {utilisateur.nom}
                </td>
                <td className="py-3 pr-4 text-body">{utilisateur.email}</td>
                <td className="py-3 pr-4 text-body">{LABELS_ROLE[utilisateur.role]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
