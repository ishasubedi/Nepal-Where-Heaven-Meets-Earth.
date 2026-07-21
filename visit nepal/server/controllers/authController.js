import bcrypt from 'bcrypt'
import crypto from 'crypto'
import User from '../models/User.js'
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/tokens.js'
import { sendPasswordResetEmail, sendVerificationEmail } from '../utils/mailer.js'

const REFRESH_COOKIE_OPTS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  maxAge: 30 * 24 * 60 * 60 * 1000,
}

export async function register(req, res) {
  const { name, email, password } = req.body
  const existing = await User.findOne({ email })
  if (existing) return res.status(409).json({ message: 'That email is already registered.' })

  const hashed = await bcrypt.hash(password, 12)
  const emailVerificationToken = crypto.randomBytes(32).toString('hex')
  const user = await User.create({ name, email, password: hashed, emailVerificationToken })

  sendVerificationEmail(
    email,
    `${process.env.CLIENT_URL}/verify-email/${emailVerificationToken}`,
  ).catch(() => {}) // don't block registration on email delivery issues

  const accessToken = signAccessToken(user)
  const refreshToken = signRefreshToken(user)
  user.refreshTokens = [refreshToken]
  await user.save()

  res.cookie('refreshToken', refreshToken, REFRESH_COOKIE_OPTS)
  res.status(201).json({
    accessToken,
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
  })
}

export async function login(req, res) {
  const { email, password } = req.body
  const user = await User.findOne({ email }).select('+password +refreshTokens')
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Email or password doesn't match." })
  }

  const accessToken = signAccessToken(user)
  const refreshToken = signRefreshToken(user)
  user.refreshTokens = [...(user.refreshTokens || []), refreshToken].slice(-5)
  await user.save()

  res.cookie('refreshToken', refreshToken, REFRESH_COOKIE_OPTS)
  res.json({
    accessToken,
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
  })
}

export async function refresh(req, res) {
  const token = req.cookies?.refreshToken
  if (!token) return res.status(401).json({ message: "You're not signed in." })

  try {
    const payload = verifyRefreshToken(token)
    const user = await User.findById(payload.sub).select('+refreshTokens')
    if (!user || !user.refreshTokens.includes(token)) {
      return res.status(401).json({ message: 'Your session expired. Sign in again.' })
    }
    const accessToken = signAccessToken(user)
    res.json({ accessToken })
  } catch {
    return res.status(401).json({ message: 'Your session expired. Sign in again.' })
  }
}

export async function logout(req, res) {
  const token = req.cookies?.refreshToken
  if (token) {
    await User.updateOne({ refreshTokens: token }, { $pull: { refreshTokens: token } })
  }
  res.clearCookie('refreshToken', REFRESH_COOKIE_OPTS)
  res.json({ message: 'Signed out.' })
}

export async function forgotPassword(req, res) {
  const { email } = req.body
  const user = await User.findOne({ email })

  // Always respond the same way whether or not the account exists,
  // so this endpoint can't be used to enumerate registered emails.
  if (user) {
    const token = crypto.randomBytes(32).toString('hex')
    user.passwordResetToken = crypto.createHash('sha256').update(token).digest('hex')
    user.passwordResetExpires = Date.now() + 60 * 60 * 1000 // 1 hour
    await user.save()
    sendPasswordResetEmail(email, `${process.env.CLIENT_URL}/reset-password/${token}`).catch(() => {})
  }

  res.json({ message: "If that email is registered, we've sent a reset link." })
}

export async function resetPassword(req, res) {
  const { token } = req.params
  const { password } = req.body
  const hashedToken = crypto.createHash('sha256').update(token).digest('hex')

  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: Date.now() },
  }).select('+passwordResetToken +passwordResetExpires')

  if (!user) return res.status(400).json({ message: 'That reset link is invalid or expired.' })

  user.password = await bcrypt.hash(password, 12)
  user.passwordResetToken = undefined
  user.passwordResetExpires = undefined
  user.refreshTokens = [] // sign out of every device on password reset
  await user.save()

  res.json({ message: 'Password updated. Sign in with your new password.' })
}

export async function verifyEmail(req, res) {
  const { token } = req.params
  const user = await User.findOne({ emailVerificationToken: token }).select('+emailVerificationToken')
  if (!user) return res.status(400).json({ message: 'That verification link is invalid or expired.' })

  user.isEmailVerified = true
  user.emailVerificationToken = undefined
  await user.save()

  res.json({ message: 'Email verified.' })
}
