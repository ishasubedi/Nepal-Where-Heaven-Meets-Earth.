import { PROVINCES, DIFFICULTIES } from '../../data/mockDestinations'
import type { Filters } from '../../hooks/useDestinationSearch'

type Props = {
  filters: Filters
  setFilters: React.Dispatch<React.SetStateAction<Filters>>
  toggleProvince: (p: string) => void
  toggleDifficulty: (d: string) => void
  reset: () => void
}

export default function FilterSidebar({ filters, setFilters, toggleProvince, toggleDifficulty, reset }: Props) {
  return (
    <aside className="w-full md:w-64 flex-shrink-0">
      <div className="flex items-center justify-between mb-6">
        <p className="font-data text-xs uppercase tracking-wide text-stone-400">Filters</p>
        <button onClick={reset} className="text-xs text-golden-500 hover:underline">
          Reset
        </button>
      </div>

      <div className="mb-8">
        <p className="text-sm font-medium mb-3">Category</p>
        <div className="flex gap-2">
          {(['all', 'famous', 'hidden'] as const).map((c) => (
            <button
              key={c}
              onClick={() => setFilters((f) => ({ ...f, category: c }))}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                filters.category === c
                  ? 'bg-golden-500 border-golden-500 text-himalaya-950'
                  : 'border-snow-50/20 text-stone-300 hover:border-snow-50/40'
              }`}
            >
              {c === 'all' ? 'All' : c === 'famous' ? 'Famous' : 'Hidden gems'}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <p className="text-sm font-medium mb-3">Province</p>
        <div className="space-y-2">
          {PROVINCES.map((p) => (
            <label key={p} className="flex items-center gap-2 text-sm text-stone-300 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.provinces.includes(p)}
                onChange={() => toggleProvince(p)}
                className="accent-golden-500"
              />
              {p}
            </label>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <p className="text-sm font-medium mb-3">Difficulty</p>
        <div className="space-y-2">
          {DIFFICULTIES.map((d) => (
            <label key={d} className="flex items-center gap-2 text-sm text-stone-300 cursor-pointer capitalize">
              <input
                type="checkbox"
                checked={filters.difficulties.includes(d)}
                onChange={() => toggleDifficulty(d)}
                className="accent-golden-500"
              />
              {d}
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="text-sm font-medium mb-3">
          Max budget: <span className="text-golden-500 font-data">${filters.maxBudget.toLocaleString()}</span>
        </p>
        <input
          type="range"
          min={100}
          max={4000}
          step={100}
          value={filters.maxBudget}
          onChange={(e) => setFilters((f) => ({ ...f, maxBudget: Number(e.target.value) }))}
          className="w-full accent-golden-500"
        />
      </div>
    </aside>
  )
}
