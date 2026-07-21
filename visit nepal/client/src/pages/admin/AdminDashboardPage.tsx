import { useEffect, useState } from 'react'
import AdminLayout from '../../components/admin/AdminLayout'
import StatCard from '../../components/admin/StatCard'
import { adminService } from '../../services/adminService'
import type { Booking } from '../../services/bookingService'

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<{ userCount: number; destinationCount: number; bookingCount: number; revenueUsd: number } | null>(null)
  const [recentBookings, setRecentBookings] = useState<Booking[]>([])

  useEffect(() => {
    adminService.stats().then(setStats).catch(() => {})
    adminService
      .listAllBookings()
      .then((b) => setRecentBookings(b.slice(0, 5)))
      .catch(() => {})
  }, [])

  return (
    <AdminLayout>
      <h1 className="font-display text-h1 mb-8">Dashboard</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
        <StatCard label="Users" value={stats ? stats.userCount.toLocaleString() : '—'} />
        <StatCard label="Destinations" value={stats ? stats.destinationCount.toLocaleString() : '—'} />
        <StatCard label="Bookings" value={stats ? stats.bookingCount.toLocaleString() : '—'} />
        <StatCard
          label="Revenue"
          value={stats ? `$${stats.revenueUsd.toLocaleString()}` : '—'}
          hint="Confirmed + completed bookings"
        />
      </div>

      <p className="font-data text-xs uppercase text-stone-400 mb-4">Recent bookings</p>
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
            {recentBookings.map((b) => (
              <tr key={b._id} className="border-t border-snow-50/10">
                <td className="px-4 py-3 font-data text-golden-500">{b.confirmationCode}</td>
                <td className="px-4 py-3">{b.destination.name}</td>
                <td className="px-4 py-3">{b.travelers}</td>
                <td className="px-4 py-3 font-data">${b.totalUsd.toLocaleString()}</td>
                <td className="px-4 py-3 capitalize">{b.status}</td>
              </tr>
            ))}
            {recentBookings.length === 0 && (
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
