import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Ridgeline from '../Ridgeline'

export default function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle: string
  children: ReactNode
}) {
  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-himalaya-950">
      <div className="hidden md:flex flex-col justify-between p-12 relative overflow-hidden bg-everest-700/30">
        <Link to="/" className="font-display text-lg">
          Hidden Nepal
        </Link>
        <div>
          <p className="font-display text-4xl leading-tight max-w-sm">
            Beyond every mountain lies another story
          </p>
          <p className="text-stone-300 mt-4 max-w-sm text-sm">
            Join travelers exploring Nepal's mountains, valleys, and villages
            most maps don't name.
          </p>
        </div>
        <Ridgeline className="opacity-70" />
      </div>

      <div className="flex flex-col justify-center px-8 sm:px-16 py-16">
        <div className="w-full max-w-sm mx-auto">
          <h1 className="font-display text-h2 mb-2">{title}</h1>
          <p className="text-stone-400 text-sm mb-8">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  )
}
