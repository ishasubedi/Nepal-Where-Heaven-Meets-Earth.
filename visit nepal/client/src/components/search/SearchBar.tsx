import type { Filters } from '../../hooks/useDestinationSearch'

export default function SearchBar({
  filters,
  setFilters,
  resultCount,
}: {
  filters: Filters
  setFilters: React.Dispatch<React.SetStateAction<Filters>>
  resultCount: number
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div>
        <input
          type="text"
          value={filters.q}
          onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
          placeholder="Search destinations, activities, tags…"
          className="w-full sm:w-96 bg-everest-700/30 border border-snow-50/15 rounded-full px-5 py-2.5 text-sm placeholder:text-stone-400 focus:outline-none focus:border-golden-500"
        />
        <p className="text-xs text-stone-400 mt-2">{resultCount} destinations match</p>
      </div>
      <select
        value={filters.sort}
        onChange={(e) => setFilters((f) => ({ ...f, sort: e.target.value as Filters['sort'] }))}
        className="bg-everest-700/30 border border-snow-50/15 rounded-full px-4 py-2.5 text-sm focus:outline-none focus:border-golden-500"
      >
        <option value="name">Sort: A–Z</option>
        <option value="budget-low">Sort: budget, low to high</option>
        <option value="budget-high">Sort: budget, high to low</option>
        <option value="elevation">Sort: elevation, high to low</option>
      </select>
    </div>
  )
}
