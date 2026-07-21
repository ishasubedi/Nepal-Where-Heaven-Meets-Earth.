import { Router } from 'express'
import { requireAuth, requireRole } from '../middleware/auth.js'
import {
  listDestinations,
  getDestinationBySlug,
  createDestination,
  updateDestination,
  deleteDestination,
} from '../controllers/destinationController.js'

const router = Router()

router.get('/', listDestinations)
router.get('/:slug', getDestinationBySlug)

router.post('/', requireAuth, requireRole('admin', 'super_admin'), createDestination)
router.put('/:id', requireAuth, requireRole('admin', 'super_admin'), updateDestination)
router.delete('/:id', requireAuth, requireRole('admin', 'super_admin'), deleteDestination)

export default router
