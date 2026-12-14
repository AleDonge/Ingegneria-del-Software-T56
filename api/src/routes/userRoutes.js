import express from 'express'
import User from '../models/User.js'
import { authenticateToken, requireRole } from '../middlewares/auth.js'

const router = express.Router()

router.get('/me', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
    if (!user) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Utente non trovato.'
      })
    }

    return res.json(user.toJSON())
  } catch (error) {
    return res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    })
  }
})

// Esempio di rotta riservata a operatori e admin
router.get('/admin-area', authenticateToken, requireRole('operator', 'admin'), (req, res) => {
  return res.json({ message: 'Area riservata accessibile.' })
})

export default router
