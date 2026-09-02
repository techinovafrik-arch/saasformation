// Script de peuplement de la base en données de démonstration (dev/staging uniquement).
// Idempotent : peut être relancé sans dupliquer les enregistrements existants.
// Lancement : `npm run db:seed` (ou `npx prisma db seed`) depuis la racine du monorepo.
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()
const SALT_ROUNDS = 12
const MOT_DE_PASSE_DEMO = 'Demo1234!'

async function upsertUtilisateur({ email, nom, prenom, role }) {
  const passwordHash = await bcrypt.hash(MOT_DE_PASSE_DEMO, SALT_ROUNDS)
  return prisma.user.upsert({
    where: { email },
    update: {},
    create: { email, passwordHash, nom, prenom, role },
  })
}

// Crée le cours (avec ses modules) s'il n'existe pas déjà pour ce formateur, sinon le
// retourne tel quel — évite les doublons quand le script est relancé.
async function upsertCours(formateurId, { titre, description, prix, categorie, statut, modules }) {
  const existant = await prisma.cours.findFirst({ where: { formateurId, titre } })
  if (existant) return existant

  return prisma.cours.create({
    data: {
      titre,
      description,
      prix,
      categorie,
      statut,
      formateurId,
      modules: { create: modules.map((titreModule, index) => ({ titre: titreModule, ordre: index + 1 })) },
    },
  })
}

async function upsertInscription(apprenantId, coursId, statut) {
  return prisma.inscription.upsert({
    where: { apprenantId_coursId: { apprenantId, coursId } },
    update: { statut },
    create: { apprenantId, coursId, statut },
  })
}

async function upsertPaiement(inscriptionId, reference, montant, statut) {
  return prisma.paiement.upsert({
    where: { reference },
    update: { statut },
    create: { inscriptionId, reference, montant, devise: 'XOF', provider: 'CINETPAY', statut },
  })
}

async function main() {
  console.log('Peuplement de la base en données de démonstration…')

  const admin = await upsertUtilisateur({
    email: 'admin@techinovalearnhub.ci',
    nom: 'Bamba',
    prenom: 'Aya',
    role: 'ADMIN',
  })

  const formateur1 = await upsertUtilisateur({
    email: 'formateur1@techinovalearnhub.ci',
    nom: 'Koffi',
    prenom: 'Awa',
    role: 'FORMATEUR',
  })

  const formateur2 = await upsertUtilisateur({
    email: 'formateur2@techinovalearnhub.ci',
    nom: 'Kouassi',
    prenom: 'Jean',
    role: 'FORMATEUR',
  })

  const apprenant1 = await upsertUtilisateur({
    email: 'apprenant1@techinovalearnhub.ci',
    nom: 'Diabaté',
    prenom: 'Fatou',
    role: 'APPRENANT',
  })

  const apprenant2 = await upsertUtilisateur({
    email: 'apprenant2@techinovalearnhub.ci',
    nom: 'Traoré',
    prenom: 'Ibrahim',
    role: 'APPRENANT',
  })

  const coursExcel = await upsertCours(formateur1.id, {
    titre: 'Initiation à Excel pour la gestion administrative',
    description:
      "Prise en main d'Excel pour automatiser les tâches administratives courantes : tableaux, formules et mise en forme.",
    prix: 0,
    categorie: 'Bureautique',
    statut: 'PUBLIE',
    modules: ['Découvrir l’interface et les classeurs', 'Formules et fonctions essentielles', 'Mise en forme et tableaux de suivi'],
  })

  const coursWeb = await upsertCours(formateur1.id, {
    titre: 'Développement Web avec JavaScript',
    description: 'Apprendre à construire des pages web interactives avec HTML, CSS et JavaScript moderne.',
    prix: 25000,
    categorie: 'Informatique',
    statut: 'PUBLIE',
    modules: [
      'Bases du HTML et CSS',
      'Fondamentaux de JavaScript',
      'Manipuler le DOM',
      'Projet fil rouge : mini site interactif',
    ],
  })

  await upsertCours(formateur1.id, {
    titre: 'Comptabilité générale OHADA',
    description: 'Les principes comptables du référentiel OHADA appliqués à la gestion d’une PME.',
    prix: 35000,
    categorie: 'Comptabilité',
    statut: 'PUBLIE',
    modules: ['Principes du plan comptable OHADA', 'Écritures courantes', 'Clôture et états financiers'],
  })

  const coursAnglais = await upsertCours(formateur2.id, {
    titre: 'Anglais professionnel des affaires',
    description: 'Communiquer efficacement en anglais dans un contexte professionnel : emails, réunions, négociation.',
    prix: 15000,
    categorie: 'Langues',
    statut: 'PUBLIE',
    modules: ['Vocabulaire des affaires', 'Rédiger un email professionnel', 'Conduire une réunion'],
  })

  await upsertCours(formateur2.id, {
    titre: 'Entrepreneuriat : monter son business plan',
    description: 'Structurer un projet entrepreneurial de l’idée au plan de financement.',
    prix: 20000,
    categorie: 'Entrepreneuriat',
    statut: 'BROUILLON',
    modules: ['Valider son idée', 'Construire son plan financier'],
  })

  const coursCertification = await upsertCours(formateur2.id, {
    titre: 'Préparation aux obligations sociales et fiscales (CNPS/DGI) pour PME',
    description: 'Comprendre les obligations déclaratives CNPS et DGI courantes pour une petite entreprise ivoirienne.',
    prix: 0,
    categorie: 'Certification professionnelle',
    statut: 'PUBLIE',
    modules: ['Déclarations CNPS', 'Obligations fiscales DGI'],
  })

  // Inscriptions de démonstration, couvrant les différents statuts affichés au dashboard.
  const inscriptionExcel = await upsertInscription(apprenant1.id, coursExcel.id, 'ACTIVE')
  const inscriptionWeb = await upsertInscription(apprenant1.id, coursWeb.id, 'ACTIVE')
  const inscriptionAnglais = await upsertInscription(apprenant2.id, coursAnglais.id, 'EN_ATTENTE')
  await upsertInscription(apprenant2.id, coursCertification.id, 'ACTIVE')

  await upsertPaiement(inscriptionWeb.id, 'SEED-APPRENANT1-WEB', coursWeb.prix, 'REUSSI')
  await upsertPaiement(inscriptionAnglais.id, 'SEED-APPRENANT2-ANGLAIS', coursAnglais.prix, 'EN_ATTENTE')
  // inscriptionExcel : cours gratuit, aucun paiement associé.
  void inscriptionExcel

  console.log('\n✅ Base peuplée. Comptes de démonstration (mot de passe unique : Demo1234!) :')
  console.log(`   ADMIN      ${admin.email}`)
  console.log(`   FORMATEUR  ${formateur1.email}`)
  console.log(`   FORMATEUR  ${formateur2.email}`)
  console.log(`   APPRENANT  ${apprenant1.email}`)
  console.log(`   APPRENANT  ${apprenant2.email}`)
}

main()
  .catch((error) => {
    console.error('Échec du peuplement :', error)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
