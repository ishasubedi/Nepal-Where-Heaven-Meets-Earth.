import mongoose from 'mongoose'

const reviewSchema = new mongoose.Schema(
  {
    destination: { type: mongoose.Schema.Types.ObjectId, ref: 'Destination', required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    rating: { type: Number, min: 1, max: 5, required: true },
    text: { type: String, required: true, maxlength: 2000 },
  },
  { timestamps: true },
)

reviewSchema.index({ destination: 1, createdAt: -1 })

export default mongoose.model('Review', reviewSchema)
