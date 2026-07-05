import * as paiementService from '../services/paiement.service.js'

export async function initier(req, res) {
  const result = await paiementService.initierPaiement(req.user.id, req.body.coursId)
  res.json(result)
}

export async function webhook(req, res) {
  await paiementService.traiterWebhook({ query: req.query, body: req.body })
  res.status(200).send('OK')
}
