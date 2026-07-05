import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <main className="max-w-container mx-auto px-4 py-16 text-center sm:px-6">
      <p className="text-sm font-medium uppercase tracking-[0.1em] text-primary">
        TechInovaLearnHub
      </p>
      <h1 className="mt-2 text-3xl sm:text-4xl">
        Formations professionnelles certifiantes, <span className="text-secondary">100% en ligne</span>
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-body">
        Apprenez à votre rythme avec des formateurs expérimentés, obtenez vos certificats et
        développez vos compétences depuis votre smartphone.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link
          to="/catalogue"
          className="rounded-md bg-primary px-7 py-3.5 font-medium text-white transition hover:bg-primary-dark"
        >
          Voir les formations
        </Link>
        <Link
          to="/inscription"
          className="rounded-md border border-primary px-7 py-3.5 font-medium text-primary-dark transition hover:bg-primary-soft"
        >
          Créer un compte
        </Link>
      </div>
    </main>
  )
}
