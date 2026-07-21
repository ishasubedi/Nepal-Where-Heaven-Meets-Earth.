import mongoose from 'mongoose'

const destinationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    category: { type: String, enum: ['famous', 'hidden'], default: 'famous' },
    tags: [{ type: String }], // e.g. trekking, lake, monastery, wildlife

    province: { type: mongoose.Schema.Types.ObjectId, ref: 'Province' },
    district: { type: mongoose.Schema.Types.ObjectId, ref: 'District' },
    municipality: { type: String },

    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: [0, 0] }, // [lng, lat]
    },
    elevationMeters: { type: Number },

    heroImage: { type: String },
    gallery: [{ type: String }],
    droneVideoUrl: { type: String },

    description: { type: String },
    history: { type: String },
    culture: { type: String },
    myths: { type: String },

    bestSeason: [{ type: String }],
    difficulty: { type: String, enum: ['easy', 'moderate', 'challenging', 'extreme'] },
    estimatedBudgetUsd: { min: Number, max: Number },
    suggestedDurationDays: { type: Number },

    thingsToDo: [{ type: String }],
    travelTips: [{ type: String }],
    packingList: [{ type: String }],
    emergencyContacts: [{ label: String, phone: String }],

    averageRating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
  },
  { timestamps: true },
)

destinationSchema.index({ location: '2dsphere' })
destinationSchema.index({ name: 'text', description: 'text', tags: 'text' })

export default mongoose.model('Destination', destinationSchema)
