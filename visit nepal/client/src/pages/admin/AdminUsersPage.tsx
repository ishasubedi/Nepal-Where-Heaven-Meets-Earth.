import { useEffect, useState } from 'react'
import AdminLayout from '../../components/admin/AdminLayout'
import { adminService, type AdminUser } from '../../services/adminService'

const ROLES = ['tourist', 'guide', 'hotel_owner', 'homestay_owner', 'photographer', 'blogger', 'moderator', 'admin', 'super_admin']

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    adminService
      .listUsers()
      .then(setUsers)
      .finally(() => setLoading(false))
  }, [])

  async function handleRoleChange(id: string, role: string) {
    const updated = await adminService.updateUserRole(id, role)
    setUsers((prev) => prev.map((u) => (u._id === id ? updated : u)))
  }

  return (
    <AdminLayout>
      <h1 className="font-display text-h1 mb-8">Users</h1>
      <div className="border border-snow-50/10 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-everest-700/30 text-stone-400 text-left">
            <tr>
              <th className="px-4 py-3 font-normal">Name</th>
              <th className="px-4 py-3 font-normal">Email</th>
              <th className="px-4 py-3 font-normal">Verified</th>
              <th className="px-4 py-3 font-normal">Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} className="border-t border-snow-50/10">
                <td className="px-4 py-3">{u.name}</td>
                <td className="px-4 py-3 text-stone-300">{u.email}</td>
                <td className="px-4 py-3">
                  {u.isEmailVerified ? (
                    <span className="text-forest-600 text-xs">Verified</span>
                  ) : (
                    <span className="text-stone-400 text-xs">Unverified</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <select
                    value={u.role}
                    onChange={(e) => handleRoleChange(u._id, e.target.value)}
                    className="bg-everest-700/30 border border-snow-50/15 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-golden-500"
                  >
                    {ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r.replace('_', ' ')}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
            {!loading && users.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-stone-400">
                  No users yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  )
}
