import { NavLink } from 'react-router-dom'

const LINKS = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/destinations', label: 'Destinations' },
  { to: '/admin/bookings', label: 'Bookings' },
  { to: '/admin/users', label: 'Users' },
]

export default function AdminSidebar() {
  return (
    <aside className="w-56 flex-shrink-0 border-r border-snow-50/10 min-h-screen py-8 px-4">
      <p className="font-display text-lg px-3 mb-8">Hidden Nepal</p>
      <nav className="space-y-1">
        {LINKS.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            className={({ isActive }) =>
              `block px-3 py-2 rounded-lg text-sm transition-colors ${
                isActive ? 'bg-golden-500/15 text-golden-500' : 'text-stone-300 hover:bg-snow-50/5'
              }`
            }
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
