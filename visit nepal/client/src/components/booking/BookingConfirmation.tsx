import { Link } from 'react-router-dom'
import type { Booking } from '../../services/bookingService'

export default function BookingConfirmation({ booking }: { booking: Booking }) {
  return (
    <div className="max-w-lg mx-auto text-center py-16 px-8">
      <p className="font-data text-xs uppercase tracking-widest text-golden-500 mb-3">Booking confirmed</p>
      <h1 className="font-display text-h1 mb-6">You're going to {booking.destination.name}</h1>

      <div className="bg-everest-700/40 border border-snow-50/10 rounded-xl p-8 text-left">
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-stone-400 text-xs uppercase">Confirmation code</p>
            <p className="font-data text-golden-500 text-lg">{booking.confirmationCode}</p>
          </div>
          {/* Real build renders an actual QR (e.g. via `qrcode` npm package) encoding the confirmation code */}
          <div className="w-16 h-16 bg-snow-50 rounded grid grid-cols-4 grid-rows-4 gap-0.5 p-1.5">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className={(i * 7) % 3 === 0 ? 'bg-himalaya-950' : ''} />
            ))}
          </div>
        </div>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-stone-400">Departure</dt>
            <dd>{new Date(booking.startDate).toLocaleDateString()}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-stone-400">Travelers</dt>
            <dd>{booking.travelers}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-stone-400">Total paid</dt>
            <dd className="font-data text-golden-500">${booking.totalUsd.toLocaleString()}</dd>
          </div>
        </dl>
      </div>

      <div className="flex gap-4 justify-center mt-8">
        <Link to="/account/bookings" className="text-golden-500 text-sm hover:underline">
          View my bookings
        </Link>
        <Link to="/" className="text-stone-400 text-sm hover:underline">
          Back home
        </Link>
      </div>
    </div>
  )
}
