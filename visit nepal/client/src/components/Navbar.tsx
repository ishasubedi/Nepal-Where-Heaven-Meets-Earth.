import { motion } from 'framer-motion'

const LINKS = ['Destinations', 'Hidden gems', 'Adventure', 'Culture', 'Plan my journey']

export default function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16 py-6"
    >
      <span className="font-display text-lg tracking-wide">Hidden Nepal</span>
      <nav className="hidden md:flex items-center gap-8 text-sm font-body text-stone-300">
        {LINKS.map((link) => (
          <a key={link} href="#" className="hover:text-snow-50 transition-colors">
            {link}
          </a>
        ))}
      </nav>
      <button className="hidden md:block border border-golden-500 text-golden-500 text-sm px-5 py-2 rounded-full hover:bg-golden-500 hover:text-himalaya-950 transition-colors">
        Sign in
      </button>
    </motion.header>
  )
}
