import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import DestinationHero from '../components/destination/DestinationHero'
import OverviewSection from '../components/destination/OverviewSection'
import MapAndItinerary from '../components/destination/MapAndItinerary'
import StayAndDoSection from '../components/destination/StayAndDoSection'
import NearbySection from '../components/destination/NearbySection'
import EssentialsSection from '../components/destination/EssentialsSection'
import { ReviewsSection, FAQSection } from '../components/destination/ReviewsAndFAQ'
import { dolpo } from '../data/mockDestinationDolpo'

// In production this page reads `slug` from the route and fetches
// GET /api/destinations/:slug instead of the imported mock.
export default function DestinationDetailPage() {
  const d = dolpo

  return (
    <>
      <Navbar />
      <DestinationHero d={d} />
      <OverviewSection d={d} />
      <MapAndItinerary d={d} />
      <StayAndDoSection d={d} />
      <NearbySection d={d} />
      <EssentialsSection d={d} />
      <ReviewsSection d={d} />
      <FAQSection d={d} />
      <Footer />
    </>
  )
}
