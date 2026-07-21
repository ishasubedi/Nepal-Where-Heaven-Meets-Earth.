import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import AdminSidebar from './AdminSidebar'
import { useAuth } from '../../context/AuthContext'

const ADMIN_ROLES = ['admin', 'super_admin']

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { user } = useAuth()

  // In production this also verifies the access token role server-side on
  // every admin API call — this client check only hides the UI, it isn't the security boundary.
  if (!user || !ADMIN_ROLES.includes(user.role)) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="flex min-h-screen bg-himalaya-950">
      <AdminSidebar />
      <main className="flex-1 p-8 md:p-12">{children}</main>
    </div>
  )
}
