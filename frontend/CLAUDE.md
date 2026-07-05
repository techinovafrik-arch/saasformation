#  Design Frontend · SaaS Formation (TechInovaLearnHub)

> **Portée de ce fichier** : conventions de design du frontend uniquement (UI, charte graphique, composants visuels, layout).
> Il complète le `CLAUDE.md` global du projet (stack, backend, API) et **prime sur lui pour tout ce qui touche au design**.
> **Référence visuelle officielle** : thème EduBlink (https://demo.edublink.co/) — documenté dans `docs/Reference_Design_EduBlink_Homepage.docx`.

---

## 1. Contexte & principes directeurs

- Plateforme e-learning mono-organisme pour TIAF, cible : apprenants et formateurs francophones (Côte d'Ivoire / Afrique de l'Ouest).
- Le design s'inspire d'EduBlink : **moderne, chaleureux, éducatif, rassurant** — jamais froid ni "corporate bancaire".
- Toute l'interface est en **français** ; le code (composants, variables, classes) est en **anglais**.
- Devise affichée : **FCFA** (jamais $ ni €). Format : `25 000 FCFA` (espace insécable comme séparateur de milliers, devise après le montant).
- Mobile-first obligatoire : la majorité des apprenants accèdent via smartphone en connexion 3G/4G.

## 2. Palette de couleurs (source de vérité)

Ne jamais utiliser de couleur hors de cette palette sans validation explicite.

| Token | Hex | Usage |
| --- | --- | --- |
| `primary` (teal) | `#1AB69D` | Boutons principaux, liens, badges, icônes actives, accents de marque |
| `primary-dark` | `#0DA588` | Hover boutons, dégradés teal (`#1AB69D → #0DA588`) |
| `secondary` (corail) | `#EE4A62` | Prix, mots-clés en surbrillance dans les titres, alertes commerciales |
| `accent` (orange) | `#F5A623` | Coches de listes, étoiles de notation, highlights secondaires |
| `heading` | `#181818` | Titres et texte principal (quasi-noir, jamais #000 pour le texte) |
| `body` | `#6B7385` | Texte courant, sous-titres, méta-informations |
| `surface` | `#F3F6F8` | Fond des sections alternées, fond du footer |
| `white` | `#FFFFFF` | Fond des cartes et sections principales |
| `dark` | `#000000` | Barre supérieure (topbar) et barre de copyright uniquement |

Couleurs pastel pour les cartes de catégories (fonds uniquement, rotation cyclique) :
`#E6F7F1` (vert), `#FBE9EC` (rose), `#FFF8E6` (jaune), `#F1EEFB` (violet).

Couleurs sémantiques dérivées : succès = teal, erreur = corail, avertissement = orange, info = violet `#8C6FF0`.

### Configuration Tailwind (extrait obligatoire de `tailwind.config.js`)

```js
theme: {
  extend: {
    colors: {
      primary: { DEFAULT: '#1AB69D', dark: '#0DA588', soft: '#E6F7F1' },
      secondary: { DEFAULT: '#EE4A62', soft: '#FBE9EC' },
      accent: { DEFAULT: '#F5A623', soft: '#FFF8E6' },
      heading: '#181818',
      body: '#6B7385',
      surface: '#F3F6F8',
      violet: { DEFAULT: '#8C6FF0', soft: '#F1EEFB' },
    },
    fontFamily: {
      heading: ['"League Spartan"', 'Spartan', 'sans-serif'],
      sans: ['Poppins', 'system-ui', 'sans-serif'],
    },
  },
}
```

## 3. Typographie

| Rôle | Police | Graisse | Tailles indicatives |
| --- | --- | --- | --- |
| Titres H1 (hero) | League Spartan | 700 | 44px desktop / 30px mobile |
| Titres H2 (sections) | League Spartan | 700 | 34px / 26px |
| Titres H3 (cartes) | League Spartan | 600 | 20px |
| Texte courant | Poppins | 400 | 16px, line-height 1.7 |
| Méta / labels | Poppins | 500 | 13–14px, majuscules + letter-spacing pour les étiquettes de section |

Règles :
- Chargement via Google Fonts (League Spartan + Poppins), `font-display: swap`, précharger les graisses 400/500/700 uniquement.
- **Un mot-clé du titre H1/H2 est systématiquement mis en corail** (`text-secondary`), comme le "2500+" du hero EduBlink. Composant dédié : `<HighlightedHeading>`.
- Étiquettes de section ("À PROPOS", "TÉMOIGNAGES", "NOS FORMATIONS") : majuscules, Poppins 500, couleur `primary`, letter-spacing `0.1em`.

## 4. Langage visuel & décor

Signature visuelle EduBlink à reproduire (composants décoratifs réutilisables dans `src/components/decor/`) :

- **Alternance de fonds** : sections en blanc / `surface` (#F3F6F8) en alternance stricte pour rythmer la page.
- **Motifs de points (dots)** teal et corail en arrière-plan décoratif (`<DotsPattern color="primary|secondary" />`), positionnés en `absolute`, jamais interactifs, `aria-hidden="true"`.
- **Cercles en pointillés** (corail) et **pastilles pleines** (jaune) autour des visuels du hero.
- **Vagues / arcs teal** en SVG décoratif.
- **Coins arrondis généreux** : cartes `rounded-xl` (12–16px), boutons `rounded-md` (6px), grands encarts CTA `rounded-3xl`.
- **Ombres douces** : `shadow-[0_10px_30px_rgba(0,0,0,0.06)]` sur les cartes — jamais d'ombres dures.
- **Badges circulaires** : icônes rondes sur aplat `primary-soft` avec icône teal.
- Titres de section H2 : centrés, avec **soulignement décoratif courbe teal** (SVG `<TitleUnderline />`) sous le mot-clé.

## 5. Architecture des composants UI

```
src/
├── components/
│   ├── ui/            # Primitives réutilisables (Button, Badge, Card, Input, Rating, Avatar…)
│   ├── layout/        # Header, TopBar, Footer, Container, Section
│   ├── decor/         # DotsPattern, TitleUnderline, WaveShape, DashedCircle
│   ├── course/        # CourseCard, CourseGrid, LevelBadge, PriceTag, CourseMeta
│   ├── home/          # Hero, StatBanner, CategoryGrid, AboutSection, TestimonialCard,
│   │                  # ContactCTA, PartnersGrid, BlogCard
│   └── shared/        # SectionHeading, HighlightedHeading, CTAButton
```

Conventions :
- Un composant = un fichier `.jsx`, nom en PascalCase, props typées par JSDoc ou PropTypes.
- Aucune couleur en dur dans les composants : uniquement les tokens Tailwind définis en §2.
- Les composants `home/` sont composés à partir des primitives `ui/` — jamais l'inverse.

## 6. Patterns de sections (page d'accueil / landing)

Ordre et anatomie de référence, directement transposés d'EduBlink :

1. **TopBar** — fond noir, texte blanc : téléphone, email, lien "Connexion / Inscription", bouton teal "S'inscrire →". Masquée sur mobile (< md).
2. **Header sticky** — fond blanc, logo TIAF à gauche, navigation centrale (Accueil, Formations, Formateurs, Blog, Contact), icônes recherche + panier à droite. `position: sticky; top: 0`, ombre légère au scroll.
3. **Hero** — 2 colonnes : texte + CTA à gauche, photo portrait détourée à droite sur décor (dots, cercle pointillé corail, pastille jaune). Titre 3 lignes avec chiffre-clé en corail (ex. "Plus de **50+** formations professionnelles certifiantes").
4. **StatBanner** — bandeau 4 colonnes pleine largeur, fond dégradé teal, icônes outline blanches : Formations en ligne / Formateurs experts / Certifications / Apprenants inscrits. Chevauche légèrement le hero (`-mt-*`).
5. **CategoryGrid** — grille 3×3 (2 colonnes mobile) de cartes catégories : icône colorée + libellé, fond pastel cyclique (§2).
6. **AboutSection** — 2 colonnes : photos superposées + vignette vidéo (bouton play teal) à gauche ; étiquette "À PROPOS", titre avec mot en corail, paragraphe, liste à coches orange à droite. Badge flottant type "Agréé FDFP".
7. **CourseGrid** — "Choisissez votre formation" : 4 cartes cours (image, badge niveau Débutant/Intermédiaire/Expert en haut à gauche, titre 2 lignes avec ellipsis, étoiles + nb d'avis, **prix en corail en FCFA** ou "Gratuit", ligne méta : nb leçons · nb apprenants). Bouton centré "Voir toutes les formations →".
8. **StatCard** — carte blanche flottante sur fond `surface`, grille 2×2, grands chiffres en 4 couleurs (teal, corail, orange, violet) + libellés en majuscules : APPRENANTS INSCRITS / FORMATIONS TERMINÉES / FORMATEURS / TAUX DE SATISFACTION.
9. **Testimonials** — colonne intro (étiquette, titre, bouton "Tout voir →") + cartes témoignages : avatar rond avec badge guillemets teal, texte, 5 étoiles, nom + fonction.
10. **ContactCTA** — encart arrondi pleine largeur, dégradé teal, motif topographique subtil : "Écrivez-nous : contact@…" | badge rond blanc "ou" | "Appelez-nous : +225 …".
11. **PartnersGrid** — logos partenaires/institutions (FDFP, AGEFOP, partenaires locaux) dans des cellules encadrées 2×3.
12. **BlogCards** — 3 cartes articles : photo, encart blanc superposé (catégorie en majuscules, titre 2 lignes, date + commentaires, extrait).
13. **Footer** — fond `surface` avec motif topographique teal pâle, 4 colonnes (logo + coordonnées / Plateforme / Liens / Newsletter + réseaux sociaux), puis barre de copyright noire : "© 2026 TECHNOLOGIE ET INNOVATION AFRIK. Tous droits réservés."

## 7. Composants clés — spécifications

### Button (`ui/Button.jsx`)
- Variantes : `primary` (fond teal, texte blanc, hover `primary-dark`), `secondary` (fond corail), `outline` (bordure teal), `ghost`.
- Toujours avec flèche optionnelle `→` (prop `withArrow`) qui se décale de 4px au hover (`transition-transform`).
- Padding `px-7 py-3.5`, `rounded-md`, `font-medium`, focus ring visible (`focus-visible:ring-2 ring-primary`).

### CourseCard (`course/CourseCard.jsx`)
- Image ratio 16/10, `object-cover`, lazy loading.
- `LevelBadge` : fond `primary-soft`, texte teal, absolu en haut-gauche de l'image.
- `PriceTag` : corail gras ; `Gratuit` en teal.
- Hover : légère élévation (`hover:-translate-y-1 hover:shadow-lg transition`).

### StatBanner / ContactCTA
- Fond : `bg-gradient-to-r from-primary to-primary-dark`.
- Réutilisables sur toutes les pages marketing (landing, page formation, à propos).

## 8. Responsive & performance

- Breakpoints Tailwind par défaut ; grilles : 1 colonne < `sm`, 2 colonnes `md`, grille complète `lg`.
- Container max-width : `1200px` (`max-w-[1200px] mx-auto px-4 sm:px-6`).
- Images : WebP prioritaire via Cloudinary/Bunny, `loading="lazy"` partout sauf le hero (LCP), dimensions explicites pour éviter le CLS.
- Cible : Lighthouse Performance ≥ 85 sur mobile 3G simulée ; poids page d'accueil < 1,5 Mo.
- Pas d'animations lourdes : uniquement `transition` CSS (opacity, transform). Respecter `prefers-reduced-motion`.

## 9. Accessibilité (non négociable)

- Contraste AA minimum : le teal `#1AB69D` sur blanc est insuffisant pour du texte courant → réservé aux gros titres, icônes et fonds ; pour du texte teal sur blanc, utiliser `primary-dark`.
- Tous les décors (`decor/*`) en `aria-hidden="true"`.
- Navigation clavier complète (header, sous-menus, carrousel témoignages).
- `alt` descriptifs en français sur toutes les images de contenu ; `alt=""` sur les images décoratives.
- Labels explicites sur tous les champs (newsletter, recherche), jamais de placeholder seul.

## 10. Adaptation au contexte ivoirien

- Remplacer tous les contenus EduBlink par des équivalents locaux : prix en FCFA, numéros au format `+225 XX XX XX XX XX`, partenaires locaux (FDFP, AGEFOP…), photos représentatives du public ouest-africain.
- Textes marketing en français professionnel ivoirien, ton chaleureux et direct — jamais de Lorem Ipsum en recette/production.
- Paiement mis en avant visuellement : logos Orange Money, MTN MoMo, Moov Money, Wave + carte bancaire dans le footer et le tunnel d'achat.

## 11. Interdits (garde-fous pour Claude Code)

- ❌ Introduire une couleur, police ou ombre hors charte sans demander.
- ❌ Utiliser des composants de bibliothèques UI externes (MUI, Ant, Bootstrap) — tout est fait maison avec Tailwind.
- ❌ Copier des assets (images, logos, icônes propriétaires) du thème EduBlink : on s'inspire de la **structure et de la palette**, jamais des fichiers.
- ❌ Texte en anglais dans l'UI (hors noms propres techniques).
- ❌ `#000000` pour du texte courant (utiliser `heading` #181818) ; noir pur réservé topbar/copyright.
