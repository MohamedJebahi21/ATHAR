import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Award, Box, MapPin } from 'lucide-react'
import type { Attraction } from '../../types/heritage'
import { getLocalizedAttraction } from '../../data/attractions'
import { BLENDER_MODELS } from '../../data/blenderModels'
import { CATEGORY_META } from '../../data/categoryMeta'
import { useLanguage } from '../../i18n/LanguageContext'
import { CategoryIcon } from '../ui/CategoryIcon'

interface AttractionCardProps {
  attraction: Attraction
  compact?: boolean
}

export const AttractionCard: React.FC<AttractionCardProps> = ({ attraction, compact = false }) => {
  const { language, t } = useLanguage()
  const loc = getLocalizedAttraction(attraction, language)
  const meta = CATEGORY_META[attraction.category]
  const title = language === 'ar' ? attraction.nameAr : attraction.name
  const subtitle = language === 'ar' ? attraction.name : attraction.nameAr

  return (
    <Link
      to={`/sites/${attraction.id}`}
      className="group flex flex-col rounded-2xl overflow-hidden bg-ivory-50 border border-navy-900/10 shadow-card hover:shadow-elevated hover:-translate-y-0.5 transition-all duration-300"
    >
      <div className={`relative overflow-hidden bg-limestone ${compact ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
        <img
          src={attraction.image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/65 via-transparent to-transparent" />

        {/* Top badges */}
        <div className="absolute top-3 start-3 end-3 flex items-start justify-between gap-2">
          <span
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide text-white shadow-sm"
            style={{ backgroundColor: meta.color }}
          >
            <CategoryIcon category={attraction.category} className="w-3 h-3" />
            {t.categories[attraction.category]}
          </span>
          <div className="flex items-center gap-1.5">
            {(attraction.threeD || BLENDER_MODELS[attraction.id]) && (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-navy-950/85 text-ivory-50 border border-white/20 text-[10px] font-bold backdrop-blur-sm">
                <Box className="w-3 h-3 text-sand-light" />
                {BLENDER_MODELS[attraction.id] ? '3D' : '3D'}
              </span>
            )}
            {attraction.isUnesco && (
              <span
                title={t.details.unescoSite}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-sand text-navy-950 text-[10px] font-bold shadow-sm"
              >
                <Award className="w-3 h-3" />
                {language === 'ar' ? 'يونسكو' : 'UNESCO'}
              </span>
            )}
          </div>
        </div>

        {/* Bottom location */}
        <div className="absolute bottom-3 start-3 end-3 flex items-center justify-between text-ivory-50">
          <span className="inline-flex items-center gap-1 text-xs font-medium drop-shadow">
            <MapPin className="w-3.5 h-3.5 text-sand-light" />
            {loc.governorate}
          </span>
          <span className="text-[11px] font-mono text-ivory-100/85 drop-shadow truncate max-w-[55%]">
            {loc.period.split('·')[0].trim()}
          </span>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-display text-lg font-semibold text-navy-900 leading-snug group-hover:text-med-deep transition-colors truncate">
              {title}
            </h3>
            <p className="text-xs text-navy-600/80 mt-0.5 truncate">{subtitle}</p>
          </div>
          <ArrowUpRight className="w-4 h-4 text-navy-600 shrink-0 mt-1 group-hover:text-terracotta group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all rtl:-scale-x-100" />
        </div>
        {!compact && (
          <p className="text-sm text-navy-700/85 leading-relaxed mt-2.5 line-clamp-2">
            {loc.shortIntro}
          </p>
        )}
      </div>
    </Link>
  )
}
