import User from '../models/User.js'
import Destination from '../models/Destination.js'
import Booking from '../models/Booking.js'

export async function getStats(req, res) {
  const [userCount, destinationCount, bookingCount, revenueAgg] = await Promise.all([
    User.countDocuments(),
    Destination.countDocuments(),
    Booking.countDocuments(),
    Booking.aggregate([
      { $match: { status: { $in: ['confirmed', 'completed'] } } },
      { $group: { _id: null, total: { $sum: '$totalUsd' } } },
    ]),
  ])
  res.json({
    userCount,
    destinationCount,
    bookingCount,
    revenueUsd: revenueAgg[0]?.total || 0,
  })
}

export async function listUsers(req, res) {
  const users = await User.find().sort({ createdAt: -1 }).limit(200)
  res.json({ users })
}

export async function updateUserRole(req, res) {
  const { role } = req.body
  const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true })
  if (!user) return res.status(404).json({ message: "We couldn't find that user." })
  res.json({ user })
}

export async function listAllBookings(req, res) {
  const bookings = await Booking.find()
    .populate('destination', 'name slug heroImage')
    .sort({ createdAt: -1 })
    .limit(200)
  res.json({ bookings })
}

export async function updateBookingStatus(req, res) {
  const { status } = req.body
  const booking = await Booking.findByIdAndUpdate(req.params.id, { status }, { new: true }).populate(
    'destination',
    'name slug heroImage',
  )
  if (!booking) return res.status(404).json({ message: "We couldn't find that booking." })
  res.json({ booking })
}
