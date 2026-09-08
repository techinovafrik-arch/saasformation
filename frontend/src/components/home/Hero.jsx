import { Link } from 'react-router-dom'

// Section d'accueil (héro) : présentation de la plateforme + appels à l'action
// principaux. Décor purement visuel (aria-hidden), aucune photo réelle disponible
// pour le moment donc un visuel graphique en teintes de marque en attendant.
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary">
      <svg
        aria-hidden="true"
        className="absolute left-6 top-10 opacity-40 sm:left-10"
        width="90"
        height="90"
        viewBox="0 0 90 90"
        fill="none"
      >
        <g fill="white" fillOpacity="0.35">
          <circle cx="5" cy="5" r="3" />
          <circle cx="25" cy="5" r="3" />
          <circle cx="45" cy="5" r="3" />
          <circle cx="5" cy="25" r="3" />
          <circle cx="25" cy="25" r="3" />
          <circle cx="45" cy="25" r="3" />
          <circle cx="5" cy="45" r="3" />
          <circle cx="25" cy="45" r="3" />
          <circle cx="45" cy="45" r="3" />
        </g>
      </svg>

      <div className="max-w-container relative mx-auto flex flex-col items-center gap-12 px-4 py-16 sm:px-6 lg:flex-row lg:items-center lg:gap-16 lg:py-24">
        <div className="flex-1 text-center lg:text-left">
          <span className="inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium uppercase tracking-[0.1em] text-accent">
            TechInovaLearnHub
          </span>

          <h1 className="mt-5 text-3xl leading-tight text-white sm:text-4xl lg:text-[46px]">
            Des formations professionnelles certifiantes,{' '}
            <span className="text-secondary">100% en ligne</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-white/85 lg:mx-0">
            Apprenez à votre rythme avec des formateurs expérimentés, obtenez vos certificats et
            développez vos compétences depuis votre smartphone.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
            <Link
              to="/catalogue"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-7 py-3.5 font-medium text-heading transition hover:brightness-95"
            >
              Voir les formations
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              to="/inscription"
              className="inline-flex items-center justify-center rounded-md border border-white/50 px-7 py-3.5 font-medium text-white transition hover:bg-white/10"
            >
              Créer un compte
            </Link>
          </div>
        </div>

        <div className="relative flex flex-1 justify-center">
          <div className="relative flex h-[300px] w-[300px] items-center justify-center rounded-3xl border border-white/25 bg-gradient-to-br from-white/20 to-white/5 sm:h-[360px] sm:w-[360px]">
            <svg width="130" height="130" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 9l10-4.5L22 9l-10 4.5L2 9z" />
              <path d="M6 11v5c0 1.3 2.7 3 6 3s6-1.7 6-3v-5" />
              <path d="M22 9v6" />
            </svg>
            <div aria-hidden="true" className="absolute inset-3 scale-110 rounded-3xl border-2 border-dashed border-secondary/60" />
            <div aria-hidden="true" className="absolute -bottom-4 -left-4 h-14 w-14 rounded-full bg-accent" />
          </div>

          <div className="absolute left-0 top-2 flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.12)] sm:-left-6">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-soft">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0DA588" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2.5" y="6" width="14" height="12" rx="2" />
                <path d="M16.5 10l5-3v10l-5-3" />
              </svg>
            </span>
            <span className="text-sm font-medium leading-tight text-heading">
              Cours vidéo
              <br />à la demande
            </span>
          </div>

          <div className="absolute bottom-4 right-0 flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.12)] sm:-right-6">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/15">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F5A623" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="12" rx="2" />
                <path d="M7 20l2-3M17 20l-2-3" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </span>
            <span className="text-sm font-medium leading-tight text-heading">
              Certificat à<br />l'issue du cours
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
