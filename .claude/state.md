# État du projet — TechInovaLearnHub

Dernière mise à jour : 2026-07-05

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

### Frontend (Vite + React 18 + Tailwind)
- Charte design : palette teal/corail/orange (voir `frontend/CLAUDE.md`, réconcilié avec le docx EduBlink de référence).
- Libs : react-router-dom v6, axios, react-hook-form, zod, @hookform/resolvers.
- `lib/api.js` : instance Axios + intercepteur `Authorization: Bearer` depuis `localStorage`.
- `AuthContext` (user/token/login/logout/isAuthenticated/isLoading), `PrivateRoute` (redirect + mémorisation de la page d'origine, page 403 par rôle).
- Pages fonctionnelles (branchées sur la vraie API) : Landing, Connexion, Inscription, Catalogue, CoursDetail.
- Dashboard : layout avec sidebar par rôle ; sous-pages `mes-cours` (APPRENANT), `formateur/cours` (FORMATEUR), `admin` (ADMIN) — **placeholders**, aucun endpoint backend correspondant n'existe encore.

## Ce qui reste (prochaines étapes probables)

- Endpoints backend pour alimenter les pages dashboard : "mes inscriptions" (apprenant), "mes cours créés" (formateur), stats/gestion (admin).
- Décider si `SUPER_ADMIN` doit aussi accéder à `/dashboard/admin` (actuellement exclu, question posée à l'utilisateur, sans réponse tranchée).
- Renseigner les vraies clés CinetPay/SendGrid dès obtention, puis retester le flux paiement de bout en bout (webhook confirmé + email réel).
- Modules `Module` (contenu de cours) et `Certificat` : schéma Prisma prêt, aucune route backend encore écrite.
- Reste à construire : composants primitifs `ui/` (Button, Card, Input...) mentionnés dans la charte design mais jamais créés — les pages actuelles utilisent des éléments HTML stylés directement.

## Points ouverts

- Aucun test automatisé (unit/e2e) — toutes les vérifications de cette session ont été faites manuellement via curl/scripts Node.
- Pas d'accès navigateur dans l'environnement de dev actuel : le rendu visuel des pages frontend n'a jamais été vérifié à l'œil, seulement via build + tests d'intégration API directs.
