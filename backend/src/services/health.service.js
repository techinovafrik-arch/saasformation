// Logique métier du healthcheck, isolée du contrôleur pour rester testable indépendamment d'Express.
export function getHealthStatus() {
  return { status: 'ok' }
}
