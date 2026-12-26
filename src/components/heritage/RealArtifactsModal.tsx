import React, { Suspense, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Box,
  Camera,
  ExternalLink,
  Landmark,
  Layers,
  Loader2,
  MapPin,
  Ruler,
  Sparkles,
  X,
} from 'lucide-react'
import { REAL_ARTIFACTS, type RealArtifact } from '../../data/realArtifacts'
import { useLanguage } from '../../i18n/LanguageContext'
import { cn } from '../../lib/utils'

const BlenderModelViewer = React.lazy(() =>
  import('../viewer/BlenderModelViewer').then((m) => ({ default: m.BlenderModelViewer }))
)

interface RealArtifactsModalProps {
  open: boolean
  onClose: () => void
  initialArtifactId?: string | null
  filterSiteId?: string | null
}

type InspectTab = 'photo' | 'blender' | 'scan'

export const RealArtifactsModal: React.FC<RealArtifactsModalProps> = ({
  open,
  onClose,
  initialArtifactId,
  filterSiteId,
}) => {
  const { language, t } = useLanguage()
  const isAr = language === 'ar'
  const list = filterSiteId
    ? REAL_ARTIFACTS.filter(
        (a) => a.foundAtId === filterSiteId || a.museumSiteId === filterSiteId
      )
    : REAL_ARTIFACTS

  const displayList = list.length > 0 ? list : REAL_ARTIFACTS
  const [selected, setSelected] = useState<RealArtifact>(
    () => displayList.find((a) => a.id === initialArtifactId) || displayList[0]
  )
  const [tab, setTab] = useState<InspectTab>(() =>
    selected.id === 'kairouan-3d-plan' || selected.id === 'kairouan-golden-vista'
      ? 'photo'
      : selected.blenderGlb
      ? 'blender'
      : selected.sketchfabUid
      ? 'scan'
      : 'photo'
  )
  const [resetSig, setResetSig] = useState(0)

  useEffect(() => {
    if (!open) return
    const match = displayList.find((a) => a.id === initialArtifactId) || displayList[0]
    if (match) {
      setSelected(match)
      setTab(
        match.id === 'kairouan-3d-plan' || match.id === 'kairouan-golden-vista'
          ? 'photo'
          : match.blenderGlb
          ? 'blender'
          : match.sketchfabUid
          ? 'scan'
          : 'photo'
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialArtifactId, filterSiteId])

  if (!open) return null

  const selectItem = (item: RealArtifact) => {
    setSelected(item)
    setTab(
      item.id === 'kairouan-3d-plan' || item.id === 'kairouan-golden-vista'
        ? 'photo'
        : item.blenderGlb
        ? 'blender'
        : item.sketchfabUid
        ? 'scan'
        : 'photo'
    )
  }

  const artName = isAr ? selected.nameAr : selected.name
  const artPeriod = isAr ? selected.periodAr : selected.period
  const artCiv = isAr ? selected.civilizationAr : selected.civilization
  const artMat = isAr ? selected.materialAr : selected.material
  const artDim = isAr ? selected.dimensionsAr : selected.dimensions
  const artFound = isAr ? selected.foundAtAr : selected.foundAt
  const artMuseum = isAr ? selected.museumAr : selected.museum
  const artSummary = isAr ? selected.summaryAr : selected.summary
  const artDetails = isAr ? selected.historicalDetailsAr : selected.historicalDetails
  const artCredit = isAr ? selected.sourceCreditAr : selected.sourceCredit

  return (
    <div
      className="fixed inset-0 z-[1600] bg-navy-950/82 backdrop-blur-md flex items-center justify-center p-2 sm:p-5"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl max-h-[92vh] rounded-3xl bg-ivory-50 border border-navy-900/15 shadow-elevated overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-3.5 bg-navy-900 text-ivory-50 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-sand/20 border border-sand/40 flex items-center justify-center text-sand-light shrink-0">
              <Sparkles className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2 className="font-display text-lg sm:text-xl font-semibold truncate">
                {t.atlas.blenderGalleryTitle}
              </h2>
              <p className="text-[11px] text-ivory-200/80 truncate">
                {t.atlas.blenderGallerySub}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-ivory-50 flex items-center justify-center shrink-0"
            aria-label="Close artifacts gallery"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body split: Artifact selector list + Inspection Stage + Real Provenance */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0 overflow-hidden">
          {/* Left selector */}
          <div className="lg:col-span-3 border-e border-navy-900/10 bg-ivory-100/70 overflow-y-auto max-h-44 lg:max-h-none divide-y divide-navy-900/8">
            {displayList.map((item) => {
              const active = item.id === selected.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectItem(item)}
                  className={cn(
                    'w-full p-3 text-start flex items-center gap-3 transition-colors',
                    active ? 'bg-white border-s-4 border-terracotta' : 'hover:bg-white/60'
                  )}
                >
                  <img
                    src={item.photo}
                    alt={isAr ? item.nameAr : item.name}
                    className="w-12 h-12 rounded-xl object-cover shrink-0 bg-limestone"
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-navy-900 truncate">
                      {isAr ? item.nameAr : item.name}
                    </div>
                    <div className="text-[10px] text-navy-600 truncate mt-0.5">
                      {isAr ? item.periodAr : item.period}
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      {item.blenderGlb && (
                        <span className="px-1.5 py-0.2 rounded bg-terracotta/15 text-terracotta text-[9px] font-bold">
                          {t.atlas.badge3dRelief}
                        </span>
                      )}
                      {item.sketchfabUid && (
                        <span className="px-1.5 py-0.2 rounded bg-emerald-600/15 text-emerald-800 text-[9px] font-bold">
                          {t.atlas.badge3dScan}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Center viewer stage */}
          <div className="lg:col-span-5 bg-navy-950 flex flex-col min-h-[320px] lg:min-h-[480px]">
            <div className="flex items-center justify-between px-3.5 py-2 bg-navy-900 border-b border-white/10">
              <div className="flex items-center gap-1">
                {selected.blenderGlb && (
                  <button
                    type="button"
                    onClick={() => setTab('blender')}
                    className={cn(
                      'inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold',
                      tab === 'blender' ? 'bg-ivory-50 text-navy-900' : 'text-ivory-200 hover:bg-white/10'
                    )}
                  >
                    <Box className="w-3 h-3" />
                    {t.atlas.blenderTab}
                  </button>
                )}
                {selected.sketchfabUid && (
                  <button
                    type="button"
                    onClick={() => setTab('scan')}
                    className={cn(
                      'inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold',
                      tab === 'scan' ? 'bg-ivory-50 text-navy-900' : 'text-ivory-200 hover:bg-white/10'
                    )}
                  >
                    <Layers className="w-3 h-3" />
                    {t.atlas.scanTab}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setTab('photo')}
                  className={cn(
                    'inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold',
                    tab === 'photo' ? 'bg-ivory-50 text-navy-900' : 'text-ivory-200 hover:bg-white/10'
                  )}
                >
                  <Camera className="w-3 h-3" />
                  {t.atlas.photoTab}
                </button>
              </div>
              {tab === 'blender' && (
                <button
                  type="button"
                  onClick={() => setResetSig((s) => s + 1)}
                  className="text-[11px] text-sand-light hover:underline"
                >
                  {t.atlas.resetView}
                </button>
              )}
            </div>

            <div className="relative flex-1 min-h-[300px]">
              {tab === 'photo' && (
                <div className="w-full h-full flex items-center justify-center bg-navy-950 p-3">
                  <img
                    src={selected.photo}
                    alt={artName}
                    className="max-w-full max-h-[420px] object-contain rounded-lg shadow-elevated bg-white/5"
                  />
                </div>
              )}

              {tab === 'blender' && selected.blenderGlb && (
                <Suspense
                  fallback={
                    <div className="w-full h-full flex items-center justify-center text-ivory-100">
                      <Loader2 className="w-6 h-6 animate-spin" />
                    </div>
                  }
                >
                  <BlenderModelViewer
                    model={{
                      url: selected.blenderGlb,
                      label: artName,
                      labelAr: selected.nameAr,
                      description: artSummary,
                      descriptionAr: selected.summaryAr,
                      cameraPos: selected.blenderCameraPos || [0.5, 2.8, 6.2],
                      target: selected.blenderTarget || [0, 2.0, 0],
                    }}
                    resetSignal={resetSig}
                    autoRotate
                  />
                </Suspense>
              )}

              {tab === 'scan' && selected.sketchfabUid && (
                <iframe
                  key={selected.sketchfabUid}
                  title={artName}
                  src={`https://sketchfab.com/models/${selected.sketchfabUid}/embed?autostart=1&ui_theme=dark&ui_hint=0&dnt=1`}
                  allow="autoplay; fullscreen; xr-spatial-tracking"
                  allowFullScreen
                  className="w-full h-full min-h-[340px] border-0"
                />
              )}
            </div>
          </div>

          {/* Right provenance dossier */}
          <div className="lg:col-span-4 p-5 overflow-y-auto space-y-4 bg-white">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-terracotta">
                {artCiv} · {artPeriod}
              </div>
              <h3 className="font-display text-2xl font-semibold text-navy-900 mt-1">
                {artName}
              </h3>
              {!isAr && <p className="text-xs text-navy-500 mt-0.5">{selected.nameAr}</p>}
            </div>

            <p className="text-xs sm:text-sm text-navy-800 leading-relaxed">{artSummary}</p>
            <p className="text-xs text-navy-700 leading-relaxed">{artDetails}</p>

            <div className="rounded-2xl bg-limestone/45 border border-navy-900/10 p-3.5 space-y-2 text-xs">
              <div className="flex items-start gap-2">
                <Landmark className="w-3.5 h-3.5 text-med shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-navy-900">{t.atlas.museumLabel}</span>
                  <span className="text-navy-700">{artMuseum}</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-terracotta shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-navy-900">{t.atlas.foundAtLabel}</span>
                  <span className="text-navy-700">{artFound}</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Ruler className="w-3.5 h-3.5 text-sand-deep shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-navy-900">{t.atlas.materialSizeLabel}</span>
                  <span className="text-navy-700">
                    {artMat} · {artDim}
                  </span>
                </div>
              </div>
            </div>

            <div className="text-[11px] text-navy-500 flex items-center justify-between gap-2 pt-1">
              <span>{artCredit}</span>
              {selected.sketchfabUid && (
                <a
                  href={`https://sketchfab.com/3d-models/${selected.sketchfabUid}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-med font-semibold hover:underline shrink-0"
                >
                  Sketchfab <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>

            <Link
              to={`/sites/${selected.foundAtId}`}
              onClick={onClose}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-navy-900 text-ivory-50 text-xs font-bold hover:bg-[#174A4C] transition-colors"
            >
              {t.atlas.visitDiscoverySite} ({artFound.split('(')[0].split('،')[0].split(',')[0].trim()})
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
