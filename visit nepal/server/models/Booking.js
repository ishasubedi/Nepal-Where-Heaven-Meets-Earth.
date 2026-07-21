import mongoose from 'mongoose'

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    destination: { type: mongoose.Schema.Types.ObjectId, ref: 'Destination', required: true },

    packageType: { type: String, enum: ['self_guided', 'guided', 'porter_guide', 'full_service'], required: true },
    startDate: { type: Date, required: true },
    travelers: { type: Number, min: 1, max: 20, required: true },

    contactName: { type: String, required: true },
    contactEmail: { type: String, required: true },
    contactPhone: { type: String, required: true },
    specialRequests: { type: String, maxlength: 1000 },

    pricePerPersonUsd: { type: Number, required: true },
    totalUsd: { type: Number, required: true },

    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed'],
      default: 'pending',
    },
    paymentStatus: { type: String, enum: ['unpaid', 'deposit_paid', 'paid', 'refunded'], default: 'unpaid' },

    confirmationCode: { type: String, unique: true },
  },
  { timestamps: true },
)

bookingSchema.pre('validate', function generateConfirmationCode(next) {
  if (!this.confirmationCode) {
    this.confirmationCode = 'HN-' + Math.random().toString(36).slice(2, 8).toUpperCase()
  }
  next()
})

export default mongoose.model('Booking', bookingSchema)
