import Destination from '../models/Destination.js'
import Review from '../models/Review.js'

export async function listDestinations(req, res) {
  const { category, province, difficulty, q, maxBudget, sort } = req.query
  const filter = {}
  if (category && category !== 'all') filter.category = category
  if (province) filter.province = { $in: province.split(',') }
  if (difficulty) filter.difficulty = { $in: difficulty.split(',') }
  if (maxBudget) filter['estimatedBudgetUsd.min'] = { $lte: Number(maxBudget) }
  if (q) filter.$text = { $search: q }

  const sortMap = {
    'budget-low': { 'estimatedBudgetUsd.min': 1 },
    'budget-high': { 'estimatedBudgetUsd.max': -1 },
    elevation: { elevationMeters: -1 },
    name: { name: 1 },
  }

  const destinations = await Destination.find(filter)
    .sort(sortMap[sort] || sortMap.name)
    .limit(50)
  res.json(destinations)
}

export async function getDestinationBySlug(req, res) {
  const destination = await Destination.findOne({ slug: req.params.slug })
  if (!destination) return res.status(404).json({ message: "We couldn't find that destination." })

  const reviews = await Review.find({ destination: destination._id })
    .sort({ createdAt: -1 })
    .limit(20)
    .populate('user', 'name avatar')

  res.json({ destination, reviews })
}

export async function createDestination(req, res) {
  const destination = await Destination.create(req.body)
  res.status(201).json(destination)
}

export async function updateDestination(req, res) {
  const destination = await Destination.findByIdAndUpdate(req.params.id, req.body, { new: true })
  if (!destination) return res.status(404).json({ message: "We couldn't find that destination." })
  res.json(destination)
}

export async function deleteDestination(req, res) {
  const destination = await Destination.findByIdAndDelete(req.params.id)
  if (!destination) return res.status(404).json({ message: "We couldn't find that destination." })
  res.json({ message: 'Destination deleted.' })
}
