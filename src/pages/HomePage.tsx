import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Award, Box, Compass, Landmark, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'
import { ATTRACTIONS, getFeaturedAttractions, getUnescoAttractions } from '../data/attractions'
import { CIVILIZATIONS } from '../data/civilizations'
import { REGIONS } from '../data/regions'
import { VERIFIED_MEDIA } from '../data/verifiedMedia'
import { useLanguage } from '../i18n/LanguageContext'
import { TunisiaMap } from '../components/map/TunisiaMap'
import { AttractionCard } from '../components/heritage/AttractionCard'

const TunisiaReliefMap3D = React.lazy(() =>
  import('../components/map/TunisiaReliefMap3D').then((m) => ({ default: m.TunisiaReliefMap3D }))
)

export const HomePage: React.FC = () => {
  const { t, language } = useLanguage()
  const isAr = language === 'ar'
  const navigate = useNavigate()
  const [mapPreviewMode, setMapPreviewMode] = React.useState<'3d' | '2d'>('3d')
  const featured = getFeaturedAttractions().slice(0, 6)
  const unesco = getUnescoAttractions()
  const heroImage =
    VERIFIED_MEDIA['zaghouan-water-temple']?.image || VERIFIED_MEDIA['el-jem-amphitheatre']?.image || ''

  return (
    <div className="bg-ivory-50 text-navy-900">
      {/* HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-navy-950">
        <img
          src={heroImage}
          alt={isAr ? 'حنايا ومعبد المياه بزغوان، تونس' : 'Zaghouan Aqueduct & Heritage, Tunisia'}
          className="absolute inset-0 w-full h-full object-cover object-center scale-105 opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/55 to-navy-950/45" />
        <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-navy-950/85 via-navy-950/35 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ivory-50/12 border border-ivory-50/25 backdrop-blur-md text-sand-light text-xs font-semibold uppercase tracking-[0.1em] mb-6">
              <Compass className="w-3.5 h-3.5" />
              {t.hero.eyebrow}
            </div>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-semibold text-ivory-50 leading-[1.08] tracking-tight">
              {t.hero.title}
              <br />
              <span className="text-sand-light">{t.hero.titleAccent}</span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-ivory-100/88 leading-relaxed max-w-2xl">
              {t.hero.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                to="/atlas"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-ivory-50 text-navy-900 text-sm font-bold shadow-elevated hover:bg-sand-light hover:text-navy-950 transition-all"
              >
                {t.home.launchAtlas}
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
              <Link
                to="/atlas#kairouan"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#174A4C]/90 text-ivory-50 border border-white/25 backdrop-blur-md text-sm font-semibold hover:bg-[#1E6163] transition-all"
              >
                <Box className="w-4 h-4 text-sand-light" />
                {isAr ? 'ادخل لجامع القيروان 3D' : t.home.enterZaghouan}
              </Link>
            </div>
          </motion.div>

          {/* Compact stats bar grounded inside hero bottom */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl"
          >
            {[
              { value: '24', label: t.hero.stats.governorates },
              { value: String(ATTRACTIONS.length), label: t.hero.stats.sites },
              { value: String(unesco.length), label: t.hero.stats.unesco },
              { value: '3,000+', label: t.hero.stats.years },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-2xl bg-navy-950/60 backdrop-blur-md border border-white/12 px-4 py-3.5"
              >
                <div className="font-display text-2xl sm:text-3xl font-semibold text-sand-light">
                  {s.value}
                </div>
                <div className="text-[11px] font-medium text-ivory-200/80 mt-0.5">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* INTERACTIVE MAP PREVIEW SECTION */}
      <section className="py-20 lg:py-24 bg-limestone-texture border-b border-navy-900/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-terracotta">
                {t.home.mapPreviewEyebrow}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy-900 leading-tight">
                {t.home.mapPreviewTitle}
              </h2>
              <p className="text-navy-700/90 leading-relaxed">{t.home.mapPreviewDesc}</p>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl bg-ivory-50 border border-navy-900/10 p-3.5">
                  <MapPin className="w-4 h-4 text-terracotta mb-1.5" />
                  <div className="text-sm font-bold text-navy-900">{t.home.govBadgeTitle}</div>
                  <div className="text-xs text-navy-600">{t.home.govBadgeSub}</div>
                </div>
                <div className="rounded-xl bg-ivory-50 border border-navy-900/10 p-3.5">
                  <Box className="w-4 h-4 text-med mb-1.5" />
                  <div className="text-sm font-bold text-navy-900">{t.home.interactive3DTitle}</div>
                  <div className="text-xs text-navy-600">{t.home.interactive3DSub}</div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-2.5">
                <Link
                  to="/atlas"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-navy-900 text-ivory-50 text-sm font-semibold hover:bg-[#174A4C] transition-colors"
                >
                  <Box className="w-4 h-4 text-sand-light" />
                  {t.home.openFullMap}
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </Link>
                <Link
                  to="/atlas#zaghouan"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-terracotta text-white text-sm font-semibold hover:bg-terracotta-deep transition-colors"
                >
                  {t.home.zaghouanTour}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl overflow-hidden border border-navy-900/12 shadow-elevated h-[460px] md:h-[520px] bg-ivory-50 relative">
                {/* 3D Relief / 2D Atlas switcher */}
                <div className="absolute top-3.5 end-3.5 z-20 flex items-center bg-ivory-50/95 backdrop-blur-md border border-navy-900/12 rounded-xl p-1 shadow-soft">
                  <button
                    type="button"
                    onClick={() => setMapPreviewMode('3d')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      mapPreviewMode === '3d' ? 'bg-navy-900 text-ivory-50' : 'text-navy-700 hover:bg-ivory-200/70'
                    }`}
                  >
                    {t.home.mode3D}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapPreviewMode('2d')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      mapPreviewMode === '2d' ? 'bg-navy-900 text-ivory-50' : 'text-navy-700 hover:bg-ivory-200/70'
                    }`}
                  >
                    {t.home.mode2D}
                  </button>
                </div>

                {mapPreviewMode === '3d' ? (
                  <React.Suspense
                    fallback={
                      <div className="w-full h-full flex items-center justify-center bg-[#D6E3EE] text-navy-800 text-sm font-semibold">
                        {t.home.loadingRelief}
                      </div>
                    }
                  >
                    <TunisiaReliefMap3D
                      attractions={ATTRACTIONS}
                      compact
                      onSelect={(site) => navigate(`/sites/${site.id}`)}
                    />
                  </React.Suspense>
                ) : (
                  <TunisiaMap
                    attractions={ATTRACTIONS}
                    compact
                    showControls={false}
                    onSelect={(site) => navigate(`/sites/${site.id}`)}
                  />
                )}
                <div className="absolute bottom-4 start-4 end-4 flex justify-between items-center pointer-events-none z-20">
                  <span className="px-3 py-1.5 rounded-full bg-navy-950/80 text-ivory-50 text-xs font-medium backdrop-blur-md">
                    {t.home.mapClickHint}
                  </span>
                  <Link
                    to="/explore?view=3d"
                    className="pointer-events-auto px-3.5 py-1.5 rounded-full bg-ivory-50 text-navy-900 text-xs font-bold shadow-soft hover:bg-sand-light transition-colors"
                  >
                    {t.home.openFullMap}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED ATTRACTIONS */}
      <section className="py-20 lg:py-24 bg-ivory-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-med">
                {t.home.featuredEyebrow}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy-900 mt-2">
                {t.home.featuredTitle}
              </h2>
              <p className="text-navy-700/85 mt-3 leading-relaxed">{t.home.featuredDesc}</p>
            </div>
            <Link
              to="/sites"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-med-deep hover:text-terracotta transition-colors shrink-0"
            >
              {t.home.viewAllSites}
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((site) => (
              <AttractionCard key={site.id} attraction={site} />
            ))}
          </div>
        </div>
      </section>

      {/* CIVILIZATIONS HORIZONTAL STRIP */}
      <section className="py-20 lg:py-24 bg-navy-950 text-ivory-50 bg-zellige-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-sand-light">
                {t.home.civsEyebrow}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ivory-50 mt-2">
                {t.home.civsTitle}
              </h2>
              <p className="text-ivory-200/80 mt-3 leading-relaxed">{t.home.civsDesc}</p>
            </div>
            <Link
              to="/about#timeline"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sand-light hover:text-white transition-colors shrink-0"
            >
              {t.home.exploreTimeline}
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CIVILIZATIONS.slice(0, 8).map((civ) => (
              <Link
                key={civ.id}
                to={`/about#civ-${civ.id}`}
                className="group rounded-2xl p-5 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-sand/40 transition-all"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: civ.color }} />
                  <span className="text-[11px] font-mono text-sand-light">
                    {isAr && civ.spanAr ? civ.spanAr : civ.span}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-ivory-50 group-hover:text-sand-light transition-colors">
                  {isAr ? civ.nameAr : civ.name}
                </h3>
                <p className="text-xs text-ivory-200/75 mt-2 line-clamp-3 leading-relaxed">
                  {isAr && civ.signatureContributionAr ? civ.signatureContributionAr : civ.signatureContribution}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* EIGHT REGIONS NORTH -> SOUTH */}
      <section className="py-20 lg:py-24 bg-ivory-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-terracotta">
              {t.home.northToSouthEyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy-900 mt-2">
              {t.home.northToSouthTitle}
            </h2>
            <p className="text-navy-700/85 mt-3 leading-relaxed">{t.home.northToSouthDesc}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {REGIONS.map((region) => {
              const img = VERIFIED_MEDIA[region.accentImageSlug]?.image || ''
              const count = ATTRACTIONS.filter((a) => a.region === region.id).length
              return (
                <Link
                  key={region.id}
                  to={`/explore?region=${region.id}`}
                  className="group relative rounded-2xl overflow-hidden aspect-[4/5] bg-navy-900 shadow-soft"
                >
                  <img
                    src={img}
                    alt={isAr ? region.nameAr : region.name}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-85 group-hover:scale-105 group-hover:opacity-95 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent" />
                  <div className="absolute top-3 end-3 px-2.5 py-1 rounded-full bg-navy-950/75 text-ivory-50 text-[10px] font-bold backdrop-blur-sm">
                    {t.home.sitesCountBadge.replace('{count}', String(count))}
                  </div>
                  <div className="absolute bottom-4 inset-x-4">
                    <h3 className="font-display text-lg font-semibold text-ivory-50 leading-snug">
                      {isAr ? region.nameAr : t.regions[region.id]}
                    </h3>
                    <p className="text-xs text-ivory-200/85 mt-1 line-clamp-2">
                      {isAr && region.taglineAr ? region.taglineAr : region.tagline}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* UNESCO HIGHLIGHT & FINAL CTA */}
      <section className="py-16 lg:py-20 bg-limestone-texture border-t border-navy-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-navy-900 text-ivory-50 p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 overflow-hidden relative shadow-elevated">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sand-light">
                <Award className="w-4 h-4" />
                {t.home.unescoBanner}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">
                {t.home.ctaTitle}
              </h2>
              <p className="text-ivory-200/85 leading-relaxed">{t.home.ctaDesc}</p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-sand-light text-navy-950 text-sm font-bold hover:bg-ivory-50 transition-colors"
              >
                <Landmark className="w-4 h-4" />
                {t.home.ctaButton}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
