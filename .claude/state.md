# État du projet — TechInovaLearnHub

Dernière mise à jour : 2026-09-02

## Ce qui est fait

### Infra / monorepo
- npm workspaces racine (`backend`, `frontend`), scripts `dev` concurrents, Prisma piloté depuis la racine.
- PostgreSQL local configuré (`techinovalearnhub`), `.env` opérationnel (DB, JWT, placeholders CinetPay/SendGrid).

### Base de données (Prisma)
- Modèles : `User` (rôles SUPER_ADMIN/ADMIN/FORMATEUR/APPRENANT), `Cours`, `Module`, `Inscription`, `Paiement`, `Certificat`.
- 4 migrations appliquées (init, split nom/prénom, catégorie+image sur Cours, référence sur Paiement).

### Backend (Express, MVC : routes/controllers/services/middlewares)
- Infra commune : Zod `validate()`, `errorHandler` centralisé, `AppError`, `asyncHandler`, Helmet, CORS (origine `localhost:5173`).
- **Auth** : register (rôle limité à FORMATEUR/APPRENANT, jamais ADMIN/SUPER_ADMIN en auto-inscription), login, `/me`, `authMiddleware` + `roleGuard(roles)`.
- **Cours** : liste paginée publique (cours `PUBLIE` uniquement, filtre catégorie), détail avec modules, création (FORMATEUR/ADMIN/SUPER_ADMIN), modification (propriétaire ou admin), suppression (ADMIN/SUPER_ADMIN).
- **Paiement CinetPay** : `/initier` (APPRENANT, crée Inscription EN_ATTENTE), `/webhook` (secret partagé en query string + revérification serveur-à-serveur via l'API CinetPay avant d'activer l'inscription et d'envoyer l'email SendGrid).
  - ⚠️ Clés réelles `CINETPAY_API_KEY`/`CINETPAY_SITE_ID`/`SENDGRID_API_KEY` pas encore obtenues — tout est câblé et testé jusqu'à la frontière réseau externe (pas au-delà, pas d'accès internet dans l'environnement de dev).
- **Inscriptions** (nouveau) : `GET /inscriptions/moi` (APPRENANT, liste ses inscriptions + cours), `POST /inscriptions` (inscription directe, réservée aux cours gratuits `prix === 0` — les cours payants restent exclusivement gérés par le flux CinetPay ci-dessus).
- **Cours — espace formateur** (nouveau) : `GET /cours/formateur/moi` (FORMATEUR/ADMIN/SUPER_ADMIN, tous ses cours quel que soit le statut, avec nombre d'inscrits).
- **Admin** (nouveau, `/api/admin/*`, réservé ADMIN/SUPER_ADMIN) : `GET /stats` (effectifs par rôle, cours par statut, inscriptions actives, revenu cumulé), `GET /utilisateurs`, `GET /cours` (tous statuts, avec formateur). La modification de statut d'un cours réutilise `PUT /cours/:id` existant.
- **Seed de démonstration** : `prisma/seed.js` (`npm run db:seed`, idempotent) — 1 admin, 2 formateurs, 2 apprenants, 6 cours (mix gratuit/payant, publié/brouillon), inscriptions couvrant tous les statuts. Mot de passe unique : `Demo1234!`.

### Frontend (Vite + React 18 + Tailwind)
- Charte design : palette teal/corail/orange (voir `frontend/CLAUDE.md`, réconcilié avec le docx EduBlink de référence).
- Libs : react-router-dom v6, axios, react-hook-form, zod, @hookform/resolvers.
- `lib/api.js` : instance Axios + intercepteur `Authorization: Bearer` depuis `localStorage`.
- `AuthContext` (user/token/login/logout/isAuthenticated/isLoading), `PrivateRoute` (redirect + mémorisation de la page d'origine, page 403 par rôle).
- Pages fonctionnelles (branchées sur la vraie API) : Landing, Connexion, Inscription, Catalogue, CoursDetail.
- **CoursDetail** : bouton d'inscription branché (inscription directe si gratuit, redirection CinetPay si payant ; invite à se connecter si anonyme).
- Dashboard : layout avec sidebar par rôle ; sous-pages désormais **fonctionnelles** et branchées sur la vraie API :
  - `mes-cours` (APPRENANT) : liste des inscriptions avec badge de statut.
  - `formateur/cours` (FORMATEUR) : liste des cours créés (statut, nombre d'inscrits) + formulaire de création.
  - `admin` (ADMIN) : tuiles de stats, tableau des cours avec sélecteur de statut, tableau des utilisateurs.
- Vérifié visuellement (Playwright headless, capture d'écran des 5 parcours + interactions formulaire/inscription) : rendu conforme à la charte, aucune erreur console.

## Ce qui reste (prochaines étapes probables)

- Décider si `SUPER_ADMIN` doit aussi accéder à `/dashboard/admin` (actuellement exclu, question posée à l'utilisateur, sans réponse tranchée).
- Renseigner les vraies clés CinetPay/SendGrid dès obtention, puis retester le flux paiement de bout en bout (webhook confirmé + email réel) — le bouton "Payer et s'inscrire" est câblé mais échouera tant que les clés ne sont pas renseignées.
- Modules `Module` (contenu de cours) et `Certificat` : schéma Prisma prêt, endpoints CRUD dédiés pas encore écrits (le formateur ne peut pas encore ajouter/éditer des modules depuis l'UI, uniquement via le seed).
- Admin : lecture seule sur les utilisateurs pour l'instant (pas de changement de rôle depuis l'UI) — à étoffer si besoin métier confirmé.
- Reste à construire : composants primitifs `ui/` (Button, Card, Input...) mentionnés dans la charte design mais jamais créés — les pages actuelles utilisent des éléments HTML stylés directement.

## Points ouverts

- Aucun test automatisé (unit/e2e) — toutes les vérifications de cette session ont été faites manuellement via curl/scripts Node + Playwright headless ponctuel (pas encore de suite de tests dans le repo).
