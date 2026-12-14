import express from 'express'
import mongoose from 'mongoose'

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

export default app
