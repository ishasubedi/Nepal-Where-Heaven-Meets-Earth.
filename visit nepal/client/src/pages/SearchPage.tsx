import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import FilterSidebar from '../components/search/FilterSidebar'
import SearchBar from '../components/search/SearchBar'
import ResultsGrid from '../components/search/ResultsGrid'
import { useDestinationSearch } from '../hooks/useDestinationSearch'

// In production, `results` comes from GET /api/destinations with the same
// filters as query params instead of the client-side mock filter.
export default function SearchPage() {
  const { filters, setFilters, toggleProvince, toggleDifficulty, reset, results } = useDestinationSearch()

  return (
    <>
      <Navbar />
      <section className="pt-32 px-8 md:px-16 pb-24">
        <h1 className="font-display text-h1 mb-10">Explore every corner of Nepal</h1>
        <div className="flex flex-col md:flex-row gap-10">
          <FilterSidebar
            filters={filters}
            setFilters={setFilters}
            toggleProvince={toggleProvince}
            toggleDifficulty={toggleDifficulty}
            reset={reset}
          />
          <div className="flex-1">
            <SearchBar filters={filters} setFilters={setFilters} resultCount={results.length} />
            <ResultsGrid results={results} />
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
