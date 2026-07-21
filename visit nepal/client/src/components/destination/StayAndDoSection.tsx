import type { DestinationDetail } from '../../data/mockDestinationDolpo'

export default function StayAndDoSection({ d }: { d: DestinationDetail }) {
  return (
    <section id="stay" className="px-8 md:px-16 py-20">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="font-display text-h2 mb-6">Where to stay</h2>
          <p className="text-stone-400 text-sm mb-6">{d.stay.note}</p>
          {d.stay.homestays.map((h) => (
            <div key={h.name} className="flex justify-between items-center py-3 border-b border-snow-50/10">
              <span>{h.name}</span>
              <span className="font-data text-golden-500 text-sm">${h.pricePerNightUsd}/night</span>
            </div>
          ))}
          <p className="font-data text-xs uppercase text-stone-400 mt-6 mb-2">Camping zones</p>
          <div className="flex flex-wrap gap-2">
            {d.stay.campingZones.map((z) => (
              <span key={z} className="text-xs border border-snow-50/20 rounded-full px-3 py-1 text-stone-300">
                {z}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-display text-h2 mb-6">Things to do</h2>
          <ul className="space-y-3">
            {d.thingsToDo.map((t) => (
              <li key={t} className="flex gap-3 text-stone-300">
                <span className="text-golden-500">—</span>
                {t}
              </li>
            ))}
          </ul>
          <p className="font-data text-xs uppercase text-stone-400 mt-6 mb-2">Photography spots</p>
          <div className="flex flex-wrap gap-2">
            {d.photographySpots.map((p) => (
              <span key={p} className="text-xs border border-golden-500/30 text-golden-500 rounded-full px-3 py-1">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
