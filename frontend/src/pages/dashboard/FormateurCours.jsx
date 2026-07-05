// Placeholder : nécessite un endpoint backend filtrant les cours par formateurId
// (GET /api/cours ne filtre aujourd'hui que par catégorie et statut PUBLIE).
export default function FormateurCours() {
  return (
    <div>
      <h1 className="text-2xl">Mes formations</h1>
      <p className="mt-4 text-body">
        La gestion de vos cours créés (brouillons, publiés, archivés) apparaîtra ici.
      </p>
    </div>
  )
}
