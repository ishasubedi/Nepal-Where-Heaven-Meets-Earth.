import { Router } from 'express'
import { requireAuth, requireRole } from '../middleware/auth.js'
import {
  getStats,
  listUsers,
  updateUserRole,
  listAllBookings,
  updateBookingStatus,
} from '../controllers/adminController.js'

const router = Router()

router.use(requireAuth, requireRole('admin', 'super_admin'))

router.get('/stats', getStats)
router.get('/users', listUsers)
router.patch('/users/:id/role', updateUserRole)
router.get('/bookings', listAllBookings)
router.patch('/bookings/:id/status', updateBookingStatus)

export default router
