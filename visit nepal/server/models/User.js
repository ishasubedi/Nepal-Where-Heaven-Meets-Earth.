import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    role: {
      type: String,
      enum: ['tourist', 'guide', 'hotel_owner', 'homestay_owner', 'photographer', 'blogger', 'moderator', 'admin', 'super_admin'],
      default: 'tourist',
    },
    avatar: { type: String, default: '' },
    isEmailVerified: { type: Boolean, default: false },
    emailVerificationToken: { type: String, select: false },
    passwordResetToken: { type: String, select: false },
    passwordResetExpires: { type: Date, select: false },
    refreshTokens: [{ type: String, select: false }],
    googleId: { type: String, select: false },
  },
  { timestamps: true },
)

export default mongoose.model('User', userSchema)
