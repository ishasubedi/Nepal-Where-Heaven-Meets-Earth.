import type { DestinationDetail } from '../../data/mockDestinationDolpo'

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="font-data text-xs uppercase text-stone-400 mb-3">{title}</p>
      <ul className="space-y-1.5 text-stone-300 text-sm">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  )
}

export default function EssentialsSection({ d }: { d: DestinationDetail }) {
  return (
    <section id="essentials" className="px-8 md:px-16 py-20">
      <h2 className="font-display text-h2 mb-8">Travel essentials</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <List title="Packing list" items={d.packingList} />
        <List title="Travel tips" items={d.travelTips} />
        <List title="Local cuisine" items={d.localCuisine} />
        <List title="Souvenirs" items={d.souvenirs} />
      </div>
      <div className="mt-10 grid sm:grid-cols-2 gap-10">
        <div>
          <p className="font-data text-xs uppercase text-stone-400 mb-3">Emergency contacts</p>
          {d.emergencyContacts.map((c) => (
            <div key={c.label} className="flex justify-between text-sm py-1.5 border-b border-snow-50/10">
              <span className="text-stone-300">{c.label}</span>
              <span className="font-data text-golden-500">{c.phone}</span>
            </div>
          ))}
        </div>
        <div>
          <p className="font-data text-xs uppercase text-stone-400 mb-3">Local language</p>
          <p className="text-stone-300 text-sm">{d.localLanguage}</p>
        </div>
      </div>
    </section>
  )
}
