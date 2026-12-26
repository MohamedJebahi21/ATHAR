import type { Attraction, Language, TunisiaRegion } from '../types/heritage'
import { haversineDistanceKm } from '../lib/utils'
import { VERIFIED_MEDIA } from './verifiedMedia'
import { ATTRACTIONS_NORTH } from './attractionsNorth'
import { ATTRACTIONS_CENTRAL } from './attractionsCentral'
import { ATTRACTIONS_SOUTH } from './attractionsSouth'
import { ATTRACTIONS_AR_OVERRIDES, GOV_AR } from './attractionsTunisianAr'

const EXTRA_GOVERNORATE_SITES: (Omit<Attraction, 'image' | 'gallery' | 'wikiUrl'> & {
  imageOverride: string
  wikiOverride: string
})[] = [
  {
    id: 'ariana-ennahli',
    name: 'Parc Ennahli & Ariana Rose Heritage',
    nameAr: 'منتزه النحلي وتراث أريانة',
    nameFr: 'Parc Ennahli & Patrimoine d’Ariana',
    governorate: 'Ariana',
    governorateIso: 'TN-12',
    region: 'north',
    coordinates: [36.8764, 10.1656],
    category: 'natural',
    civilizations: ['ottoman', 'modern'],
    period: 'Historic hillside reserve & rose gardens',
    shortIntro:
      'Framing Greater Tunis from the wooded heights of Ennahli, Ariana is celebrated across Tunisia as the historic "City of Roses," dotted with Andalusian orchards and hushed hilltop trails.',
    historicalBackground:
      'Set on gently terraced hills north of Tunis, Ariana developed through centuries of Andalusian agricultural tradition and aristocratic summer estates—most famously its rose cultivation, which blossoms each May into Tunisia’s iconic Festival of Roses.',
    culturalSignificance:
      'Preserves one of northern Greater Tunis’s finest urban green sanctuaries, offering scenic panoramas toward Lake Tunis and the Gulf of Carthage.',
    architecturalHighlights: [
      'Traditional whitewashed garden pavilions and historic citrus-and-rose orchards',
      'Forest walking circuits overlooking Greater Tunis and the Mediterranean coastline',
    ],
    interestingFacts: [
      'Ariana’s annual Festival of Roses celebrates centuries of floral distillation and heirloom Damask roses.',
    ],
    visitorInfo: {
      openingHours: 'Daylight hours',
      estimatedDuration: '1.5 – 2 hours',
      bestSeason: 'April to June (rose blooming season)',
      isEstimated: true,
    },
    sources: ['Wikipedia'],
    imageOverride: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/EntreeParkEnnahli.JPG/1280px-EntreeParkEnnahli.JPG',
    wikiOverride: 'https://fr.wikipedia.org/wiki/Parc_Ennahli',
  },
  {
    id: 'tebourba-thuburbo-minus',
    name: 'Tebourba (Ancient Thuburbo Minus)',
    nameAr: 'طبربة (ثوبوربو مينوس)',
    nameFr: 'Tébourba (Thuburbo Minus)',
    governorate: 'Manouba',
    governorateIso: 'TN-14',
    region: 'north',
    coordinates: [36.8294, 9.8411],
    category: 'cultural',
    civilizations: ['berber-numidian', 'roman', 'ottoman', 'modern'],
    period: 'Ancient Roman town · 17th c. Andalusian bridge',
    shortIntro:
      'Resting beside the winding Medjerda River in Manouba, Tebourba unites Roman Thuburbo Minus heritage, olive-press traditions, and the sweeping stone arches of the El Batan heritage dam.',
    historicalBackground:
      'Settled as a Roman veteran colony under Augustus in the fertile Medjerda plain, Tebourba was later enriched by Andalusian craftsmen in the 17th century who built refined irrigation bridges, olive mills, and distinctive chechia-washing basins along the river.',
    culturalSignificance:
      'Reflects centuries of hydraulic craftsmanship linking the Medjerda valley directly to the artisan workshops of the Medina of Tunis.',
    architecturalHighlights: [
      'El Batan & Laaroussia historic river engineering works along the Medjerda',
      'Traditional Andalusian town center framed by expansive olive groves',
    ],
    interestingFacts: [
      'Tebourba historically served as a key finishing site for Tunisia’s famous crimson chechia wool caps.',
    ],
    visitorInfo: {
      openingHours: 'Open historic town & river promenade',
      estimatedDuration: '1 – 1.5 hours',
      bestSeason: 'Spring & Autumn',
      isEstimated: true,
    },
    sources: ['Wikipedia'],
    imageOverride: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Barrage_laaroussia_%2803%29.jpg/1280px-Barrage_laaroussia_%2803%29.jpg',
    wikiOverride: 'https://en.wikipedia.org/wiki/Tebourba',
  },
]

const REGION_FALLBACK_GALLERY: Record<TunisiaRegion, string[]> = {
  north: ['antonine-baths', 'sidi-bou-said', 'medina-of-tunis'],
  northeast: ['kerkouane', 'kelibia-fort', 'zaghouan-water-temple'],
  northwest: ['dougga', 'bulla-regia', 'tabarka'],
  central: ['great-mosque-kairouan', 'kairouan-medina', 'aghlabid-basins'],
  'central-east': ['el-jem-amphitheatre', 'monastir-ribat', 'ribat-of-sousse'],
  'central-west': ['sbeitla', 'haidra', 'maktar'],
  southwest: ['chott-el-jerid', 'chebika-oasis', 'tozeur-medina'],
  southeast: ['ksar-ouled-soltane', 'matmata', 'djerba-island'],
}

const CUSTOM_GALLERY_OVERRIDES: Record<string, string[]> = {
  'great-mosque-kairouan': [
    '/artifacts/kairouan-golden-view.jpg',
    '/artifacts/kairouan-3d-plan.png',
    '/artifacts/kairouan-mihrab.jpg',
    '/artifacts/kairouan-sundial.jpg',
    '/artifacts/kairouan-luster-tiles.jpg',
  ],
  carthage: [
    '/artifacts/tophet-tanit-bardo.jpg',
    '/artifacts/lady-of-carthage.jpg',
    '/artifacts/punic-terracotta-protome.jpg',
  ],
  'bardo-museum': [
    '/artifacts/virgil-mosaic.jpg',
    '/artifacts/ksour-essef-cuirass.jpg',
    '/artifacts/baal-hammon-thinissut.jpg',
    '/artifacts/tanit-lion-goddess.jpg',
    '/artifacts/mahdia-agon-eros.jpg',
  ],
  'kairouan-medina': [
    '/artifacts/blue-quran-kairouan.jpg',
    '/artifacts/kairouan-luster-tiles.jpg',
    '/artifacts/kairouan-3d-plan.png',
  ],
}

function hydrateGallery(id: string, region: TunisiaRegion, primary: string): string[] {
  const urls: string[] = []
  const extrasOverride = CUSTOM_GALLERY_OVERRIDES[id] || []
  for (const u of extrasOverride) {
    if (u && !urls.includes(u)) urls.push(u)
  }
  if (primary && !urls.includes(primary)) urls.push(primary)
  if (urls.length === 0) {
    const extras = REGION_FALLBACK_GALLERY[region] || []
    for (const ex of extras) {
      if (ex === id) continue
      const img = VERIFIED_MEDIA[ex]?.image
      if (img && !urls.includes(img) && urls.length < 4) {
        urls.push(img)
      }
    }
  }
  return urls
}

const rawAll = [...ATTRACTIONS_NORTH, ...ATTRACTIONS_CENTRAL, ...ATTRACTIONS_SOUTH]

export const ATTRACTIONS: Attraction[] = [
  ...rawAll.map((item) => {
    const media = VERIFIED_MEDIA[item.id]
    const primaryOverride =
      item.id === 'great-mosque-kairouan' ? '/artifacts/kairouan-golden-view.jpg' : undefined
    const image = primaryOverride || media?.image || VERIFIED_MEDIA['dougga']?.image || ''
    return {
      ...item,
      image,
      gallery: hydrateGallery(item.id, item.region, media?.image || image),
      wikiUrl: media?.wikiUrl,
    }
  }),
  ...EXTRA_GOVERNORATE_SITES.map(({ imageOverride, wikiOverride, ...item }) => ({
    ...item,
    image: imageOverride,
    gallery: [imageOverride],
    wikiUrl: wikiOverride,
  })),
]

export const ATTRACTION_BY_ID: Record<string, Attraction> = Object.fromEntries(
  ATTRACTIONS.map((a) => [a.id, a])
)

export function getGovernorateLabel(gov: string, language: Language): string {
  if (language === 'ar') return GOV_AR[gov] || gov
  return gov
}

export function getLocalizedAttraction(site: Attraction, language: Language): Attraction {
  if (language !== 'ar') return site
  const ov = ATTRACTIONS_AR_OVERRIDES[site.id]
  if (!ov) {
    return {
      ...site,
      governorate: GOV_AR[site.governorate] || site.governorate,
    }
  }
  return {
    ...site,
    governorate: GOV_AR[site.governorate] || site.governorate,
    period: ov.periodAr,
    shortIntro: ov.shortIntroAr,
    historicalBackground: ov.historicalBackgroundAr,
    culturalSignificance: ov.culturalSignificanceAr,
    architecturalHighlights: ov.architecturalHighlightsAr,
    interestingFacts: ov.interestingFactsAr,
    visitorInfo: site.visitorInfo
      ? {
          ...site.visitorInfo,
          ...ov.visitorInfoAr,
        }
      : undefined,
    threeD: site.threeD
      ? {
          ...site.threeD,
          note: ov.threeDNoteAr || site.threeD.note,
        }
      : undefined,
  }
}

export function getAttractionById(id: string): Attraction | undefined {
  return ATTRACTION_BY_ID[id]
}

export function getFeaturedAttractions(): Attraction[] {
  return ATTRACTIONS.filter((a) => a.featured)
}

export function getUnescoAttractions(): Attraction[] {
  const coreIds = [
    'carthage',
    'medina-of-tunis',
    'el-jem-amphitheatre',
    'ichkeul-national-park',
    'kerkouane',
    'sousse-medina',
    'kairouan-medina',
    'dougga',
    'djerba-island',
    'sidi-bou-said',
  ]
  return coreIds.map((id) => ATTRACTION_BY_ID[id]).filter(Boolean)
}

export function getNearbyAttractions(site: Attraction, limit = 4): (Attraction & { distanceKm: number })[] {
  return ATTRACTIONS.filter((other) => other.id !== site.id)
    .map((other) => ({
      ...other,
      distanceKm: Math.round(haversineDistanceKm(site.coordinates, other.coordinates)),
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, limit)
}

export function getUniqueGovernorates(): string[] {
  return Array.from(new Set(ATTRACTIONS.map((a) => a.governorate))).sort()
}
