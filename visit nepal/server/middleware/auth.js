import { verifyAccessToken } from '../utils/tokens.js'

export function requireAuth(req, res, next) {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ message: "You're not signed in." })
  }
  try {
    const payload = verifyAccessToken(header.split(' ')[1])
    req.user = payload
    next()
  } catch {
    return res.status(401).json({ message: 'Your session expired. Sign in again.' })
  }
}

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: "You don't have access to this." })
    }
    next()
  }
}
