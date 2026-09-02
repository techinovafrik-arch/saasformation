import * as inscriptionService from '../services/inscription.service.js'

export async function mesInscriptions(req, res) {
  const inscriptions = await inscriptionService.listMesInscriptions(req.user.id)
  res.json({ data: inscriptions })
}

export async function inscrire(req, res) {
  const inscription = await inscriptionService.inscrireCoursGratuit(req.user.id, req.body.coursId)
  res.status(201).json(inscription)
}
