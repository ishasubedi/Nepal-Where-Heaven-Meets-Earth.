import api from './authService'

export type PackageType = 'self_guided' | 'guided' | 'porter_guide' | 'full_service'

export type Booking = {
  _id: string
  destination: { name: string; slug: string; heroImage: string }
  packageType: PackageType
  startDate: string
  travelers: number
  pricePerPersonUsd: number
  totalUsd: number
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed'
  paymentStatus: 'unpaid' | 'deposit_paid' | 'paid' | 'refunded'
  confirmationCode: string
  createdAt: string
}

export const PACKAGE_OPTIONS: { value: PackageType; label: string; multiplier: number; description: string }[] = [
  { value: 'self_guided', label: 'Self-guided', multiplier: 1, description: "Just the permits and route notes — you're on your own." },
  { value: 'guided', label: 'Guided', multiplier: 1.4, description: 'A licensed local guide for the whole trip.' },
  { value: 'porter_guide', label: 'Guide + porter', multiplier: 1.7, description: 'Guide plus a porter to carry the heavy gear.' },
  { value: 'full_service', label: 'Full service', multiplier: 2.2, description: 'Guide, porter, all meals, and teahouse bookings arranged.' },
]

export const bookingService = {
  create: (data: {
    destinationSlug: string
    packageType: PackageType
    startDate: string
    travelers: number
    contactName: string
    contactEmail: string
    contactPhone: string
    specialRequests?: string
  }) => api.post<{ booking: Booking }>('/bookings', data).then((r) => r.data.booking),

  listMine: () => api.get<{ bookings: Booking[] }>('/bookings/mine').then((r) => r.data.bookings),

  get: (id: string) => api.get<{ booking: Booking }>(`/bookings/${id}`).then((r) => r.data.booking),

  cancel: (id: string) => api.patch<{ booking: Booking }>(`/bookings/${id}/cancel`).then((r) => r.data.booking),
}
