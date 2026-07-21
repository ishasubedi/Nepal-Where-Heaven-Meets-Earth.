export const dolpo = {
  name: 'Upper Dolpo',
  slug: 'upper-dolpo',
  category: 'hidden' as const,
  tags: ['trekking', 'monastery', 'high-altitude desert', 'restricted area'],

  province: 'Karnali Province',
  district: 'Dolpa',
  municipality: 'Shey Phoksundo Rural Municipality',
  elevationMeters: 3700,
  coordinates: { lat: 29.1667, lng: 82.9167 },

  heroImage: '/assets/destinations/dolpo-hero.jpg',
  gallery: [
    '/assets/destinations/dolpo-1.jpg',
    '/assets/destinations/dolpo-2.jpg',
    '/assets/destinations/dolpo-3.jpg',
    '/assets/destinations/dolpo-4.jpg',
  ],
  droneVideoUrl: '/assets/destinations/dolpo-drone.mp4',

  description:
    "Nepal's largest and most remote district, a Tibetan-influenced trans-Himalayan desert sealed behind the Dhaulagiri and Kanjiroba ranges. Upper Dolpo stayed a restricted area until 1989, so its Bon and Buddhist traditions carry almost no outside influence.",
  history:
    'Settled along ancient salt-trade routes between Tibet and lowland Nepal, Dolpo appears in Peter Matthiessen\'s "The Snow Leopard" and Eric Valli\'s "Himalaya" — two works that first drew outside attention here.',
  culture:
    "Dolpo-pa villages practice both Bon (Tibet's pre-Buddhist religion) and Nyingma Buddhism, often at the same monastery. Yak caravans still cross 5,000m passes each autumn to trade salt for grain, a route unchanged for centuries.",
  myths:
    'Locals hold Shey Gompa\'s Crystal Mountain sacred — said to hold a self-arisen Buddha image inside its rock, and to grant a full life\'s worth of merit to anyone who circles it.',

  bestSeason: ['Late May – October'],
  weather: { climate: 'High-altitude desert, low rainfall (rain-shadow of the Himalaya)', avgTempC: { summer: '10 to 20', winter: '-15 to 5' } },
  difficulty: 'extreme' as const,
  estimatedBudgetUsd: { min: 2200, max: 3800 },
  suggestedDurationDays: 18,
  transportation: 'Fly Kathmandu → Nepalgunj → Juphal, then trek in. A special restricted-area permit and licensed guide are mandatory.',

  thingsToDo: [
    'Circle Shey Gompa and the Crystal Mountain',
    'Cross Kang La and Numa La passes (above 5,000m)',
    'Visit Phoksundo Lake, Nepal\'s deepest',
    'Watch the autumn salt-trade caravan if timing allows',
    'Photograph Bon monasteries at Saldang and Namdo',
  ],
  travelTips: [
    'Acclimatize for at least 2 extra days before crossing the high passes',
    'Restricted-area permit must be arranged through a registered agency',
    'Carry cash — there are no ATMs beyond Juphal',
  ],
  packingList: ['4-season sleeping bag', 'Down jacket', 'Water purification', 'Satellite communicator', 'High-altitude sunscreen'],
  photographySpots: ['Phoksundo Lake at sunrise', 'Shey Gompa against the Crystal Mountain', 'Saldang village rooftops'],

  emergencyContacts: [
    { label: 'Dolpa District Police', phone: '+977-87-460-XXX' },
    { label: 'Nepalgunj Medical College (nearest major hospital)', phone: '+977-81-521-XXX' },
  ],
  localLanguage: 'Dolpo-pa (Tibetan dialect), Nepali understood by guides',
  localCuisine: ['Tsampa (roasted barley flour)', 'Butter tea', 'Yak meat dishes', 'Thukpa'],
  souvenirs: ['Hand-woven Tibetan carpets', 'Yak wool garments', 'Singing bowls from Saldang'],

  nearby: [
    { name: 'Phoksundo Lake', distanceKm: 20 },
    { name: 'Shey Gompa', distanceKm: 45 },
    { name: 'Saldang village', distanceKm: 60 },
  ],

  itinerary: [
    { day: 1, title: 'Kathmandu → Nepalgunj → Juphal, trek to Dunai' },
    { day: 3, title: 'Dunai → Phoksundo Lake' },
    { day: 6, title: 'Phoksundo Lake → Shey Gompa via Kang La (5,360m)' },
    { day: 10, title: 'Shey Gompa → Saldang' },
    { day: 14, title: 'Saldang → Numa La (5,190m) → Ringmo' },
    { day: 18, title: 'Juphal → Nepalgunj → Kathmandu' },
  ],

  stay: {
    homestays: [{ name: 'Ringmo Village Homestay', pricePerNightUsd: 15 }],
    campingZones: ['Phoksundo Lake shore', 'Shey Gompa meadow', 'Saldang riverside'],
    note: 'No hotels beyond Dunai — trips run on teahouses, homestays, and camping.',
  },

  averageRating: 4.8,
  reviewCount: 62,
  reviews: [
    { author: 'Marek S.', rating: 5, text: 'Eighteen days and I saw four other trekking groups total. This is what remote actually means.' },
    { author: 'Aiko T.', rating: 5, text: 'The Bon monasteries alone were worth the altitude sickness.' },
  ],

  faqs: [
    { q: 'Do I need a special permit?', a: 'Yes — a restricted-area permit (about USD 500 for 10 days) arranged through a licensed Nepali trekking agency, plus a licensed guide.' },
    { q: 'Is this trek suitable for a first Himalayan trek?', a: 'No. Two passes above 5,000m and full logistical self-sufficiency make this an experienced trekker\'s route.' },
  ],
}

export type DestinationDetail = typeof dolpo
