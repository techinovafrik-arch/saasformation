# CLAUDE.md — TechInovaLearnHub

> Fichier de contexte projet lu automatiquement par Claude Code à chaque session.
> Nom commercial : **TechInovaLearnHub** (anciennement "TIAF formation platform" — renommage commercial uniquement, aucun changement de positionnement ni de stack).

---

## 1. Contexte projet

**Secteur** : Éducation / Formation professionnelle
**Organisation porteuse** : TECHNOLOGIE ET INNOVATION AFRIK (TIAF), Abidjan, Côte d'Ivoire

**Problème résolu** : Les organismes de formation gèrent aujourd'hui leurs cours, inscriptions et certifications sur Excel et par email. Pas de suivi en temps réel, beaucoup d'erreurs et de temps perdu.

**Solution** : Plateforme SaaS centralisée pour créer des formations, inscrire des apprenants, suivre la progression et délivrer des certificats.

**Positionnement** : plateforme **mono-organisme** (TIAF uniquement) — ce n'est pas une marketplace multi-organismes. Le rôle `super-admin` est un niveau de pilotage interne, pas une gestion multi-tenants.

---

## 2. Objectifs business

| Indicateur | Cible |
|---|---|
| Automatisation tâches administratives | 80% |
| Temps d'inscription | < 2 min |
| Taux de complétion des cours | Suivi via dashboard analytics |
| MVP | 8 semaines |
| V1 complète | 16 semaines |

---

## 3. Utilisateurs & rôles

| Rôle | Description |
|---|---|
| `super-admin` | Pilotage global TIAF (interne, pas multi-tenant) |
| `admin` | Gestion organisme : formateurs, catalogue, facturation |
| `formateur` | Création de contenu, suivi apprenants, animation |
| `apprenant` | Inscription, suivi de cours, obtention de certificats |

**Volumétrie cible** : 500 apprenants / 30 formateurs / 5 admins
**Niveau technique des utilisateurs** : débutant à intermédiaire → UI/UX doit rester guidée, peu de friction, conception **smartphone-first**, audience francophone.

---

## 4. Stack technique

### Frontend
- React 18 + Vite
- Tailwind CSS

### Backend
- Node.js 20 LTS + Express
- Prisma ORM
- PostgreSQL

### Authentification
- JWT
- 4 rôles : `super-admin`, `admin`, `formateur`, `apprenant`

### Validation
- Zod sur toutes les entrées API

### Hébergement
- **VPS unique Hostinger** : front + back + PostgreSQL sur la même machine (pas de séparation BDD au stade MVP)
- Conteneurisation **Docker** recommandée : isoler PostgreSQL dans son propre conteneur avec volume persistant séparé, même en cohabitation sur une seule machine (facilite une migration future vers une BDD dédiée sans réécriture)
- CI/CD : GitHub Actions → déploiement VPS via SSH ou Docker registry

### Variables d'environnement
- Fichiers `.env` séparés dev / staging / prod, jamais commités
- Clés à gérer : Stripe, CinetPay, PayDunya, Bunny Stream, SendGrid, Cloudinary/R2

### Monitoring (à prévoir V1)
- Sentry (suivi des erreurs)
- Uptime monitoring basique sur le VPS

---

## 5. Paiement — double rail

| Canal | Fournisseur | Cible |
|---|---|---|
| Local | CinetPay ou PayDunya | Mobile Money : Orange Money, MTN, Moov, Wave |
| International | Stripe | Cartes bancaires, diaspora, hors zone UEMOA |

**Architecture requise** : couche d'abstraction `PaymentProvider` côté backend pour router selon devise/origine du client, avec mapping unifié des statuts (chaque fournisseur a ses propres webhooks et formats de réponse).

---

## 6. Emails

- **SendGrid** (conservé tel quel, pas de migration vers Brevo)

---

## 7. Stockage fichiers

- Cloudflare R2 pour documents et fichiers généraux (pas de S3 brut)
- Cloudinary pour transformation à la volée des images (miniatures, bannières)

---

## 8. Vidéo — diffusion & production

### Diffusion (hébergement cours)
- **Bunny Stream** par défaut pour le MVP (HLS adaptatif, coût maîtrisé à l'échelle de 500 apprenants)
- Mux envisageable en V2 si besoin d'analytics vidéo avancées

### Production de contenu (côté formateurs, niveau débutant/intermédiaire)
- **OBS Studio** (gratuit) — capture écran + webcam
- **Loom** — alternative simple pour formateurs non-techniques
- **CapCut** ou **DaVinci Resolve** (gratuit) — montage post-production
- **Descript** — édition par transcription texte, génère aussi les sous-titres automatiquement

→ Combinaison recommandée pour la documentation formateur : **Loom + CapCut** (accessibilité maximale).

### Sous-titrage / accessibilité
- Descript ou génération auto Bunny Stream selon plan

---

## 9. Visuels (miniatures, supports, certificats)

- **Canva** — miniatures de cours, bannières, templates de certificats
- **Figma** — maquettage UI custom de la plateforme (pas le contenu pédagogique)
- **Cloudinary** — hébergement + transformation des images

---

## 10. Certificats

- Génération dynamique en PDF côté backend (`pdf-lib` ou `Puppeteer`)
- Template source exporté de Canva/Figma
- Personnalisation par apprenant : nom, date, score, QR code de vérification

---

## 11. Environnement de développement

| Élément | Détail |
|---|---|
| Éditeur | VS Code |
| Agent dev | Claude Code |
| Versioning | Git |
| Conteneurisation | Docker (services séparés : front, back, PostgreSQL) |
| CI/CD | GitHub Actions |

---

## 12. Conventions de code (héritées des standards TIAF)

- Architecture API REST, validation systématique Zod
- Authentification JWT avec middleware de contrôle de rôle par route
- Devise par défaut FCFA, formats de date FR, références institutionnelles ivoiriennes (FDFP/AGEFOP/OHADA/CNPS/DGI) si pertinent pour les modules de certification professionnelle
- Code et commentaires en français, conforme à l'usage TIAF

---

## 13. Points encore ouverts / à trancher en V1

- Choix précis de l'offre Hostinger (dimensionnement CPU/RAM selon charge streaming vidéo + BDD)
- Arbitrage Bunny Stream vs Mux si les besoins analytics évoluent en V2
- Stratégie de sauvegarde PostgreSQL sur VPS unique (cron + export vers R2 recommandé)

---

## 14. Historique de nommage

- **Ancien nom** : TIAF formation platform / plateforme e-learning TIAF
- **Nom actuel** : TechInovaLearnHub
- **Date de bascule** : juin 2026
- **Nature du changement** : commercial uniquement — stack, positionnement et architecture inchangés

## 15. Palette de couleurs

*"Palette de couleurs définie dans docs/03-ui-ux/PALETTE-EDUBLINK.md — toujours utiliser ces tokens, jamais de couleurs arbitraires hex en dur dans les composants"*.