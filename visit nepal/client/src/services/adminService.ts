import api from './authService'
import type { Booking } from './bookingService'

export type AdminUser = {
  _id: string
  name: string
  email: string
  role: string
  isEmailVerified: boolean
  createdAt: string
}

export type AdminDestination = {
  _id: string
  name: string
  slug: string
  category: 'famous' | 'hidden'
  province: string
  averageRating: number
  reviewCount: number
}

export const adminService = {
  stats: () =>
    api
      .get<{ userCount: number; destinationCount: number; bookingCount: number; revenueUsd: number }>(
        '/admin/stats',
      )
      .then((r) => r.data),

  listUsers: () => api.get<{ users: AdminUser[] }>('/admin/users').then((r) => r.data.users),
  updateUserRole: (id: string, role: string) =>
    api.patch<{ user: AdminUser }>(`/admin/users/${id}/role`, { role }).then((r) => r.data.user),

  listAllBookings: () => api.get<{ bookings: Booking[] }>('/admin/bookings').then((r) => r.data.bookings),
  updateBookingStatus: (id: string, status: Booking['status']) =>
    api.patch<{ booking: Booking }>(`/admin/bookings/${id}/status`, { status }).then((r) => r.data.booking),

  listDestinations: () => api.get<AdminDestination[]>('/destinations').then((r) => r.data),
  createDestination: (data: Partial<AdminDestination> & { name: string; slug: string }) =>
    api.post('/destinations', data).then((r) => r.data),
  updateDestination: (id: string, data: Partial<AdminDestination>) =>
    api.put(`/destinations/${id}`, data).then((r) => r.data),
  deleteDestination: (id: string) => api.delete(`/destinations/${id}`),
}
