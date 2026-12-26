export type Language = 'en' | 'fr' | 'ar' | 'de' | 'it'

export type AttractionCategory =
  | 'archaeological'
  | 'museum'
  | 'religious'
  | 'medina'
  | 'fortress'
  | 'natural'
  | 'desert'
  | 'cultural'

export type TunisiaRegion =
  | 'north'
  | 'northeast'
  | 'northwest'
  | 'central'
  | 'central-east'
  | 'central-west'
  | 'southeast'
  | 'southwest'

export type CivilizationId =
  | 'berber-numidian'
  | 'phoenician'
  | 'carthaginian'
  | 'roman'
  | 'vandal'
  | 'byzantine'
  | 'arab-islamic'
  | 'aghlabid'
  | 'fatimid'
  | 'hafsid'
  | 'ottoman'
  | 'french-protectorate'
  | 'modern'

export type EducationalSceneType =
  | 'amphitheatre'
  | 'capitol-temple'
  | 'ribat-fortress'
  | 'great-mosque'
  | 'ksar-granary'
  | 'troglodyte'
  | 'desert-oasis'
  | 'medina-courtyard'
  | 'aqueduct-nymphaeum'
  | 'punic-harbor'
  | 'baths-complex'
  | 'canyon-saltflat'

export interface ThreeDAsset {
  /** Whether this is a verified real Sketchfab 3D model or a clearly labeled educational architectural study */
  sourceType: 'sketchfab-site' | 'sketchfab-artifact' | 'educational-study'
  /** Sketchfab model UID (verified via Sketchfab API v3) */
  sketchfabUid?: string
  /** Exact title of the Sketchfab model */
  modelTitle?: string
  /** Author/institution name for attribution */
  author?: string
  /** License label (e.g., CC Attribution, Standard Sketchfab) */
  license?: string
  /** Link to Sketchfab viewer page for full attribution */
  viewerUrl?: string
  /** If an educational 3D architectural study is also available in Three.js */
  educationalScene?: EducationalSceneType
  /** Honest note explaining what the 3D view depicts */
  note: string
}

export interface VisitorInfo {
  openingHours?: string
  estimatedDuration?: string
  bestSeason?: string
  accessibilityNote?: string
  ticketInfo?: string
  isEstimated?: boolean
}

export interface Attraction {
  id: string
  name: string
  nameAr: string
  nameFr?: string
  governorate: string
  governorateIso: string
  region: TunisiaRegion
  coordinates: [number, number] // [lat, lng]
  category: AttractionCategory
  civilizations: CivilizationId[]
  period: string
  isUnesco?: boolean
  unescoYear?: number
  unescoTitle?: string
  featured?: boolean
  shortIntro: string
  historicalBackground: string
  culturalSignificance: string
  architecturalHighlights: string[]
  interestingFacts: string[]
  image: string
  gallery: string[]
  wikiUrl?: string
  threeD?: ThreeDAsset
  visitorInfo?: VisitorInfo
  sources: string[]
}

export interface CivilizationInfo {
  id: CivilizationId
  name: string
  nameAr: string
  span: string
  spanAr?: string
  sortYear: number
  summary: string
  summaryAr?: string
  signatureContribution: string
  signatureContributionAr?: string
  color: string
  keySiteIds: string[]
}

export interface RegionInfo {
  id: TunisiaRegion
  name: string
  nameAr: string
  tagline: string
  taglineAr?: string
  description: string
  descriptionAr?: string
  governorates: string[]
  governoratesAr?: string[]
  center: [number, number]
  zoom: number
  color: string
  accentImageSlug: string
}
