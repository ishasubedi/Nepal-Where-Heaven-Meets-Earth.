import { useEffect, useState } from 'react'
import AdminLayout from '../../components/admin/AdminLayout'
import { adminService, type AdminDestination } from '../../services/adminService'

export default function AdminDestinationsPage() {
  const [destinations, setDestinations] = useState<AdminDestination[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [province, setProvince] = useState('')
  const [category, setCategory] = useState<'famous' | 'hidden'>('hidden')

  function load() {
    setLoading(true)
    adminService
      .listDestinations()
      .then(setDestinations)
      .finally(() => setLoading(false))
  }
  useEffect(load, [])

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    const slug = name.toLowerCase().trim().replace(/\s+/g, '-')
    await adminService.createDestination({ name, slug, province, category })
    setName('')
    setProvince('')
    setShowForm(false)
    load()
  }

  async function handleDelete(id: string) {
    await adminService.deleteDestination(id)
    setDestinations((prev) => prev.filter((d) => d._id !== id))
  }

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-h1">Destinations</h1>
        <button
          onClick={() => setShowForm((s) => !s)}
          className="bg-rhododendron-600 hover:bg-rhododendron-700 transition-colors text-sm font-medium px-5 py-2.5 rounded-full"
        >
          {showForm ? 'Cancel' : '+ Add destination'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="grid sm:grid-cols-4 gap-4 mb-8 bg-everest-700/20 border border-snow-50/10 rounded-xl p-5">
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Destination name"
            className="bg-everest-700/30 border border-snow-50/15 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-golden-500"
          />
          <input
            required
            value={province}
            onChange={(e) => setProvince(e.target.value)}
            placeholder="Province"
            className="bg-everest-700/30 border border-snow-50/15 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-golden-500"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as 'famous' | 'hidden')}
            className="bg-everest-700/30 border border-snow-50/15 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-golden-500"
          >
            <option value="hidden">Hidden gem</option>
            <option value="famous">Famous</option>
          </select>
          <button type="submit" className="bg-golden-500 text-himalaya-950 font-medium rounded-lg text-sm">
            Save
          </button>
        </form>
      )}

      <div className="border border-snow-50/10 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-everest-700/30 text-stone-400 text-left">
            <tr>
              <th className="px-4 py-3 font-normal">Name</th>
              <th className="px-4 py-3 font-normal">Province</th>
              <th className="px-4 py-3 font-normal">Category</th>
              <th className="px-4 py-3 font-normal">Rating</th>
              <th className="px-4 py-3 font-normal"></th>
            </tr>
          </thead>
          <tbody>
            {destinations.map((d) => (
              <tr key={d._id} className="border-t border-snow-50/10">
                <td className="px-4 py-3">{d.name}</td>
                <td className="px-4 py-3 text-stone-300">{d.province}</td>
                <td className="px-4 py-3 capitalize">{d.category}</td>
                <td className="px-4 py-3 font-data text-golden-500">
                  {d.averageRating.toFixed(1)} ({d.reviewCount})
                </td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => handleDelete(d._id)} className="text-rhododendron-600 text-xs hover:underline">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {!loading && destinations.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-stone-400">
                  No destinations yet — add the first one above.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  )
}
