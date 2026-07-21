import { Router } from 'express'
import { requireAuth } from '../middleware/auth.js'
import { createBooking, getBooking, listMyBookings, cancelBooking } from '../controllers/bookingController.js'

const router = Router()

router.use(requireAuth)
router.post('/', createBooking)
router.get('/mine', listMyBookings)
router.get('/:id', getBooking)
router.patch('/:id/cancel', cancelBooking)

export default router
