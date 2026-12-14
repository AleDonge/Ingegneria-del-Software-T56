import { loadEnvFile } from 'node:process'
import { fileURLToPath } from 'node:url'
import mongoose from 'mongoose'
import app from './app.js'

// Load optional overrides without asking Node's watch mode to watch a missing file.
try {
  loadEnvFile(fileURLToPath(new URL('../../.env', import.meta.url)))
} catch (error) {
  if (error.code !== 'ENOENT') throw error
}

const port = Number(process.env.API_PORT || 5000)
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/facciamo_trento'

// Keep serving the health endpoint even when the database is unavailable.
mongoose.connection.on('error', (error) => console.error('MongoDB:', error.message))
mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 3000 }).catch(() => {
  console.error('Initial MongoDB connection failed. Restart the API once MongoDB is available.')
})

app.listen(port, '127.0.0.1', (error) => {
  if (error) throw error
  console.log(`API: http://127.0.0.1:${port}/api/v1`)
})
