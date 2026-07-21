export type DestinationSummary = {
  name: string
  slug: string
  category: 'famous' | 'hidden'
  province: string
  difficulty: 'easy' | 'moderate' | 'challenging' | 'extreme'
  bestSeason: string[]
  budgetMin: number
  budgetMax: number
  elevationMeters: number
  tags: string[]
  heroImage: string
}

export const destinations: DestinationSummary[] = [
  { name: 'Everest Base Camp', slug: 'everest-base-camp', category: 'famous', province: 'Province 1', difficulty: 'challenging', bestSeason: ['Mar–May', 'Sep–Nov'], budgetMin: 1200, budgetMax: 2200, elevationMeters: 5364, tags: ['trekking', 'mountain'], heroImage: '/assets/destinations/ebc.jpg' },
  { name: 'Annapurna Circuit', slug: 'annapurna-circuit', category: 'famous', province: 'Gandaki', difficulty: 'moderate', bestSeason: ['Mar–May', 'Oct–Nov'], budgetMin: 900, budgetMax: 1600, elevationMeters: 5416, tags: ['trekking', 'mountain'], heroImage: '/assets/destinations/annapurna.jpg' },
  { name: 'Pokhara', slug: 'pokhara', category: 'famous', province: 'Gandaki', difficulty: 'easy', bestSeason: ['Oct–Mar'], budgetMin: 200, budgetMax: 800, elevationMeters: 822, tags: ['lake', 'city', 'paragliding'], heroImage: '/assets/destinations/pokhara.jpg' },
  { name: 'Lumbini', slug: 'lumbini', category: 'famous', province: 'Lumbini', difficulty: 'easy', bestSeason: ['Oct–Mar'], budgetMin: 150, budgetMax: 500, elevationMeters: 150, tags: ['heritage', 'religious'], heroImage: '/assets/destinations/lumbini.jpg' },
  { name: 'Chitwan National Park', slug: 'chitwan', category: 'famous', province: 'Bagmati', difficulty: 'easy', bestSeason: ['Oct–Mar'], budgetMin: 250, budgetMax: 700, elevationMeters: 415, tags: ['wildlife', 'safari'], heroImage: '/assets/destinations/chitwan.jpg' },
  { name: 'Upper Dolpo', slug: 'upper-dolpo', category: 'hidden', province: 'Karnali', difficulty: 'extreme', bestSeason: ['May–Oct'], budgetMin: 2200, budgetMax: 3800, elevationMeters: 3700, tags: ['trekking', 'monastery', 'restricted area'], heroImage: '/assets/destinations/dolpo.jpg' },
  { name: 'Tsum Valley', slug: 'tsum-valley', category: 'hidden', province: 'Gandaki', difficulty: 'challenging', bestSeason: ['Mar–May', 'Sep–Nov'], budgetMin: 1100, budgetMax: 1900, elevationMeters: 3700, tags: ['trekking', 'monastery', 'restricted area'], heroImage: '/assets/destinations/tsum.jpg' },
  { name: 'Rara Lake', slug: 'rara-lake', category: 'hidden', province: 'Karnali', difficulty: 'moderate', bestSeason: ['Apr–Jun', 'Sep–Nov'], budgetMin: 800, budgetMax: 1500, elevationMeters: 2990, tags: ['lake', 'national park'], heroImage: '/assets/destinations/rara.jpg' },
  { name: 'Ghalegaun', slug: 'ghalegaun', category: 'hidden', province: 'Gandaki', difficulty: 'easy', bestSeason: ['Oct–Apr'], budgetMin: 150, budgetMax: 400, elevationMeters: 2100, tags: ['village', 'homestay', 'culture'], heroImage: '/assets/destinations/ghalegaun.jpg' },
  { name: 'Khaptad National Park', slug: 'khaptad', category: 'hidden', province: 'Sudurpashchim', difficulty: 'moderate', bestSeason: ['Mar–Jun', 'Sep–Nov'], budgetMin: 400, budgetMax: 900, elevationMeters: 3300, tags: ['national park', 'wildlife', 'religious'], heroImage: '/assets/destinations/khaptad.jpg' },
  { name: 'Ilam Tea Gardens', slug: 'ilam', category: 'hidden', province: 'Province 1', difficulty: 'easy', bestSeason: ['Sep–Apr'], budgetMin: 150, budgetMax: 450, elevationMeters: 1200, tags: ['tea garden', 'village'], heroImage: '/assets/destinations/ilam.jpg' },
  { name: 'Panch Pokhari', slug: 'panch-pokhari', category: 'hidden', province: 'Bagmati', difficulty: 'challenging', bestSeason: ['Apr–Jun', 'Sep–Nov'], budgetMin: 500, budgetMax: 1000, elevationMeters: 4100, tags: ['lake', 'trekking', 'religious'], heroImage: '/assets/destinations/panchpokhari.jpg' },
]

export const PROVINCES = ['Province 1', 'Bagmati', 'Gandaki', 'Lumbini', 'Karnali', 'Sudurpashchim', 'Madhesh']
export const DIFFICULTIES = ['easy', 'moderate', 'challenging', 'extreme'] as const
