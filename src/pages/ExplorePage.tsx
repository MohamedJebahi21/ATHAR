import React, { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  Box,
  ChevronRight,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { ATTRACTIONS, getGovernorateLabel, getLocalizedAttraction } from '../data/attractions'
import { GOV_AR } from '../data/attractionsTunisianAr'
import { ALL_CATEGORIES, CATEGORY_META } from '../data/categoryMeta'
import { BLENDER_MODELS } from '../data/blenderModels'
import { REGIONS } from '../data/regions'
import type { Attraction, AttractionCategory, TunisiaRegion } from '../types/heritage'
import { useLanguage } from '../i18n/LanguageContext'
import { TunisiaMap } from '../components/map/TunisiaMap'
import { CategoryIcon } from '../components/ui/CategoryIcon'
import { HeritageViewer } from '../components/viewer/HeritageViewer'
import { cn, formatCoords } from '../lib/utils'

const TunisiaReliefMap3D = React.lazy(() =>
  import('../components/map/TunisiaReliefMap3D').then((m) => ({ default: m.TunisiaReliefMap3D }))
)

export const ExplorePage: React.FC = () => {
  const { t, language } = useLanguage()
  const isAr = language === 'ar'
  const [searchParams, setSearchParams] = useSearchParams()

  const initialRegion = (searchParams.get('region') as TunisiaRegion | null) || 'all'
  const initialCat = (searchParams.get('category') as AttractionCategory | null) || 'all'
  const initialView = searchParams.get('view') === '3d' ? '3d' : '3d'

  const [query, setQuery] = useState('')
  const [mapMode, setMapMode] = useState<'2d' | '3d'>(searchParams.get('view') === '2d' ? '2d' : initialView)
  const [category, setCategory] = useState<AttractionCategory | 'all'>(initialCat)
  const [region, setRegion] = useState<TunisiaRegion | 'all'>(initialRegion)
  const [only3D, setOnly3D] = useState(false)
  const [onlyUnesco, setOnlyUnesco] = useState(false)
  const [selectedSite, setSelectedSite] = useState<Attraction | null>(null)
  const [show3DModal, setShow3DModal] = useState(false)
  const [filtersExpanded, setFiltersExpanded] = useState(true)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ATTRACTIONS.filter((site) => {
      if (category !== 'all' && site.category !== category) return false
      if (region !== 'all' && site.region !== region) return false
      if (only3D && !site.threeD && !BLENDER_MODELS[site.id]) return false
      if (onlyUnesco && !site.isUnesco) return false
      if (q) {
        const loc = getLocalizedAttraction(site, 'ar')
        const hay = [
          site.name,
          site.nameAr,
          site.nameFr || '',
          site.governorate,
          GOV_AR[site.governorate] || '',
          site.period,
          loc.period,
          site.shortIntro,
          loc.shortIntro,
        ]
          .join(' ')
          .toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [query, category, region, only3D, onlyUnesco])

  const activeRegionObj = REGIONS.find((r) => r.id === region)
  const locSelected = selectedSite ? getLocalizedAttraction(selectedSite, language) : null

  const handleRegionChange = (next: TunisiaRegion | 'all') => {
    setRegion(next)
    if (next === 'all') {
      searchParams.delete('region')
    } else {
      searchParams.set('region', next)
    }
    setSearchParams(searchParams, { replace: true })
  }

  const resetFilters = () => {
    setQuery('')
    setCategory('all')
    handleRegionChange('all')
    setOnly3D(false)
    setOnlyUnesco(false)
  }

  const unescoShortLabel = isAr ? 'يونسكو' : 'UNESCO'

  return (
    <div className="pt-16 md:pt-[72px] h-screen flex flex-col bg-ivory-50 overflow-hidden">
      {/* Main Split Workspace */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
        {/* LEFT SIDEBAR: Search, Filters & Site List */}
        <aside className="w-full lg:w-[400px] xl:w-[430px] flex flex-col bg-ivory-50 border-e border-navy-900/12 min-h-0 max-h-[44vh] lg:max-h-none shrink-0 z-10">
          {/* Search + Header */}
          <div className="p-4 border-b border-navy-900/10 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-navy-600/70 absolute start-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.explore.searchPlaceholder}
                  className="w-full ps-9 pe-8 py-2.5 rounded-xl bg-ivory-100 border border-navy-900/12 text-sm text-navy-900 placeholder:text-navy-600/60 focus:outline-none focus:ring-2 focus:ring-med/35"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute end-2.5 top-1/2 -translate-y-1/2 text-navy-600 hover:text-navy-900"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={() => setFiltersExpanded((v) => !v)}
                className={cn(
                  'p-2.5 rounded-xl border transition-colors shrink-0',
                  filtersExpanded
                    ? 'bg-navy-900 text-ivory-50 border-navy-900'
                    : 'bg-ivory-100 text-navy-800 border-navy-900/12 hover:bg-ivory-200'
                )}
                aria-label="Toggle filters"
              >
                <SlidersHorizontal className="w-4 h-4" />
              </button>
            </div>

            {filtersExpanded && (
              <div className="space-y-2.5">
                {/* Region dropdown + quick toggles */}
                <div className="flex items-center gap-2 flex-wrap">
                  <select
                    value={region}
                    onChange={(e) => handleRegionChange(e.target.value as TunisiaRegion | 'all')}
                    className="flex-1 min-w-[140px] px-3 py-1.5 rounded-lg bg-ivory-100 border border-navy-900/12 text-xs font-semibold text-navy-800"
                  >
                    <option value="all">{t.explore.allRegions}</option>
                    {REGIONS.map((r) => (
                      <option key={r.id} value={r.id}>
                        {isAr ? r.nameAr : t.regions[r.id]}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => setOnly3D((v) => !v)}
                    className={cn(
                      'inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors',
                      only3D
                        ? 'bg-med text-white border-med'
                        : 'bg-ivory-100 text-navy-800 border-navy-900/12 hover:bg-ivory-200'
                    )}
                  >
                    <Box className="w-3 h-3" />
                    {t.explore.only3D}
                  </button>

                  <button
                    type="button"
                    onClick={() => setOnlyUnesco((v) => !v)}
                    className={cn(
                      'inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors',
                      onlyUnesco
                        ? 'bg-sand text-navy-950 border-sand'
                        : 'bg-ivory-100 text-navy-800 border-navy-900/12 hover:bg-ivory-200'
                    )}
                  >
                    <Award className="w-3 h-3" />
                    {unescoShortLabel}
                  </button>
                </div>

                {/* Category chips */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  <button
                    type="button"
                    onClick={() => setCategory('all')}
                    className={cn(
                      'px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap border transition-colors',
                      category === 'all'
                        ? 'bg-navy-900 text-ivory-50 border-navy-900'
                        : 'bg-white text-navy-700 border-navy-900/12 hover:bg-ivory-100'
                    )}
                  >
                    {t.explore.allCategories}
                  </button>
                  {ALL_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={cn(
                        'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap border transition-colors',
                        category === cat
                          ? 'text-white border-transparent'
                          : 'bg-white text-navy-700 border-navy-900/12 hover:bg-ivory-100'
                      )}
                      style={category === cat ? { backgroundColor: CATEGORY_META[cat].color } : undefined}
                    >
                      <CategoryIcon category={cat} className="w-3 h-3" />
                      {t.categories[cat]}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between text-xs text-navy-600">
              <span className="font-semibold">
                {t.explore.resultsCount.replace('{count}', String(filtered.length))}
              </span>
              {(query || category !== 'all' || region !== 'all' || only3D || onlyUnesco) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-terracotta font-semibold hover:underline"
                >
                  <RotateCcw className="w-3 h-3" />
                  {t.explore.resetFilters}
                </button>
              )}
            </div>
          </div>

          {/* Scrollable Attractions List */}
          <div className="flex-1 overflow-y-auto divide-y divide-navy-900/8">
            {filtered.length === 0 ? (
              <div className="p-8 text-center space-y-3">
                <p className="text-sm text-navy-700">{t.explore.noResults}</p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2 rounded-full bg-navy-900 text-ivory-50 text-xs font-semibold"
                >
                  {t.explore.resetFilters}
                </button>
              </div>
            ) : (
              filtered.map((site) => {
                const loc = getLocalizedAttraction(site, language)
                const isSelected = selectedSite?.id === site.id
                const meta = CATEGORY_META[site.category]
                const title = isAr ? site.nameAr : site.name
                return (
                  <button
                    key={site.id}
                    type="button"
                    onClick={() => setSelectedSite(site)}
                    className={cn(
                      'w-full p-3.5 text-start flex items-center gap-3 transition-colors',
                      isSelected ? 'bg-med-tint/70 border-s-4 border-med' : 'hover:bg-ivory-100/80'
                    )}
                  >
                    <img
                      src={site.image}
                      alt={title}
                      loading="lazy"
                      className="w-16 h-16 rounded-xl object-cover shrink-0 bg-limestone"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: meta.color }}
                        />
                        <span className="text-[10px] font-bold uppercase tracking-wide text-navy-600 truncate">
                          {getGovernorateLabel(site.governorate, language)}
                        </span>
                        {site.isUnesco && (
                          <span className="px-1.5 py-0.2 rounded bg-sand/30 text-navy-900 text-[9px] font-bold">
                            {unescoShortLabel}
                          </span>
                        )}
                        {(site.threeD || BLENDER_MODELS[site.id]) && (
                          <span className="px-1.5 py-0.2 rounded bg-med/15 text-med-deep text-[9px] font-bold">
                            3D
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-sm font-semibold text-navy-900 truncate">
                        {title}
                      </h3>
                      <p className="text-xs text-navy-600/85 truncate mt-0.5">
                        {loc.period.split('·')[0].trim()}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-navy-400 shrink-0 rtl:rotate-180" />
                  </button>
                )
              })
            )}
          </div>
        </aside>

        {/* RIGHT: FULL INTERACTIVE TUNISIA MAP (2D ATLAS / BLENDER 3D RELIEF) */}
        <div className="flex-1 relative min-h-[50vh]">
          {/* Mode toggle floating center-top */}
          <div className="absolute top-4 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 z-[650] flex items-center bg-ivory-50/95 backdrop-blur-md border border-navy-900/15 rounded-full p-1 shadow-elevated">
            <button
              type="button"
              onClick={() => setMapMode('3d')}
              className={cn(
                'inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold transition-colors',
                mapMode === '3d' ? 'bg-navy-900 text-ivory-50' : 'text-navy-700 hover:bg-ivory-200/70'
              )}
            >
              <Box className="w-3.5 h-3.5 text-sand-light" />
              {t.explore.mode3DRelief}
            </button>
            <button
              type="button"
              onClick={() => setMapMode('2d')}
              className={cn(
                'px-4 py-1.5 rounded-full text-xs font-bold transition-colors',
                mapMode === '2d' ? 'bg-navy-900 text-ivory-50' : 'text-navy-700 hover:bg-ivory-200/70'
              )}
            >
              {t.explore.mode2DSatellite}
            </button>
          </div>

          {mapMode === '3d' ? (
            <React.Suspense
              fallback={
                <div className="w-full h-full flex items-center justify-center bg-[#D6E3EE] text-navy-900 text-sm font-semibold">
                  {t.explore.loadingRelief}
                </div>
              }
            >
              <TunisiaReliefMap3D
                attractions={filtered}
                selectedId={selectedSite?.id}
                onSelect={(site) => setSelectedSite(site)}
              />
            </React.Suspense>
          ) : (
            <TunisiaMap
              attractions={filtered}
              selectedId={selectedSite?.id}
              focusRegion={region}
              focusCenter={activeRegionObj ? activeRegionObj.center : null}
              focusZoom={activeRegionObj ? activeRegionObj.zoom : null}
              onSelect={(site) => setSelectedSite(site)}
            />
          )}

          {/* Floating Selected Attraction Preview Panel */}
          {selectedSite && locSelected ? (
            <div className="absolute bottom-5 end-4 z-[600] w-[calc(100%-2rem)] max-w-[390px] rounded-2xl bg-ivory-50/98 backdrop-blur-md border border-navy-900/12 shadow-elevated overflow-hidden">
              <div className="relative h-40 bg-limestone">
                <img
                  src={selectedSite.image}
                  alt={isAr ? selectedSite.nameAr : selectedSite.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-navy-950/20" />
                <button
                  type="button"
                  onClick={() => setSelectedSite(null)}
                  className="absolute top-3 end-3 w-8 h-8 rounded-full bg-navy-950/70 text-ivory-50 flex items-center justify-center hover:bg-navy-950 transition-colors"
                  aria-label="Close panel"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute top-3 start-3 flex items-center gap-1.5">
                  <span
                    className="px-2.5 py-1 rounded-full text-[10px] font-bold text-white"
                    style={{ backgroundColor: CATEGORY_META[selectedSite.category].color }}
                  >
                    {t.categories[selectedSite.category]}
                  </span>
                  {selectedSite.isUnesco && (
                    <span className="px-2 py-1 rounded-full bg-sand text-navy-950 text-[10px] font-bold">
                      {unescoShortLabel} {selectedSite.unescoYear}
                    </span>
                  )}
                </div>
                <div className="absolute bottom-3 start-3 end-3">
                  <h2 className="font-display text-xl font-semibold text-ivory-50 leading-tight drop-shadow">
                    {isAr ? selectedSite.nameAr : selectedSite.name}
                  </h2>
                  <p className="text-[11px] text-ivory-100/90 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-sand-light" />
                    {locSelected.governorate} · {formatCoords(selectedSite.coordinates)}
                  </p>
                </div>
              </div>

              <div className="p-4 space-y-3">
                <p className="text-xs text-navy-700 leading-relaxed line-clamp-3">
                  {locSelected.shortIntro}
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShow3DModal(true)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-navy-900 text-ivory-50 text-xs font-bold hover:bg-med-deep transition-colors"
                  >
                    <Box className="w-3.5 h-3.5 text-med-bright" />
                    {t.explore.open3D}
                  </button>
                  <Link
                    to={`/sites/${selectedSite.id}`}
                    className="inline-flex items-center justify-center gap-1 px-3.5 py-2.5 rounded-xl bg-ivory-200 text-navy-900 text-xs font-bold hover:bg-sand-light transition-colors"
                  >
                    {t.explore.viewDetails}
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="hidden md:flex absolute bottom-5 end-4 z-[500] max-w-xs items-start gap-3 p-3.5 rounded-2xl bg-ivory-50/92 backdrop-blur-md border border-navy-900/10 shadow-soft pointer-events-none">
              <div className="w-8 h-8 rounded-xl bg-med-tint text-med flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-navy-900">{t.explore.selectPromptTitle}</div>
                <div className="text-[11px] text-navy-600 mt-0.5 leading-snug">
                  {t.explore.selectPromptDesc}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* IMMERSIVE 3D MODAL DRAWER */}
      {show3DModal && selectedSite && locSelected && (
        <div
          className="fixed inset-0 z-[1500] bg-navy-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setShow3DModal(false)}
        >
          <div
            className="w-full max-w-6xl max-h-[92vh] overflow-y-auto rounded-3xl bg-ivory-50 border border-navy-900/15 shadow-elevated"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-30 flex items-center justify-between gap-4 px-5 py-3.5 bg-ivory-50/95 backdrop-blur-md border-b border-navy-900/10">
              <div className="min-w-0">
                <h2 className="font-display text-xl font-semibold text-navy-900 truncate">
                  {isAr ? selectedSite.nameAr : selectedSite.name}
                </h2>
                <p className="text-xs text-navy-600 truncate">
                  {locSelected.governorate} · {locSelected.period}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Link
                  to={`/sites/${selectedSite.id}`}
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-navy-900 text-ivory-50 text-xs font-semibold hover:bg-med-deep"
                >
                  {t.explore.viewDetails}
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </Link>
                <button
                  type="button"
                  onClick={() => setShow3DModal(false)}
                  className="w-9 h-9 rounded-full bg-ivory-200 hover:bg-navy-900 hover:text-ivory-50 flex items-center justify-center transition-colors"
                  aria-label="Close 3D viewer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8">
                <HeritageViewer attraction={selectedSite} />
              </div>
              <div className="lg:col-span-4 space-y-4">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-terracotta mb-1.5">
                    {t.details.overview}
                  </h3>
                  <p className="text-sm text-navy-800 leading-relaxed">{locSelected.shortIntro}</p>
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-med mb-1.5">
                    {t.details.architecture}
                  </h3>
                  <ul className="space-y-1.5 text-xs text-navy-700 leading-relaxed">
                    {locSelected.architecturalHighlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-sand mt-1.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl bg-limestone/60 border border-navy-900/10 p-3.5 text-xs space-y-1.5">
                  <div className="flex justify-between gap-2">
                    <span className="text-navy-600">{t.details.governorate}</span>
                    <span className="font-semibold text-navy-900">{locSelected.governorate}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-navy-600">{t.details.period}</span>
                    <span className="font-semibold text-navy-900 text-end">{locSelected.period}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-navy-600">{t.details.coordinates}</span>
                    <span className="font-mono text-[11px] text-navy-900">
                      {formatCoords(selectedSite.coordinates)}
                    </span>
                  </div>
                </div>
                <Link
                  to={`/sites/${selectedSite.id}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-navy-900 text-ivory-50 text-xs font-bold hover:bg-med-deep transition-colors"
                >
                  {t.explore.viewDetails}
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
