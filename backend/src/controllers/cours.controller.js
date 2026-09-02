import * as coursService from '../services/cours.service.js'
import { AppError } from '../utils/AppError.js'

const ADMIN_ROLES = ['ADMIN', 'SUPER_ADMIN']

export async function list(req, res) {
  const result = await coursService.listPublishedCours(req.query)
  res.json(result)
}

export async function detail(req, res) {
  const cours = await coursService.getPublishedCoursDetail(req.params.id)
  res.json(cours)
}

export async function mesCoursFormateur(req, res) {
  const cours = await coursService.listCoursFormateur(req.user.id)
  res.json({ data: cours })
}

export async function create(req, res) {
  const cours = await coursService.createCours(req.user.id, req.body)
  res.status(201).json(cours)
}

export async function update(req, res) {
  const existingCours = await coursService.findCoursOrThrow(req.params.id)

  const isOwner = existingCours.formateurId === req.user.id
  const isAdmin = ADMIN_ROLES.includes(req.user.role)
  if (!isOwner && !isAdmin) {
    throw new AppError('Accès refusé', 403)
  }

  const cours = await coursService.updateCours(req.params.id, req.body)
  res.json(cours)
}

export async function remove(req, res) {
  await coursService.deleteCours(req.params.id)
  res.status(204).send()
}
