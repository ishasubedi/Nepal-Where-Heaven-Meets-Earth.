import { motion } from 'framer-motion'
import Ridgeline from './Ridgeline'

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-himalaya-950">
      {/* Background image — swap for drone footage <video> once assets are sourced */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/assets/hero/sunrise-over-himalaya.jpg')",
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-himalaya-fade" />

      <div className="relative z-10 h-full flex flex-col justify-end px-8 md:px-16 pb-32">
        <motion.p
          initial={{ opacity: 0, filter: 'blur(6px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-data text-sm tracking-[0.2em] text-golden-500 uppercase mb-4"
        >
          27.9881° N · 86.9250° E — and 76 districts more
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
          className="font-display text-hero leading-[0.95] max-w-4xl"
        >
          Beyond every mountain
          <br />
          lies another story
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="mt-6 max-w-xl text-stone-300 text-lg"
        >
          Explore the world's highest mountains, sacred monasteries, hidden
          valleys, crystal lakes, untouched forests, and authentic Himalayan
          culture.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <button className="bg-rhododendron-600 hover:bg-rhododendron-700 transition-colors px-7 py-3 rounded-full font-body font-medium">
            Explore Nepal
          </button>
          <button className="border border-snow-50/40 hover:border-snow-50 transition-colors px-7 py-3 rounded-full font-body">
            Hidden gems
          </button>
          <button className="border border-snow-50/40 hover:border-snow-50 transition-colors px-7 py-3 rounded-full font-body">
            Plan my journey
          </button>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-10">
        <Ridgeline />
      </div>
    </section>
  )
}
