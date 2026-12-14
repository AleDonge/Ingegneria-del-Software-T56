import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'facciamo-trento-dev-secret-key-2026'

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization']
  const token = authHeader && authHeader.split(' ')[1]

  if (!token) {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'Token di autenticazione mancante.'
    })
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    req.user = decoded
    next()
  } catch {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'Token di autenticazione non valido o scaduto.'
    })
  }
}

export const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        error: 'Forbidden',
        message: 'Non disponi dei privilegi necessari per accedere a questa risorsa.'
      })
    }
    next()
  }
}

export const generateToken = (user) => {
  return jwt.sign(
    {
      id: user.id || user._id,
      email: user.email,
      role: user.role
    },
    JWT_SECRET,
    { expiresIn: '24h' }
  )
}
