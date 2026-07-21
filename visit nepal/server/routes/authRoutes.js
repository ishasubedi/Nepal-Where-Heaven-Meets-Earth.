import { Router } from 'express'
import { register, login, refresh, logout, forgotPassword, resetPassword, verifyEmail } from '../controllers/authController.js'

const router = Router()

router.post('/register', register)
router.post('/login', login)
router.post('/refresh', refresh)
router.post('/logout', logout)
router.post('/forgot-password', forgotPassword)
router.post('/reset-password/:token', resetPassword)
router.get('/verify-email/:token', verifyEmail)

export default router
