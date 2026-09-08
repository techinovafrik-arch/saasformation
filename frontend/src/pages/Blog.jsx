// Page Blog : aucun article n'existe encore côté backend (pas de modèle Prisma dédié).
// Placeholder honnête plutôt que du faux contenu — à remplacer quand le blog sera construit.
export default function Blog() {
  return (
    <main className="max-w-container mx-auto px-4 py-16 text-center sm:px-6">
      <p className="text-sm font-medium uppercase tracking-[0.1em] text-primary">Ressources</p>
      <h1 className="mt-2 text-3xl sm:text-4xl">
        Conseils pour votre <span className="text-secondary">carrière</span>
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-body">
        Le blog de TechInovaLearnHub arrive bientôt : conseils de carrière, actualités du
        numérique et de l'entrepreneuriat en Côte d'Ivoire.
      </p>
    </main>
  )
}
