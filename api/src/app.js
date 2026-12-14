import express from 'express'
import mongoose from 'mongoose'
import authRoutes from './routes/authRoutes.js'
import userRoutes from './routes/userRoutes.js'

const app = express()

app.use(express.json())

app.get('/api/v1/health', async (_req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ database: 'unavailable' })
    }

    await mongoose.connection.db.command({ ping: 1 })
    return res.json({ database: 'reachable' })
  } catch {
    return res.status(503).json({ database: 'unavailable' })
  }
})

app.use('/api/v1/auth', authRoutes)
app.use('/api/v1/users', userRoutes)

export default app
