import React, { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Award, Box, RotateCcw, Search, X } from 'lucide-react'
import { ATTRACTIONS, getLocalizedAttraction } from '../data/attractions'
import { GOV_AR } from '../data/attractionsTunisianAr'
import { ALL_CATEGORIES, CATEGORY_META } from '../data/categoryMeta'
import { BLENDER_MODELS } from '../data/blenderModels'
import { REGIONS } from '../data/regions'
import type { AttractionCategory, TunisiaRegion } from '../types/heritage'
import { useLanguage } from '../i18n/LanguageContext'
import { AttractionCard } from '../components/heritage/AttractionCard'
import { CategoryIcon } from '../components/ui/CategoryIcon'
import { cn } from '../lib/utils'

type SortMode = 'featured' | 'name' | 'region' | 'unesco'

export const SitesPage: React.FC = () => {
  const { t, language } = useLanguage()
  const [searchParams] = useSearchParams()
  const init3D = searchParams.get('filter') === '3d'

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<AttractionCategory | 'all'>('all')
  const [region, setRegion] = useState<TunisiaRegion | 'all'>('all')
  const [only3D, setOnly3D] = useState(init3D)
  const [onlyUnesco, setOnlyUnesco] = useState(false)
  const [sortBy, setSortBy] = useState<SortMode>('featured')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = ATTRACTIONS.filter((s) => {
      if (category !== 'all' && s.category !== category) return false
      if (region !== 'all' && s.region !== region) return false
      if (only3D && !s.threeD && !BLENDER_MODELS[s.id]) return false
      if (onlyUnesco && !s.isUnesco) return false
      if (q) {
        const loc = getLocalizedAttraction(s, 'ar')
        const hay = [
          s.name,
          s.nameAr,
          s.governorate,
          GOV_AR[s.governorate] || '',
          s.period,
          loc.period,
          s.shortIntro,
          loc.shortIntro,
        ]
          .join(' ')
          .toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })

    return [...list].sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      if (sortBy === 'region') return b.coordinates[0] - a.coordinates[0]
      if (sortBy === 'unesco') return Number(Boolean(b.isUnesco)) - Number(Boolean(a.isUnesco))
      // featured
      const score = (x: typeof a) => (x.featured ? 4 : 0) + (x.isUnesco ? 2 : 0) + (x.threeD ? 1 : 0)
      return score(b) - score(a)
    })
  }, [query, category, region, only3D, onlyUnesco, sortBy])

  const reset = () => {
    setQuery('')
    setCategory('all')
    setRegion('all')
    setOnly3D(false)
    setOnlyUnesco(false)
  }

  return (
    <div className="pt-24 pb-20 min-h-screen bg-ivory-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.12em] text-terracotta">
            {t.sites.eyebrow}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-navy-900 mt-2">
            {t.sites.title}
          </h1>
          <p className="text-navy-700/85 mt-3 leading-relaxed">{t.sites.desc}</p>
        </div>

        {/* Filter Bar */}
        <div className="rounded-2xl bg-white border border-navy-900/10 p-4 shadow-card mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-navy-600/70 absolute start-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.explore.searchPlaceholder}
                className="w-full ps-10 pe-8 py-2.5 rounded-xl bg-ivory-100 border border-navy-900/10 text-sm focus:outline-none focus:ring-2 focus:ring-med/35"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute end-3 top-1/2 -translate-y-1/2 text-navy-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <select
              value={region}
              onChange={(e) => setRegion(e.target.value as TunisiaRegion | 'all')}
              className="px-3.5 py-2.5 rounded-xl bg-ivory-100 border border-navy-900/10 text-xs font-semibold text-navy-800"
            >
              <option value="all">{t.explore.allRegions}</option>
              {REGIONS.map((r) => (
                <option key={r.id} value={r.id}>
                  {language === 'ar' ? r.nameAr : t.regions[r.id]}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMode)}
              aria-label={t.sites.sortBy}
              className="px-3.5 py-2.5 rounded-xl bg-ivory-100 border border-navy-900/10 text-xs font-semibold text-navy-800"
            >
              <option value="featured">{t.sites.sortFeatured}</option>
              <option value="name">{t.sites.sortName}</option>
              <option value="region">{t.sites.sortRegion}</option>
              <option value="unesco">{t.sites.sortUnesco}</option>
            </select>

            <button
              type="button"
              onClick={() => setOnly3D((v) => !v)}
              className={cn(
                'inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors',
                only3D ? 'bg-med text-white border-med' : 'bg-ivory-100 text-navy-800 border-navy-900/10'
              )}
            >
              <Box className="w-3.5 h-3.5" />
              {t.explore.only3D}
            </button>

            <button
              type="button"
              onClick={() => setOnlyUnesco((v) => !v)}
              className={cn(
                'inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors',
                onlyUnesco ? 'bg-sand text-navy-950 border-sand' : 'bg-ivory-100 text-navy-800 border-navy-900/10'
              )}
            >
              <Award className="w-3.5 h-3.5" />
              {language === 'ar' ? 'يونسكو' : 'UNESCO'}
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => setCategory('all')}
                className={cn(
                  'px-3 py-1 rounded-full text-xs font-semibold border transition-colors',
                  category === 'all' ? 'bg-navy-900 text-ivory-50 border-navy-900' : 'bg-ivory-50 text-navy-700 border-navy-900/12'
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
                    'inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border transition-colors',
                    category === cat ? 'text-white border-transparent' : 'bg-ivory-50 text-navy-700 border-navy-900/12'
                  )}
                  style={category === cat ? { backgroundColor: CATEGORY_META[cat].color } : undefined}
                >
                  <CategoryIcon category={cat} className="w-3 h-3" />
                  {t.categories[cat]}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 text-xs text-navy-600">
              <span className="font-semibold">
                {t.explore.resultsCount.replace('{count}', String(filtered.length))}
              </span>
              {(query || category !== 'all' || region !== 'all' || only3D || onlyUnesco) && (
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-1 text-terracotta font-semibold hover:underline"
                >
                  <RotateCcw className="w-3 h-3" />
                  {t.explore.resetFilters}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="py-20 text-center space-y-3">
            <p className="text-navy-700">{t.explore.noResults}</p>
            <button
              type="button"
              onClick={reset}
              className="px-5 py-2.5 rounded-full bg-navy-900 text-ivory-50 text-sm font-semibold"
            >
              {t.explore.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((site) => (
              <AttractionCard key={site.id} attraction={site} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
