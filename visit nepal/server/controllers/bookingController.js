import Booking from '../models/Booking.js'
import Destination from '../models/Destination.js'

const PACKAGE_MULTIPLIER = {
  self_guided: 1,
  guided: 1.4,
  porter_guide: 1.7,
  full_service: 2.2,
}

export async function createBooking(req, res) {
  const { destinationSlug, packageType, startDate, travelers, contactName, contactEmail, contactPhone, specialRequests } = req.body

  const destination = await Destination.findOne({ slug: destinationSlug })
  if (!destination) return res.status(404).json({ message: "We couldn't find that destination." })

  const basePrice = destination.estimatedBudgetUsd?.min || 500
  const pricePerPersonUsd = Math.round(basePrice * (PACKAGE_MULTIPLIER[packageType] || 1))
  const totalUsd = pricePerPersonUsd * Number(travelers)

  const booking = await Booking.create({
    user: req.user.sub,
    destination: destination._id,
    packageType,
    startDate,
    travelers,
    contactName,
    contactEmail,
    contactPhone,
    specialRequests,
    pricePerPersonUsd,
    totalUsd,
  })

  res.status(201).json({ booking })
}

export async function getBooking(req, res) {
  const booking = await Booking.findById(req.params.id).populate('destination', 'name slug heroImage')
  if (!booking) return res.status(404).json({ message: "We couldn't find that booking." })
  if (String(booking.user) !== req.user.sub) return res.status(403).json({ message: "That booking isn't yours." })
  res.json({ booking })
}

export async function listMyBookings(req, res) {
  const bookings = await Booking.find({ user: req.user.sub })
    .populate('destination', 'name slug heroImage')
    .sort({ createdAt: -1 })
  res.json({ bookings })
}

export async function cancelBooking(req, res) {
  const booking = await Booking.findById(req.params.id)
  if (!booking) return res.status(404).json({ message: "We couldn't find that booking." })
  if (String(booking.user) !== req.user.sub) return res.status(403).json({ message: "That booking isn't yours." })
  booking.status = 'cancelled'
  await booking.save()
  res.json({ booking })
}
