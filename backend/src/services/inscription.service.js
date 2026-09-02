import { prisma } from '../lib/prisma.js'
import { AppError } from '../utils/AppError.js'

// "Mes cours" (espace apprenant) : toutes les inscriptions de l'apprenant, avec le
// cours associé, les plus récentes en premier.
export async function listMesInscriptions(apprenantId) {
  return prisma.inscription.findMany({
    where: { apprenantId },
    include: { cours: true },
    orderBy: { dateInscription: 'desc' },
  })
}

// Inscription directe (sans paiement) : réservée aux cours gratuits. Les cours payants
// passent obligatoirement par le flux CinetPay (voir paiement.service.js).
export async function inscrireCoursGratuit(apprenantId, coursId) {
  const cours = await prisma.cours.findFirst({ where: { id: coursId, statut: 'PUBLIE' } })
  if (!cours) {
    throw new AppError('Cours introuvable', 404)
  }

  if (cours.prix !== 0) {
    throw new AppError('Ce cours est payant : l’inscription se fait via le paiement en ligne.', 400)
  }

  const inscriptionExistante = await prisma.inscription.findUnique({
    where: { apprenantId_coursId: { apprenantId, coursId } },
  })
  if (inscriptionExistante?.statut === 'ACTIVE') {
    throw new AppError('Vous êtes déjà inscrit à ce cours', 409)
  }

  const inscription = inscriptionExistante
    ? await prisma.inscription.update({
        where: { id: inscriptionExistante.id },
        data: { statut: 'ACTIVE' },
      })
    : await prisma.inscription.create({ data: { apprenantId, coursId, statut: 'ACTIVE' } })

  return prisma.inscription.findUnique({ where: { id: inscription.id }, include: { cours: true } })
}
