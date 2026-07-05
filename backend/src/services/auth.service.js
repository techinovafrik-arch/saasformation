import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { prisma } from '../lib/prisma.js'
import { env } from '../config/env.js'
import { AppError } from '../utils/AppError.js'

const SALT_ROUNDS = 12

function toPublicUser(user) {
  const { passwordHash, ...publicUser } = user
  return publicUser
}

function generateToken(user) {
  return jwt.sign({ id: user.id, email: user.email, role: user.role }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  })
}

export async function registerUser({ email, password, nom, prenom, role }) {
  const existingUser = await prisma.user.findUnique({ where: { email } })
  if (existingUser) {
    throw new AppError('Cet email est déjà utilisé', 409)
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS)
  const user = await prisma.user.create({
    data: { email, passwordHash, nom, prenom, role },
  })

  return { user: toPublicUser(user), token: generateToken(user) }
}

export async function loginUser({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    throw new AppError('Email ou mot de passe incorrect', 401)
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash)
  if (!isPasswordValid) {
    throw new AppError('Email ou mot de passe incorrect', 401)
  }

  return { user: toPublicUser(user), token: generateToken(user) }
}

export async function getUserById(id) {
  const user = await prisma.user.findUnique({ where: { id } })
  if (!user) {
    throw new AppError('Utilisateur introuvable', 404)
  }

  return toPublicUser(user)
}
