import bcrypt from 'bcryptjs'
import User from '../models/User.js'
import { generateToken } from '../middlewares/auth.js'

export const register = async (req, res) => {
  try {
    const { email, password, role } = req.body

    if (!email || !password || typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Email e password sono campi obbligatori.'
      })
    }

    if (password.length < 8) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'La password deve contenere almeno 8 caratteri.'
      })
    }

    // Verifica formato email minimo
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Formato email non valido.'
      })
    }

    const existingUser = await User.findOne({ email: email.toLowerCase().trim() })
    if (existingUser) {
      return res.status(409).json({
        error: 'Conflict',
        message: "L'indirizzo email inserito è già registrato."
      })
    }

    const salt = await bcrypt.genSalt(10)
    const passwordHash = await bcrypt.hash(password, salt)

    const newUser = new User({
      email: email.toLowerCase().trim(),
      passwordHash,
      role: role && ['citizen', 'operator', 'admin'].includes(role) ? role : 'citizen'
    })

    await newUser.save()

    return res.status(201).json(newUser.toJSON())
  } catch (error) {
    return res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    })
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Email e password sono obbligatori.'
      })
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() })
    if (!user) {
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'Credenziali non valide.'
      })
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash)
    if (!isMatch) {
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'Credenziali non valide.'
      })
    }

    const userJson = user.toJSON()
    const token = generateToken(userJson)

    return res.json({
      token,
      user: userJson
    })
  } catch (error) {
    return res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    })
  }
}
