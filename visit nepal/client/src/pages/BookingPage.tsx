import { useState } from 'react'
import { useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import PackageSelector from '../components/booking/PackageSelector'
import PriceSummary from '../components/booking/PriceSummary'
import BookingConfirmation from '../components/booking/BookingConfirmation'
import { bookingService, type Booking, type PackageType } from '../services/bookingService'
import { dolpo } from '../data/mockDestinationDolpo'

// In production `destination` is fetched by slug from GET /api/destinations/:slug
// instead of the imported mock, and basePriceUsd comes from its estimatedBudgetUsd.min.
export default function BookingPage() {
  useParams<{ slug: string }>() // slug will select the real destination once wired to the API
  const destination = dolpo
  const basePriceUsd = destination.estimatedBudgetUsd.min

  const [packageType, setPackageType] = useState<PackageType>('guided')
  const [startDate, setStartDate] = useState('')
  const [travelers, setTravelers] = useState(2)
  const [contactName, setContactName] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [contactPhone, setContactPhone] = useState('')
  const [specialRequests, setSpecialRequests] = useState('')

  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [booking, setBooking] = useState<Booking | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    if (!startDate) return setError('Choose a departure date.')
    if (!contactName || !contactEmail || !contactPhone) return setError('Fill in your contact details.')

    setSubmitting(true)
    try {
      const result = await bookingService.create({
        destinationSlug: destination.slug,
        packageType,
        startDate,
        travelers,
        contactName,
        contactEmail,
        contactPhone,
        specialRequests,
      })
      setBooking(result)
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Something went wrong placing that booking. Try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (booking) {
    return (
      <>
        <Navbar />
        <BookingConfirmation booking={booking} />
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <section className="pt-32 px-8 md:px-16 pb-24">
        <p className="font-data text-xs uppercase tracking-widest text-golden-500 mb-2">
          {destination.province} · {destination.district}
        </p>
        <h1 className="font-display text-h1 mb-10">Book your trip to {destination.name}</h1>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-[1fr_340px] gap-12">
          <div className="space-y-10">
            <div>
              <p className="font-medium mb-4">Choose a package</p>
              <PackageSelector value={packageType} onChange={setPackageType} />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="text-sm text-stone-300 block mb-1.5">Departure date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full bg-everest-700/30 border border-snow-50/15 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-golden-500"
                />
              </div>
              <div>
                <label className="text-sm text-stone-300 block mb-1.5">Travelers</label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={travelers}
                  onChange={(e) => setTravelers(Number(e.target.value))}
                  className="w-full bg-everest-700/30 border border-snow-50/15 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-golden-500"
                />
              </div>
            </div>

            <div>
              <p className="font-medium mb-4">Contact details</p>
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="text-sm text-stone-300 block mb-1.5">Full name</label>
                  <input
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full bg-everest-700/30 border border-snow-50/15 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-golden-500"
                  />
                </div>
                <div>
                  <label className="text-sm text-stone-300 block mb-1.5">Phone</label>
                  <input
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    className="w-full bg-everest-700/30 border border-snow-50/15 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-golden-500"
                  />
                </div>
              </div>
              <label className="text-sm text-stone-300 block mb-1.5">Email</label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="w-full bg-everest-700/30 border border-snow-50/15 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-golden-500 mb-6"
              />
              <label className="text-sm text-stone-300 block mb-1.5">Special requests (optional)</label>
              <textarea
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                rows={3}
                className="w-full bg-everest-700/30 border border-snow-50/15 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-golden-500"
              />
            </div>

            {error && <p className="text-rhododendron-600 text-sm">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="bg-rhododendron-600 hover:bg-rhododendron-700 transition-colors font-medium px-8 py-3.5 rounded-full disabled:opacity-60"
            >
              {submitting ? 'Placing booking…' : 'Confirm booking'}
            </button>
          </div>

          <PriceSummary basePriceUsd={basePriceUsd} packageType={packageType} travelers={travelers} />
        </form>
      </section>
      <Footer />
    </>
  )
}
