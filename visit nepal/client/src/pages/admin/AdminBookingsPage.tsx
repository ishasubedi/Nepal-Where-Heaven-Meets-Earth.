import { useEffect, useState } from 'react'
import AdminLayout from '../../components/admin/AdminLayout'
import { adminService } from '../../services/adminService'
import type { Booking } from '../../services/bookingService'

const STATUSES: Booking['status'][] = ['pending', 'confirmed', 'cancelled', 'completed']

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    adminService
      .listAllBookings()
      .then(setBookings)
      .finally(() => setLoading(false))
  }, [])

  async function handleStatusChange(id: string, status: Booking['status']) {
    const updated = await adminService.updateBookingStatus(id, status)
    setBookings((prev) => prev.map((b) => (b._id === id ? updated : b)))
  }

  return (
    <AdminLayout>
      <h1 className="font-display text-h1 mb-8">Bookings</h1>
      <div className="border border-snow-50/10 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-everest-700/30 text-stone-400 text-left">
            <tr>
              <th className="px-4 py-3 font-normal">Code</th>
              <th className="px-4 py-3 font-normal">Destination</th>
              <th className="px-4 py-3 font-normal">Travelers</th>
              <th className="px-4 py-3 font-normal">Total</th>
              <th className="px-4 py-3 font-normal">Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b._id} className="border-t border-snow-50/10">
                <td className="px-4 py-3 font-data text-golden-500">{b.confirmationCode}</td>
                <td className="px-4 py-3">{b.destination.name}</td>
                <td className="px-4 py-3">{b.travelers}</td>
                <td className="px-4 py-3 font-data">${b.totalUsd.toLocaleString()}</td>
                <td className="px-4 py-3">
                  <select
                    value={b.status}
                    onChange={(e) => handleStatusChange(b._id, e.target.value as Booking['status'])}
                    className="bg-everest-700/30 border border-snow-50/15 rounded-lg px-3 py-1.5 text-xs capitalize focus:outline-none focus:border-golden-500"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
            {!loading && bookings.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-stone-400">
                  No bookings yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  )
}
