import { Link } from 'react-router-dom'
import type { DestinationDetail } from '../../data/mockDestinationDolpo'

export default function QuickFactsCard({ d }: { d: DestinationDetail }) {
  const rows: [string, string][] = [
    ['Province', d.province],
    ['District', d.district],
    ['Elevation', `${d.elevationMeters.toLocaleString()}m`],
    ['Coordinates', `${d.coordinates.lat}°N, ${d.coordinates.lng}°E`],
    ['Difficulty', d.difficulty],
    ['Best season', d.bestSeason.join(', ')],
    ['Duration', `${d.suggestedDurationDays} days`],
    ['Budget', `$${d.estimatedBudgetUsd.min.toLocaleString()}–${d.estimatedBudgetUsd.max.toLocaleString()}`],
  ]

  return (
    <aside className="bg-everest-700/40 border border-snow-50/10 rounded-xl p-6 font-data text-sm">
      <ul className="space-y-3">
        {rows.map(([label, value]) => (
          <li key={label} className="flex justify-between gap-4">
            <span className="text-stone-400 uppercase tracking-wide text-xs pt-0.5">{label}</span>
            <span className="text-right text-golden-400">{value}</span>
          </li>
        ))}
      </ul>
      <Link
        to={`/destinations/${d.slug}/book`}
        className="block text-center w-full mt-6 bg-rhododendron-600 hover:bg-rhododendron-700 transition-colors font-body font-medium text-sm py-3 rounded-full"
      >
        Plan this trip
      </Link>
    </aside>
  )
}
