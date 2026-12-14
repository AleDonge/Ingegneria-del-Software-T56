import request from 'supertest'
import app from '../src/app.js'

describe('US-14: Autenticazione e Gestione Ruoli (API)', () => {
  const testUser = {
    email: 'cittadino@example.com',
    password: 'Password123!'
  }

  describe('AC-US14-01: Registrazione nuovo cittadino (POST /api/v1/auth/register)', () => {
    it('dovrebbe registrare con successo un utente e restituire HTTP 201 senza password hash', async () => {
      const res = await request(app)
        .post('/api/v1/auth/register')
        .send(testUser)

      expect(res.statusCode).toBe(201)
      expect(res.body).toHaveProperty('id')
      expect(res.body.email).toBe(testUser.email)
      expect(res.body.role).toBe('citizen')
      expect(res.body).not.toHaveProperty('password')
      expect(res.body).not.toHaveProperty('passwordHash')
    })

    it('dovrebbe restituire HTTP 400 se i campi sono mancanti o non validi', async () => {
      const res = await request(app)
        .post('/api/v1/auth/register')
        .send({ email: 'invalida' })

      expect(res.statusCode).toBe(400)
    })
  })

  describe('AC-US14-02: Rifiuto registrazione duplicata (POST /api/v1/auth/register)', () => {
    it('dovrebbe restituire HTTP 409 Conflict se l\'email è già registrata', async () => {
      const res = await request(app)
        .post('/api/v1/auth/register')
        .send(testUser)

      expect(res.statusCode).toBe(409)
      expect(res.body).toHaveProperty('message')
    })
  })

  describe('AC-US14-03 & AC-US14-04: Login utente (POST /api/v1/auth/login)', () => {
    it('dovrebbe autenticare con successo e restituire HTTP 200 con token JWT', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send(testUser)

      expect(res.statusCode).toBe(200)
      expect(res.body).toHaveProperty('token')
      expect(res.body).toHaveProperty('user')
      expect(res.body.user.email).toBe(testUser.email)
    })

    it('dovrebbe rifiutare il login con credenziali errate con HTTP 401', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: testUser.email,
          password: 'PasswordErrata123!'
        })

      expect(res.statusCode).toBe(401)
      expect(res.body).not.toHaveProperty('token')
    })
  })

  describe('AC-US14-05: Profilo utente autenticato (GET /api/v1/users/me)', () => {
    it('dovrebbe restituire HTTP 401 se il token non viene fornito', async () => {
      const res = await request(app).get('/api/v1/users/me')
      expect(res.statusCode).toBe(401)
    })

    it('dovrebbe restituire HTTP 200 con i dati del profilo per token valido', async () => {
      // Otteniamo il token dal login
      const loginRes = await request(app)
        .post('/api/v1/auth/login')
        .send(testUser)
      const token = loginRes.body.token

      const res = await request(app)
        .get('/api/v1/users/me')
        .set('Authorization', `Bearer ${token}`)

      expect(res.statusCode).toBe(200)
      expect(res.body.email).toBe(testUser.email)
      expect(res.body.role).toBe('citizen')
    })
  })
})
