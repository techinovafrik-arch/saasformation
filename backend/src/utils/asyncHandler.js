// Évite les try/catch répétés dans les contrôleurs async : transmet toute erreur à next().
export function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next)
  }
}
