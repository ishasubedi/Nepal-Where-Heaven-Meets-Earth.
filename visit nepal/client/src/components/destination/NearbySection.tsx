import type { DestinationDetail } from '../../data/mockDestinationDolpo'

export default function NearbySection({ d }: { d: DestinationDetail }) {
  return (
    <section id="nearby" className="px-8 md:px-16 py-20 bg-everest-700/20">
      <h2 className="font-display text-h2 mb-8">Nearby attractions</h2>
      <div className="flex gap-5 overflow-x-auto pb-2">
        {d.nearby.map((n) => (
          <div
            key={n.name}
            className="min-w-[220px] rounded-xl border border-snow-50/10 p-5 bg-himalaya-950 flex-shrink-0"
          >
            <p className="font-display text-lg">{n.name}</p>
            <p className="font-data text-xs text-golden-500 mt-1">{n.distanceKm} km away</p>
          </div>
        ))}
      </div>
    </section>
  )
}
