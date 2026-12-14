import request from 'supertest'
import app from '../src/app.js'

describe('GET /api/v1/health', () => {
  it('should return 503 if database is disconnected', async () => {
    const res = await request(app).get('/api/v1/health')
    expect(res.statusCode).toBe(503)
    expect(res.body).toEqual({ database: 'unavailable' })
  })
})
