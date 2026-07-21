import { Link } from 'react-router-dom'
import type { DestinationSummary } from '../../data/mockDestinations'

export default function ResultsGrid({ results }: { results: DestinationSummary[] }) {
  if (results.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-24 text-center">
        <p className="font-display text-xl mb-2">No destinations match yet</p>
        <p className="text-stone-400 text-sm">Try widening the budget or clearing a filter.</p>
      </div>
    )
  }

  return (
    <div className="flex-1 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {results.map((d) => (
        <Link
          key={d.slug}
          to={`/destinations/${d.slug}`}
          className="group relative h-72 rounded-xl overflow-hidden bg-everest-700 block"
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: `url('${d.heroImage}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-himalaya-950/90 via-himalaya-950/10 to-transparent" />
          <div className="absolute top-4 left-4">
            <span
              className={`text-xs px-2.5 py-1 rounded-full font-data ${
                d.category === 'hidden' ? 'bg-golden-500 text-himalaya-950' : 'bg-sky-400 text-himalaya-950'
              }`}
            >
              {d.category === 'hidden' ? 'Hidden gem' : 'Famous'}
            </span>
          </div>
          <div className="absolute bottom-0 p-5">
            <p className="font-display text-xl">{d.name}</p>
            <p className="font-data text-xs text-golden-500 mt-1">
              {d.province} · {d.elevationMeters.toLocaleString()}m · ${d.budgetMin.toLocaleString()}+
            </p>
          </div>
        </Link>
      ))}
    </div>
  )
}
