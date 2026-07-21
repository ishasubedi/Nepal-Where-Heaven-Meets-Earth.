import { useState } from 'react'
import type { DestinationDetail } from '../../data/mockDestinationDolpo'

export function ReviewsSection({ d }: { d: DestinationDetail }) {
  return (
    <section id="reviews" className="px-8 md:px-16 py-20 bg-everest-700/20">
      <div className="flex items-baseline gap-4 mb-8">
        <h2 className="font-display text-h2">Reviews</h2>
        <span className="font-data text-golden-500 text-lg">
          {d.averageRating.toFixed(1)} · {d.reviewCount} trekkers
        </span>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {d.reviews.map((r) => (
          <div key={r.author} className="border border-snow-50/10 rounded-xl p-5">
            <div className="flex justify-between mb-2">
              <span className="font-medium">{r.author}</span>
              <span className="font-data text-golden-500 text-sm">{r.rating.toFixed(1)}</span>
            </div>
            <p className="text-stone-300 text-sm">{r.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function FAQSection({ d }: { d: DestinationDetail }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="px-8 md:px-16 py-20">
      <h2 className="font-display text-h2 mb-8">Frequently asked</h2>
      <div className="divide-y divide-snow-50/10 border-t border-b border-snow-50/10">
        {d.faqs.map((f, i) => (
          <div key={f.q}>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full text-left py-5 flex justify-between items-center"
            >
              <span className="font-medium">{f.q}</span>
              <span className="text-golden-500">{open === i ? '−' : '+'}</span>
            </button>
            {open === i && <p className="text-stone-300 text-sm pb-5 max-w-2xl">{f.a}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}
