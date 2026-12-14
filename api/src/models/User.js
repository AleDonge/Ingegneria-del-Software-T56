import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    passwordHash: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: ['citizen', 'operator', 'admin'],
      default: 'citizen',
      required: true
    }
  },
  {
    timestamps: true
  }
)

// Metodo per rimuovere l'hash della password dai JSON inviati al client
userSchema.methods.toJSON = function () {
  const user = this.toObject()
  delete user.passwordHash
  user.id = user._id.toString()
  delete user._id
  delete user.__v
  return user
}

const User = mongoose.model('User', userSchema)

export default User
