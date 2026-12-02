import { loadEnvFile } from 'node:process'
import { fileURLToPath } from 'node:url'
import express from 'express'
import mongoose from 'mongoose'

// Load optional overrides without asking Node's watch mode to watch a missing file.
try {
  loadEnvFile(fileURLToPath(new URL('../../.env', import.meta.url)))
} catch (error) {
  if (error.code !== 'ENOENT') throw error
}

const app = express()
const port = Number(process.env.API_PORT || 5000)
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/facciamo_trento'

// Keep serving the health endpoint even when the database is unavailable.
mongoose.connection.on('error', (error) => console.error('MongoDB:', error.message))
mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 3000 }).catch(() => {
  console.error('Initial MongoDB connection failed. Restart the API once MongoDB is available.')
})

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

app.listen(port, '127.0.0.1', (error) => {
  if (error) throw error
  console.log(`API: http://127.0.0.1:${port}/api/v1`)
})
