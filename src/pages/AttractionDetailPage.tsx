import React, { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Award,
  BookOpen,
  Calendar,
  Clock,
  ExternalLink,
  Info,
  MapPin,
  Sparkles,
  Ticket,
} from 'lucide-react'
import {
  getAttractionById,
  getLocalizedAttraction,
  getNearbyAttractions,
} from '../data/attractions'
import { CATEGORY_META } from '../data/categoryMeta'
import { CIVILIZATIONS } from '../data/civilizations'
import { REAL_ARTIFACTS } from '../data/realArtifacts'
import { useLanguage } from '../i18n/LanguageContext'
import { HeritageViewer } from '../components/viewer/HeritageViewer'
import { AttractionCard } from '../components/heritage/AttractionCard'
import { RealArtifactsModal } from '../components/heritage/RealArtifactsModal'
import { CategoryIcon } from '../components/ui/CategoryIcon'
import { formatCoords } from '../lib/utils'

export const AttractionDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const { t, language } = useLanguage()
  const isAr = language === 'ar'
  const [artifactModalId, setArtifactModalId] = React.useState<string | null>(null)

  const rawAttraction = id ? getAttractionById(id) : undefined
  const attraction = rawAttraction ? getLocalizedAttraction(rawAttraction, language) : undefined

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [id])

  if (!attraction) {
    return (
      <div className="pt-28 pb-24 max-w-4xl mx-auto px-4 text-center space-y-4">
        <h1 className="font-display text-3xl font-semibold text-navy-900">{t.details.notFoundTitle}</h1>
        <p className="text-navy-600">{t.details.notFoundDesc}</p>
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-navy-900 text-ivory-50 text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          {t.details.backToMap}
        </Link>
      </div>
    )
  }

  const nearby = getNearbyAttractions(attraction, 4)
  const meta = CATEGORY_META[attraction.category]
  const title = isAr ? attraction.nameAr : attraction.name
  const altTitle = isAr ? attraction.name : attraction.nameAr
  const civs = attraction.civilizations
    .map((cid) => CIVILIZATIONS.find((c) => c.id === cid))
    .filter(Boolean)

  return (
    <div className="pt-20 md:pt-24 pb-20 bg-ivory-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-3 text-xs font-semibold">
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 text-navy-700 hover:text-med-deep transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
              {t.details.backToMap}
            </Link>
            <span className="text-navy-300">/</span>
            <Link to="/sites" className="text-navy-600 hover:text-navy-900 transition-colors">
              {t.details.backToSites}
            </Link>
            <span className="text-navy-300">/</span>
            <span className="text-terracotta">{attraction.governorate}</span>
          </div>
          <Link
            to={`/explore?region=${attraction.region}`}
            className="text-xs font-semibold text-med-deep hover:underline"
          >
            {t.regions[attraction.region]} {isAr ? '←' : '→'}
          </Link>
        </div>

        {/* Title Header */}
        <div className="mb-8 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide text-white"
              style={{ backgroundColor: meta.color }}
            >
              <CategoryIcon category={attraction.category} className="w-3.5 h-3.5" />
              {t.categories[attraction.category]}
            </span>
            {attraction.isUnesco && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sand/30 border border-sand text-navy-950 text-[11px] font-bold">
                <Award className="w-3.5 h-3.5 text-sand-deep" />
                {t.details.unescoSite} ({attraction.unescoYear})
              </span>
            )}
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-navy-900 leading-tight">
            {title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-navy-600">
            <span className="font-arabic text-base text-navy-700">{altTitle}</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-4 h-4 text-terracotta" />
              {attraction.governorate}{t.details.tunisiaSuffix}
            </span>
            <span className="font-mono text-xs" dir="ltr">{formatCoords(attraction.coordinates)}</span>
          </div>
        </div>

        {/* PRIMARY SPLIT: IMMERSIVE 3D VIEWER + INFO PANEL */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-8">
            <HeritageViewer attraction={attraction} />

            {/* Narrative Dossier */}
            <div className="rounded-3xl bg-white border border-navy-900/10 p-6 sm:p-8 shadow-card space-y-7">
              <section>
                <h2 className="font-display text-2xl font-semibold text-navy-900 mb-3">
                  {t.details.overview}
                </h2>
                <p className="text-navy-700 leading-relaxed text-[15px]">{attraction.shortIntro}</p>
              </section>

              <section className="pt-6 border-t border-navy-900/8">
                <h2 className="font-display text-2xl font-semibold text-navy-900 mb-3">
                  {t.details.history}
                </h2>
                <p className="text-navy-700 leading-relaxed text-[15px]">
                  {attraction.historicalBackground}
                </p>
              </section>

              <section className="pt-6 border-t border-navy-900/8">
                <h2 className="font-display text-2xl font-semibold text-navy-900 mb-3">
                  {t.details.culturalSignificance}
                </h2>
                <p className="text-navy-700 leading-relaxed text-[15px]">
                  {attraction.culturalSignificance}
                </p>
              </section>

              <section className="pt-6 border-t border-navy-900/8">
                <h2 className="font-display text-2xl font-semibold text-navy-900 mb-4">
                  {t.details.architecture}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {attraction.architecturalHighlights.map((item) => (
                    <div
                      key={item}
                      className="rounded-xl bg-limestone/45 border border-navy-900/8 p-3.5 text-sm text-navy-800 leading-relaxed flex items-start gap-2.5"
                    >
                      <span className="w-2 h-2 rounded-full bg-terracotta mt-2 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="pt-6 border-t border-navy-900/8">
                <h2 className="font-display text-2xl font-semibold text-navy-900 mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-sand-deep" />
                  {t.details.interestingFacts}
                </h2>
                <ul className="space-y-2.5">
                  {attraction.interestingFacts.map((fact) => (
                    <li
                      key={fact}
                      className="text-sm text-navy-800 leading-relaxed ps-4 border-s-2 border-med"
                    >
                      {fact}
                    </li>
                  ))}
                </ul>
              </section>

              {(() => {
                const relatedArtifacts = REAL_ARTIFACTS.filter(
                  (a) => a.foundAtId === attraction.id || a.museumSiteId === attraction.id
                )
                if (relatedArtifacts.length === 0) return null
                return (
                  <section className="pt-6 border-t border-navy-900/8">
                    <h2 className="font-display text-2xl font-semibold text-navy-900 mb-4">
                      {t.details.realArtifactsTitle}
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {relatedArtifacts.map((art) => (
                        <button
                          key={art.id}
                          type="button"
                          onClick={() => setArtifactModalId(art.id)}
                          className="group text-start rounded-2xl overflow-hidden bg-ivory-50 border border-navy-900/10 hover:border-terracotta hover:shadow-soft transition-all flex gap-3 p-3"
                        >
                          <img
                            src={art.photo}
                            alt={isAr ? art.nameAr : art.name}
                            className="w-20 h-20 rounded-xl object-cover shrink-0 bg-limestone"
                            loading="lazy"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-terracotta truncate">
                              {isAr ? art.periodAr : art.period}
                            </div>
                            <div className="font-display text-sm font-semibold text-navy-900 group-hover:text-med-deep truncate mt-0.5">
                              {isAr ? art.nameAr : art.name}
                            </div>
                            <div className="text-[11px] text-navy-600 line-clamp-2 mt-1">
                              {(isAr ? art.materialAr : art.material)} · {(isAr ? art.dimensionsAr : art.dimensions)}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </section>
                )
              })()}
            </div>
          </div>

          {/* RIGHT SIDEBAR METADATA */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            {/* Key Metadata Card */}
            <div className="rounded-2xl bg-white border border-navy-900/10 p-5 shadow-card space-y-4">
              <div className="grid grid-cols-1 gap-3 text-sm">
                <div className="flex justify-between gap-3 pb-2.5 border-b border-navy-900/8">
                  <span className="text-navy-600">{t.details.governorate}</span>
                  <span className="font-semibold text-navy-900">{attraction.governorate}</span>
                </div>
                <div className="flex justify-between gap-3 pb-2.5 border-b border-navy-900/8">
                  <span className="text-navy-600">{t.details.region}</span>
                  <span className="font-semibold text-navy-900 text-end">
                    {t.regions[attraction.region]}
                  </span>
                </div>
                <div className="flex justify-between gap-3 pb-2.5 border-b border-navy-900/8">
                  <span className="text-navy-600">{t.details.period}</span>
                  <span className="font-semibold text-navy-900 text-end">{attraction.period}</span>
                </div>
                <div className="pb-2.5 border-b border-navy-900/8">
                  <span className="text-navy-600 block mb-2">{t.details.civilizations}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {civs.map((c) => (
                      <Link
                        key={c!.id}
                        to={`/about#civ-${c!.id}`}
                        className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-ivory-100 text-navy-800 border border-navy-900/10 hover:bg-med-tint hover:text-med-deep transition-colors"
                      >
                        {isAr ? c!.nameAr : c!.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-navy-600">{t.details.coordinates}</span>
                  <span className="font-mono text-xs text-navy-900" dir="ltr">
                    {formatCoords(attraction.coordinates)}
                  </span>
                </div>
              </div>
            </div>

            {/* Verified Photo Card */}
            <div className="rounded-2xl overflow-hidden bg-white border border-navy-900/10 shadow-card">
              <img
                src={attraction.image}
                alt={title}
                className="w-full h-44 object-cover"
              />
              <div className="p-3.5 text-xs text-navy-600 flex items-center justify-between gap-2">
                <span>{t.viewer.verifiedPhotoCredit}</span>
                {attraction.wikiUrl && (
                  <a
                    href={attraction.wikiUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-med font-semibold hover:underline shrink-0"
                  >
                    {isAr ? 'ويكيبيديا' : 'Wikipedia'} <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>

            {/* Visitor Information */}
            {attraction.visitorInfo && (
              <div className="rounded-2xl bg-limestone/50 border border-navy-900/10 p-5 space-y-3">
                <h3 className="font-display text-lg font-semibold text-navy-900">
                  {t.details.visitorInfo}
                </h3>
                <div className="space-y-2.5 text-xs text-navy-800">
                  {attraction.visitorInfo.openingHours && (
                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-med shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-navy-900">{t.details.openingHours}</div>
                        <div>{attraction.visitorInfo.openingHours}</div>
                      </div>
                    </div>
                  )}
                  {attraction.visitorInfo.estimatedDuration && (
                    <div className="flex items-start gap-2.5">
                      <Info className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-navy-900">{t.details.duration}</div>
                        <div>{attraction.visitorInfo.estimatedDuration}</div>
                      </div>
                    </div>
                  )}
                  {attraction.visitorInfo.bestSeason && (
                    <div className="flex items-start gap-2.5">
                      <Calendar className="w-4 h-4 text-olive shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-navy-900">{t.details.bestSeason}</div>
                        <div>{attraction.visitorInfo.bestSeason}</div>
                      </div>
                    </div>
                  )}
                  {attraction.visitorInfo.ticketInfo && (
                    <div className="flex items-start gap-2.5">
                      <Ticket className="w-4 h-4 text-sand-deep shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-navy-900">{t.details.tickets}</div>
                        <div>{attraction.visitorInfo.ticketInfo}</div>
                      </div>
                    </div>
                  )}
                </div>
                {attraction.visitorInfo.isEstimated && (
                  <p className="text-[11px] text-navy-600/85 pt-2 border-t border-navy-900/10 leading-snug">
                    {t.details.estimatedNote}
                  </p>
                )}
              </div>
            )}

            {/* References */}
            <div className="rounded-2xl bg-white border border-navy-900/10 p-5 space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-navy-700 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                {t.details.sourcesTitle}
              </h3>
              <ul className="space-y-1 text-xs text-navy-600">
                {attraction.sources.map((src) => (
                  <li key={src}>• {src}</li>
                ))}
              </ul>
              {attraction.wikiUrl && (
                <a
                  href={attraction.wikiUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-med hover:underline pt-1"
                >
                  {t.details.readWikipedia} <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </aside>
        </div>

        {/* NEARBY ATTRACTIONS */}
        <section className="mt-16 pt-12 border-t border-navy-900/10">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-navy-900 mb-6">
            {t.details.nearbyTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {nearby.map((n) => (
              <div key={n.id} className="space-y-2">
                <AttractionCard attraction={n} compact />
                <div className="text-xs font-mono text-navy-600 px-1">
                  {t.details.distanceAway.replace('{km}', String(n.distanceKm))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <RealArtifactsModal
        open={Boolean(artifactModalId)}
        onClose={() => setArtifactModalId(null)}
        initialArtifactId={artifactModalId}
      />
    </div>
  )
}
