// Page Contact : coordonnées réelles uniquement (pas de formulaire tant qu'aucun
// endpoint backend ne les traite — un faux formulaire serait non fonctionnel).
export default function Contact() {
  return (
    <main className="max-w-container mx-auto px-4 py-16 text-center sm:px-6">
      <p className="text-sm font-medium uppercase tracking-[0.1em] text-primary">Contact</p>
      <h1 className="mt-2 text-3xl sm:text-4xl">Une question ? Écrivez-nous</h1>
      <p className="mx-auto mt-4 max-w-xl text-body">
        L'équipe TechInovaLearnHub (TECHNOLOGIE ET INNOVATION AFRIK) vous répond volontiers.
      </p>

      <div className="mx-auto mt-10 flex max-w-md flex-col gap-4">
        <div className="rounded-xl border border-body/10 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
          <p className="text-sm font-medium uppercase tracking-[0.08em] text-body">Email</p>
          <a
            href="mailto:contact@techinovalearnhub.ci"
            className="mt-1 block text-lg font-medium text-primary-dark"
          >
            contact@techinovalearnhub.ci
          </a>
        </div>

        <div className="rounded-xl border border-body/10 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
          <p className="text-sm font-medium uppercase tracking-[0.08em] text-body">Adresse</p>
          <p className="mt-1 text-lg">Abidjan, Côte d'Ivoire</p>
        </div>
      </div>
    </main>
  )
}
