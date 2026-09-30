import { prisma } from '../lib/prisma.js'
import { AppError } from '../utils/AppError.js'

// Liste publique : uniquement les cours publiés, jamais les brouillons/archives.
export async function listPublishedCours({ page, limit, categorie }) {
  const where = {
    statut: 'PUBLIE',
    ...(categorie ? { categorie } : {}),
  }

  const [data, total] = await Promise.all([
    prisma.cours.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: { formateur: { select: { nom: true, prenom: true } } },
    }),
    prisma.cours.count({ where }),
  ])

  return { data, total, page, totalPages: Math.ceil(total / limit) || 1 }
}

// Détail public : cours publié uniquement, avec ses modules ordonnés.
export async function getPublishedCoursDetail(id) {
  const cours = await prisma.cours.findFirst({
    where: { id, statut: 'PUBLIE' },
    include: { modules: { orderBy: { ordre: 'asc' } } },
  })

  if (!cours) {
    throw new AppError('Cours introuvable', 404)
  }

  return cours
}

// Espace formateur : tous ses cours quel que soit le statut (brouillon/publié/archivé).
export async function listCoursFormateur(formateurId) {
  return prisma.cours.findMany({
    where: { formateurId },
    orderBy: { createdAt: 'desc' },
    include: { _count: { select: { inscriptions: true } } },
  })
}

// Récupération interne (sans filtre de statut) pour les vérifications de propriété.
export async function findCoursOrThrow(id) {
  const cours = await prisma.cours.findUnique({ where: { id } })
  if (!cours) {
    throw new AppError('Cours introuvable', 404)
  }
  return cours
}

export async function createCours(formateurId, data) {
  return prisma.cours.create({ data: { ...data, formateurId } })
}

export async function updateCours(id, data) {
  await findCoursOrThrow(id)
  return prisma.cours.update({ where: { id }, data })
}

export async function deleteCours(id) {
  await findCoursOrThrow(id)
  await prisma.cours.delete({ where: { id } })
}
