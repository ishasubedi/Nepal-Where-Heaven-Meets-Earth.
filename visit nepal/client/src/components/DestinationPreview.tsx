import { motion } from 'framer-motion'
import Ridgeline from './Ridgeline'

type Destination = {
  name: string
  region: string
  elevation: string
  image: string
}

const FAMOUS: Destination[] = [
  { name: 'Everest region', region: 'Province 1', elevation: '8,849m', image: '/assets/destinations/everest.jpg' },
  { name: 'Annapurna', region: 'Gandaki', elevation: '8,091m', image: '/assets/destinations/annapurna.jpg' },
  { name: 'Pokhara', region: 'Gandaki', elevation: '822m', image: '/assets/destinations/pokhara.jpg' },
  { name: 'Lumbini', region: 'Lumbini', elevation: '150m', image: '/assets/destinations/lumbini.jpg' },
]

const HIDDEN: Destination[] = [
  { name: 'Upper Dolpo', region: 'Karnali', elevation: '3,700m', image: '/assets/destinations/dolpo.jpg' },
  { name: 'Tsum Valley', region: 'Gandaki', elevation: '3,700m', image: '/assets/destinations/tsum.jpg' },
  { name: 'Limi Valley', region: 'Karnali', elevation: '3,700m', image: '/assets/destinations/limi.jpg' },
  { name: 'Rara Lake', region: 'Karnali', elevation: '2,990m', image: '/assets/destinations/rara.jpg' },
]

function Row({ title, items, accent }: { title: string; items: Destination[]; accent: string }) {
  return (
    <div className="mb-16">
      <div className="flex items-baseline justify-between mb-6">
        <h3 className="font-display text-h2">{title}</h3>
        <span className={`font-data text-xs uppercase tracking-wide ${accent}`}>
          {items.length} of many
        </span>
      </div>
      <div className="flex gap-5 overflow-x-auto pb-4 -mx-8 px-8 md:mx-0 md:px-0">
        {items.map((d, i) => (
          <motion.div
            key={d.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="group relative min-w-[260px] h-[340px] rounded-xl overflow-hidden bg-everest-700 flex-shrink-0"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url('${d.image}')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-himalaya-950/90 via-himalaya-950/10 to-transparent" />
            <div className="absolute bottom-0 p-5">
              <p className="font-display text-xl">{d.name}</p>
              <p className="font-data text-xs text-golden-500 mt-1">
                {d.region} · {d.elevation}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default function DestinationPreview() {
  return (
    <section className="relative bg-himalaya-950 px-8 md:px-16 py-24">
      <Row title="The Nepal you know" items={FAMOUS} accent="text-sky-400" />
      <Row title="The Nepal beyond the map" items={HIDDEN} accent="text-golden-500" />
      <Ridgeline className="mt-8 opacity-60" />
    </section>
  )
}
