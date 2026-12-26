import React, { Component, Suspense, useEffect, useRef, useState } from 'react'
import {
  Box,
  ChevronLeft,
  ChevronRight,
  Compass,
  ExternalLink,
  Image as ImageIcon,
  Info,
  Loader2,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react'
import type { Attraction } from '../../types/heritage'
import { getLocalizedAttraction } from '../../data/attractions'
import { BLENDER_MODELS } from '../../data/blenderModels'
import { useLanguage } from '../../i18n/LanguageContext'
import { cn } from '../../lib/utils'
import { PanoramaViewer } from './PanoramaViewer'

const EducationalScene3D = React.lazy(() =>
  import('./EducationalScene3D').then((mod) => ({ default: mod.EducationalScene3D }))
)

const BlenderModelViewer = React.lazy(() =>
  import('./BlenderModelViewer').then((mod) => ({ default: mod.BlenderModelViewer }))
)

type ViewerMode = 'blender' | 'sketchfab' | 'study' | 'gallery' | 'panorama'

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

class ViewerErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}

interface HeritageViewerProps {
  attraction: Attraction
  className?: string
}

export const HeritageViewer: React.FC<HeritageViewerProps> = ({ attraction, className }) => {
  const { t, language } = useLanguage()
  const loc = getLocalizedAttraction(attraction, language)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const webglSupported = hasWebGL()

  const blenderModel = BLENDER_MODELS[attraction.id]
  const hasBlender = Boolean(blenderModel)
  const hasSketchfab = Boolean(attraction.threeD?.sketchfabUid)
  const hasStudy = Boolean(attraction.threeD?.educationalScene) && !hasBlender
  const galleryImgs = attraction.gallery.length > 0 ? attraction.gallery : [attraction.image]

  const pickDefault = (): ViewerMode => {
    if (hasBlender && webglSupported && (blenderModel.isPrimaryDefault || !hasSketchfab)) return 'blender'
    if (hasSketchfab) return 'sketchfab'
    if (hasBlender && webglSupported) return 'blender'
    if (hasStudy && webglSupported) return 'study'
    return 'panorama'
  }

  const [mode, setMode] = useState<ViewerMode>(pickDefault)
  const [galleryIndex, setGalleryIndex] = useState(0)
  const [iframeLoaded, setIframeLoaded] = useState(false)
  const [resetSignal, setResetSignal] = useState(0)
  const [autoRotate, setAutoRotate] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [iframeKey, setIframeKey] = useState(0)

  useEffect(() => {
    setMode(pickDefault())
    setGalleryIndex(0)
    setIframeLoaded(false)
    setResetSignal(0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attraction.id])

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  const toggleFullscreen = async () => {
    if (!wrapperRef.current) return
    try {
      if (!document.fullscreenElement) {
        await wrapperRef.current.requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    } catch {
      // ignore
    }
  }

  const handleResetCamera = () => {
    if (mode === 'blender' || mode === 'study') {
      setResetSignal((s) => s + 1)
    } else if (mode === 'sketchfab') {
      setIframeLoaded(false)
      setIframeKey((k) => k + 1)
    }
  }

  const badgeLabel =
    mode === 'blender'
      ? t.viewer.blenderModelBadge
      : mode === 'sketchfab'
      ? attraction.threeD?.sourceType === 'sketchfab-site'
        ? t.viewer.verifiedSite3D
        : t.viewer.verifiedArtifact3D
      : mode === 'study'
      ? t.viewer.educationalStudy3D
      : mode === 'panorama'
      ? t.viewer.panoramaMode
      : t.viewer.photoGalleryMode

  const displayName = language === 'ar' ? attraction.nameAr : attraction.name
  const activePhoto = galleryImgs[galleryIndex] || attraction.image

  return (
    <div
      ref={wrapperRef}
      className={cn(
        'relative flex flex-col rounded-2xl overflow-hidden bg-navy-950 border border-navy-900/15 shadow-elevated',
        isFullscreen ? 'w-screen h-screen rounded-none' : 'min-h-[430px] md:min-h-[520px]',
        className
      )}
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-navy-900/95 border-b border-white/10 z-20">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={cn(
              'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide whitespace-nowrap',
              mode === 'blender'
                ? 'bg-terracotta/25 text-amber-100 border border-terracotta-light/45'
                : mode === 'sketchfab'
                ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30'
                : mode === 'study'
                ? 'bg-sand/20 text-sand-light border border-sand/40'
                : 'bg-med/25 text-sky-100 border border-med-light/40'
            )}
          >
            {mode === 'blender' || mode === 'sketchfab' || mode === 'study' ? (
              <Box className="w-3 h-3" />
            ) : mode === 'panorama' ? (
              <Compass className="w-3 h-3" />
            ) : (
              <ImageIcon className="w-3 h-3" />
            )}
            {badgeLabel}
          </span>
        </div>

        {/* Mode Switcher + Actions */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <div className="flex items-center bg-navy-950/70 rounded-lg p-0.5 border border-white/10">
            {hasBlender && (
              <button
                type="button"
                onClick={() => setMode('blender')}
                className={cn(
                  'px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors',
                  mode === 'blender' ? 'bg-ivory-50 text-navy-900' : 'text-ivory-200 hover:text-white'
                )}
              >
                {t.viewer.tabBlender}
              </button>
            )}
            {hasSketchfab && (
              <button
                type="button"
                onClick={() => {
                  setIframeLoaded(false)
                  setMode('sketchfab')
                }}
                className={cn(
                  'px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors',
                  mode === 'sketchfab' ? 'bg-ivory-50 text-navy-900' : 'text-ivory-200 hover:text-white'
                )}
              >
                {t.viewer.tabScan}
              </button>
            )}
            {hasStudy && (
              <button
                type="button"
                onClick={() => setMode('study')}
                className={cn(
                  'px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors',
                  mode === 'study' ? 'bg-ivory-50 text-navy-900' : 'text-ivory-200 hover:text-white'
                )}
              >
                {t.viewer.tabStudy}
              </button>
            )}
            <button
              type="button"
              onClick={() => setMode('panorama')}
              className={cn(
                'px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors',
                mode === 'panorama' ? 'bg-ivory-50 text-navy-900' : 'text-ivory-200 hover:text-white'
              )}
            >
              {t.viewer.tabPanorama}
            </button>
            <button
              type="button"
              onClick={() => setMode('gallery')}
              className={cn(
                'px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors',
                mode === 'gallery' ? 'bg-ivory-50 text-navy-900' : 'text-ivory-200 hover:text-white'
              )}
            >
              {t.viewer.tabGallery}{galleryImgs.length > 1 ? ` (${galleryImgs.length})` : ''}
            </button>
          </div>

          {mode === 'blender' && (
            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              title={autoRotate ? t.viewer.pauseRotate : t.viewer.autoRotate}
              className="p-1.5 rounded-lg bg-white/10 text-ivory-100 hover:bg-white/20 transition-colors"
            >
              {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
          )}
          {(mode === 'blender' || mode === 'study' || mode === 'sketchfab') && (
            <button
              type="button"
              onClick={handleResetCamera}
              title={t.viewer.resetCamera}
              className="p-1.5 rounded-lg bg-white/10 text-ivory-100 hover:bg-white/20 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={toggleFullscreen}
            title={isFullscreen ? t.viewer.exitFullscreen : t.viewer.fullscreen}
            className="p-1.5 rounded-lg bg-white/10 text-ivory-100 hover:bg-white/20 transition-colors"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Main Stage */}
      <div className="relative flex-1 min-h-[380px] md:min-h-[450px] w-full bg-navy-950">
        {mode === 'blender' && blenderModel && (
          <div className="w-full h-[380px] md:h-[450px]">
            <ViewerErrorBoundary
              fallback={
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-ivory-100 gap-3">
                  <Info className="w-6 h-6 text-sand-light" />
                  <p className="text-sm max-w-md">{t.viewer.webglFallback}</p>
                </div>
              }
            >
              <Suspense
                fallback={
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-ivory-100 bg-navy-950">
                    <Loader2 className="w-7 h-7 animate-spin text-sand-light" />
                    <p className="text-xs">{t.viewer.loadingBlender}</p>
                  </div>
                }
              >
                <BlenderModelViewer
                  model={blenderModel}
                  resetSignal={resetSignal}
                  autoRotate={autoRotate}
                />
              </Suspense>
            </ViewerErrorBoundary>
          </div>
        )}

        {mode === 'sketchfab' && attraction.threeD?.sketchfabUid && (
          <>
            {!iframeLoaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-navy-950 text-ivory-100 z-10">
                <Loader2 className="w-7 h-7 animate-spin text-med-bright" />
                <p className="text-xs font-medium tracking-wide opacity-85">{t.viewer.loading3D}</p>
              </div>
            )}
            <iframe
              key={`${attraction.threeD.sketchfabUid}-${iframeKey}`}
              title={attraction.threeD.modelTitle || displayName}
              src={`https://sketchfab.com/models/${attraction.threeD.sketchfabUid}/embed?autostart=1&ui_theme=dark&ui_hint=0&ui_infos=0&dnt=1`}
              allow="autoplay; fullscreen; xr-spatial-tracking"
              allowFullScreen
              onLoad={() => setIframeLoaded(true)}
              className="w-full h-full border-0 min-h-[380px] md:min-h-[450px]"
            />
          </>
        )}

        {mode === 'study' && attraction.threeD?.educationalScene && (
          <div className="w-full h-[380px] md:h-[450px]">
            {webglSupported ? (
              <ViewerErrorBoundary
                fallback={
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-ivory-100 gap-3">
                    <p className="text-sm max-w-md">{t.viewer.webglFallback}</p>
                  </div>
                }
              >
                <Suspense
                  fallback={
                    <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-ivory-100">
                      <Loader2 className="w-7 h-7 animate-spin text-sand-light" />
                      <p className="text-xs">{t.viewer.loading3D}</p>
                    </div>
                  }
                >
                  <EducationalScene3D
                    type={attraction.threeD.educationalScene}
                    resetSignal={resetSignal}
                  />
                </Suspense>
              </ViewerErrorBoundary>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-ivory-100 gap-3">
                <p className="text-sm max-w-md">{t.viewer.webglFallback}</p>
              </div>
            )}
          </div>
        )}

        {mode === 'panorama' && (
          <div className="w-full h-[380px] md:h-[450px]">
            <PanoramaViewer imageUrl={activePhoto} alt={displayName} />
          </div>
        )}

        {mode === 'gallery' && (
          <div className="relative w-full h-[380px] md:h-[450px] bg-navy-950 flex flex-col overflow-hidden">
            <div className="relative flex-1 min-h-0 flex items-center justify-center overflow-hidden">
              <img
                src={activePhoto}
                alt={displayName}
                className={cn(
                  'w-full h-full',
                  activePhoto.includes('3d-plan') ? 'object-contain bg-white p-2' : 'object-cover'
                )}
                loading="lazy"
              />
              {galleryImgs.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setGalleryIndex((i) => (i - 1 + galleryImgs.length) % galleryImgs.length)}
                    className="absolute start-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-navy-950/75 text-white hover:bg-navy-900 flex items-center justify-center backdrop-blur-sm"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setGalleryIndex((i) => (i + 1) % galleryImgs.length)}
                    className="absolute end-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-navy-950/75 text-white hover:bg-navy-900 flex items-center justify-center backdrop-blur-sm"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                  </button>
                </>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-transparent p-4 flex items-end justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-ivory-50">{displayName}</p>
                  <p className="text-[11px] text-ivory-200/85">
                    {loc.governorate} · {t.viewer.verifiedPhotoCredit}
                  </p>
                </div>
                {attraction.wikiUrl && (
                  <a
                    href={attraction.wikiUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-ivory-50 text-[11px] font-medium backdrop-blur-sm"
                  >
                    {t.viewer.sourceLink} <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>

            {galleryImgs.length > 1 && (
              <div className="flex items-center gap-2 px-3 py-2 bg-navy-900/95 border-t border-white/10 overflow-x-auto">
                {galleryImgs.map((u, idx) => (
                  <button
                    key={u + idx}
                    type="button"
                    onClick={() => setGalleryIndex(idx)}
                    className={cn(
                      'w-14 h-10 rounded-lg overflow-hidden border-2 shrink-0 transition-all',
                      idx === galleryIndex ? 'border-sand-light scale-105' : 'border-white/15 opacity-70 hover:opacity-100'
                    )}
                  >
                    <img src={u} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Attribution */}
      <div className="px-4 py-2.5 bg-navy-900 text-ivory-200 border-t border-white/10 text-[11px] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-start gap-2 max-w-2xl">
          <Info className="w-3.5 h-3.5 text-sand-light shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            {mode === 'blender' && blenderModel ? (
              <>
                <strong className="text-amber-200">{t.viewer.blenderModelPrefix}</strong>{' '}
                {language === 'ar' ? blenderModel.descriptionAr : blenderModel.description}
              </>
            ) : mode === 'sketchfab' && loc.threeD ? (
              <>
                <strong className="text-ivory-50">{t.viewer.attributionLabel}:</strong>{' '}
                {loc.threeD.modelTitle} —{' '}
                <span className="text-ivory-50">{loc.threeD.author}</span> ({loc.threeD.license}).{' '}
                {loc.threeD.note}
              </>
            ) : mode === 'study' ? (
              <>
                <strong className="text-sand-light">{t.viewer.transparencyNote}:</strong>{' '}
                {t.viewer.honest3DDisclaimer}
              </>
            ) : (
              <span>
                {t.viewer.verifiedPhotoCredit} ·{' '}
                {mode === 'panorama' ? t.viewer.panoHint : displayName}
              </span>
            )}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {(mode === 'blender' || mode === 'study' || mode === 'sketchfab') && (
            <span className="hidden lg:inline text-[10px] text-ivory-300/80">{t.viewer.controlsHint}</span>
          )}
          {mode === 'sketchfab' && attraction.threeD?.viewerUrl && (
            <a
              href={attraction.threeD.viewerUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-med-bright hover:underline font-semibold"
            >
              {t.viewer.viewOnSketchfab} <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
