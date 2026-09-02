import { prisma } from '../lib/prisma.js'

// Statistiques globales pour le tableau de bord admin : effectifs par rôle, cours par
// statut, inscriptions actives et revenu cumulé (paiements réussis uniquement).
export async function getStats() {
  const [utilisateursParRole, coursParStatut, inscriptionsActives, revenuTotal] = await Promise.all([
    prisma.user.groupBy({ by: ['role'], _count: { _all: true } }),
    prisma.cours.groupBy({ by: ['statut'], _count: { _all: true } }),
    prisma.inscription.count({ where: { statut: 'ACTIVE' } }),
    prisma.paiement.aggregate({ where: { statut: 'REUSSI' }, _sum: { montant: true } }),
  ])

  return {
    utilisateursParRole: Object.fromEntries(
      utilisateursParRole.map((ligne) => [ligne.role, ligne._count._all]),
    ),
    coursParStatut: Object.fromEntries(
      coursParStatut.map((ligne) => [ligne.statut, ligne._count._all]),
    ),
    inscriptionsActives,
    revenuTotal: Number(revenuTotal._sum.montant ?? 0),
  }
}

// Liste des utilisateurs pour la modération admin (jamais le passwordHash).
export async function listUtilisateurs() {
  return prisma.user.findMany({
    select: { id: true, email: true, nom: true, prenom: true, role: true, createdAt: true },
    orderBy: { createdAt: 'desc' },
  })
}

// Liste de tous les cours (tous statuts confondus) avec leur formateur, pour la
// modération du catalogue (contrairement à GET /cours, réservé aux cours publiés).
export async function listTousCours() {
  return prisma.cours.findMany({
    include: { formateur: { select: { id: true, nom: true, prenom: true, email: true } } },
    orderBy: { createdAt: 'desc' },
  })
}
