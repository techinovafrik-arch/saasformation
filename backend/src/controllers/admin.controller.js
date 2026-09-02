import * as adminService from '../services/admin.service.js'

export async function stats(req, res) {
  const result = await adminService.getStats()
  res.json(result)
}

export async function utilisateurs(req, res) {
  const data = await adminService.listUtilisateurs()
  res.json({ data })
}

export async function cours(req, res) {
  const data = await adminService.listTousCours()
  res.json({ data })
}
