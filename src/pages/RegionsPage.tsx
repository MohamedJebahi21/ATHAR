import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import { ATTRACTIONS } from '../data/attractions'
import { REGIONS } from '../data/regions'
import { VERIFIED_MEDIA } from '../data/verifiedMedia'
import { useLanguage } from '../i18n/LanguageContext'
import { AttractionCard } from '../components/heritage/AttractionCard'

export const RegionsPage: React.FC = () => {
  const { t, language } = useLanguage()
  const isAr = language === 'ar'

  return (
    <div className="pt-24 pb-20 min-h-screen bg-ivory-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.12em] text-terracotta">
            {t.regionsPage.eyebrow}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-navy-900 mt-2">
            {t.regionsPage.title}
          </h1>
          <p className="text-navy-700/85 mt-3 leading-relaxed">{t.regionsPage.desc}</p>
        </div>

        <div className="space-y-20">
          {REGIONS.map((region, idx) => {
            const sites = ATTRACTIONS.filter((a) => a.region === region.id)
            const preview = sites.slice(0, 3)
            const heroImg = VERIFIED_MEDIA[region.accentImageSlug]?.image || ''
            const govList = isAr && region.governoratesAr ? region.governoratesAr : region.governorates
            return (
              <section
                key={region.id}
                className="scroll-mt-24 pt-8 border-t border-navy-900/10 first:border-t-0 first:pt-0"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-8">
                  <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="rounded-3xl overflow-hidden aspect-[16/10] bg-limestone shadow-elevated relative">
                      <img
                        src={heroImg}
                        alt={isAr ? region.nameAr : region.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <span
                        className="absolute top-4 start-4 px-3 py-1 rounded-full text-xs font-bold text-white shadow-sm"
                        style={{ backgroundColor: region.color }}
                      >
                        {t.regionsPage.attractionsInRegion.replace('{count}', String(sites.length))}
                      </span>
                    </div>
                  </div>
                  <div className={`lg:col-span-7 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="text-xs font-bold uppercase tracking-[0.1em] text-navy-600">
                      0{idx + 1} · {isAr ? region.name : region.nameAr}
                    </div>
                    <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy-900">
                      {isAr ? region.nameAr : t.regions[region.id]}
                    </h2>
                    <p className="text-base font-medium text-terracotta">
                      {isAr && region.taglineAr ? region.taglineAr : region.tagline}
                    </p>
                    <p className="text-navy-700 leading-relaxed">
                      {isAr && region.descriptionAr ? region.descriptionAr : region.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <span className="text-xs font-bold text-navy-600 flex items-center gap-1 me-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {t.regionsPage.governoratesLabel}:
                      </span>
                      {govList.map((g) => (
                        <span
                          key={g}
                          className="px-2.5 py-1 rounded-full bg-limestone/70 text-navy-900 text-xs font-semibold"
                        >
                          {g}
                        </span>
                      ))}
                    </div>
                    <div className="pt-2">
                      <Link
                        to={`/explore?region=${region.id}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-navy-900 text-ivory-50 text-xs font-bold hover:bg-med-deep transition-colors"
                      >
                        {t.regionsPage.exploreOnMap}
                        <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {preview.map((s) => (
                    <AttractionCard key={s.id} attraction={s} compact />
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      </div>
    </div>
  )
}
