import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { bookingService, type Booking } from '../services/bookingService'

const STATUS_STYLES: Record<Booking['status'], string> = {
  pending: 'bg-golden-500/20 text-golden-500',
  confirmed: 'bg-forest-600/30 text-sky-400',
  cancelled: 'bg-rhododendron-600/20 text-rhododendron-600',
  completed: 'bg-snow-50/10 text-stone-300',
}

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [cancellingId, setCancellingId] = useState<string | null>(null)

  useEffect(() => {
    bookingService
      .listMine()
      .then(setBookings)
      .finally(() => setLoading(false))
  }, [])

  async function handleCancel(id: string) {
    setCancellingId(id)
    try {
      const updated = await bookingService.cancel(id)
      setBookings((prev) => prev.map((b) => (b._id === id ? updated : b)))
    } finally {
      setCancellingId(null)
    }
  }

  return (
    <>
      <Navbar />
      <section className="pt-32 px-8 md:px-16 pb-24 min-h-[60vh]">
        <h1 className="font-display text-h1 mb-10">My bookings</h1>

        {loading && <p className="text-stone-400">Loading your bookings…</p>}

        {!loading && bookings.length === 0 && (
          <p className="text-stone-400">No bookings yet — once you book a trip, it shows up here.</p>
        )}

        <div className="space-y-4">
          {bookings.map((b) => (
            <div
              key={b._id}
              className="border border-snow-50/10 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <p className="font-display text-lg">{b.destination.name}</p>
                <p className="font-data text-xs text-stone-400 mt-1">
                  {b.confirmationCode} · {new Date(b.startDate).toLocaleDateString()} · {b.travelers} travelers
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-data text-golden-500">${b.totalUsd.toLocaleString()}</span>
                <span className={`text-xs px-3 py-1 rounded-full capitalize ${STATUS_STYLES[b.status]}`}>
                  {b.status}
                </span>
                {b.status === 'pending' || b.status === 'confirmed' ? (
                  <button
                    onClick={() => handleCancel(b._id)}
                    disabled={cancellingId === b._id}
                    className="text-xs text-rhododendron-600 hover:underline disabled:opacity-50"
                  >
                    {cancellingId === b._id ? 'Cancelling…' : 'Cancel'}
                  </button>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </>
  )
}
