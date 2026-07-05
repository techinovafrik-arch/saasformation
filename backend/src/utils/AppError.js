// Erreur métier avec code HTTP explicite, à lever depuis les services/contrôleurs.
export class AppError extends Error {
  constructor(publicMessage, statusCode = 400, details) {
    super(publicMessage)
    this.publicMessage = publicMessage
    this.statusCode = statusCode
    this.details = details
  }
}
