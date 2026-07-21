import { motion } from 'framer-motion'
import type { DestinationDetail } from '../../data/mockDestinationDolpo'

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'map', label: 'Map & route' },
  { id: 'stay', label: 'Stay & do' },
  { id: 'nearby', label: 'Nearby' },
  { id: 'essentials', label: 'Essentials' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'faq', label: 'FAQ' },
]

export default function DestinationHero({ d }: { d: DestinationDetail }) {
  return (
    <>
      <section className="relative h-[70vh] w-full overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${d.heroImage}')` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-himalaya-950 via-himalaya-950/20 to-himalaya-950/40" />
        <div className="relative z-10 h-full flex flex-col justify-end px-8 md:px-16 pb-16">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-data text-xs uppercase tracking-[0.2em] text-golden-500 mb-3"
          >
            {d.province} · {d.district}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="font-display text-h1"
          >
            {d.name}
          </motion.h1>
        </div>
      </section>

      <nav className="sticky top-0 z-40 bg-himalaya-950/95 backdrop-blur border-b border-snow-50/10 overflow-x-auto">
        <ul className="flex gap-8 px-8 md:px-16 text-sm text-stone-300 whitespace-nowrap">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="inline-block py-4 hover:text-golden-500 transition-colors">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
