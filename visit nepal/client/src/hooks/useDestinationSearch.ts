import { useMemo, useState } from 'react'
import { destinations, type DestinationSummary } from '../data/mockDestinations'

export type Filters = {
  q: string
  category: 'all' | 'famous' | 'hidden'
  provinces: string[]
  difficulties: string[]
  maxBudget: number
  sort: 'name' | 'budget-low' | 'budget-high' | 'elevation'
}

const DEFAULT_FILTERS: Filters = {
  q: '',
  category: 'all',
  provinces: [],
  difficulties: [],
  maxBudget: 4000,
  sort: 'name',
}

export function useDestinationSearch() {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS)

  const results = useMemo(() => {
    let list: DestinationSummary[] = destinations

    if (filters.q.trim()) {
      const q = filters.q.toLowerCase()
      list = list.filter(
        (d) => d.name.toLowerCase().includes(q) || d.tags.some((t) => t.toLowerCase().includes(q)),
      )
    }
    if (filters.category !== 'all') {
      list = list.filter((d) => d.category === filters.category)
    }
    if (filters.provinces.length) {
      list = list.filter((d) => filters.provinces.includes(d.province))
    }
    if (filters.difficulties.length) {
      list = list.filter((d) => filters.difficulties.includes(d.difficulty))
    }
    list = list.filter((d) => d.budgetMin <= filters.maxBudget)

    const sorted = [...list]
    switch (filters.sort) {
      case 'budget-low':
        sorted.sort((a, b) => a.budgetMin - b.budgetMin)
        break
      case 'budget-high':
        sorted.sort((a, b) => b.budgetMax - a.budgetMax)
        break
      case 'elevation':
        sorted.sort((a, b) => b.elevationMeters - a.elevationMeters)
        break
      default:
        sorted.sort((a, b) => a.name.localeCompare(b.name))
    }
    return sorted
  }, [filters])

  function toggleProvince(p: string) {
    setFilters((f) => ({
      ...f,
      provinces: f.provinces.includes(p) ? f.provinces.filter((x) => x !== p) : [...f.provinces, p],
    }))
  }

  function toggleDifficulty(d: string) {
    setFilters((f) => ({
      ...f,
      difficulties: f.difficulties.includes(d) ? f.difficulties.filter((x) => x !== d) : [...f.difficulties, d],
    }))
  }

  function reset() {
    setFilters(DEFAULT_FILTERS)
  }

  return { filters, setFilters, toggleProvince, toggleDifficulty, reset, results }
}
