import React, { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, OrbitControls, useGLTF } from '@react-three/drei'
import { Link } from 'react-router-dom'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Contrast,
  Info,
  Loader2,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Sun,
  X,
} from 'lucide-react'
import type { AtlasHotspot, AtlasSite } from '../../data/atlasScenes'
import { getAttractionById, getLocalizedAttraction } from '../../data/attractions'
import { REAL_ARTIFACTS } from '../../data/realArtifacts'
import { useLanguage } from '../../i18n/LanguageContext'
import { LANGUAGE_META } from '../../i18n/translations'
import type { Language } from '../../types/heritage'
import { RealArtifactsModal } from '../heritage/RealArtifactsModal'
import { cn } from '../../lib/utils'

interface MonumentStage3DProps {
  site: AtlasSite
  nextSite: AtlasSite
  onBackToMap: () => void
  onSelectSite: (site: AtlasSite) => void
  isNight: boolean
  onToggleNight: () => void
}

const LANG_ORDER: Language[] = ['ar', 'fr', 'en', 'de', 'it']

const SiteMesh: React.FC<{ url: string }> = ({ url }) => {
  const gltf = useGLTF(url)
  return <primitive object={gltf.scene} receiveShadow castShadow />
}

const CameraFlyer: React.FC<{
  goalPos: [number, number, number]
  goalTarget: [number, number, number]
  flyTick: number
}> = ({ goalPos, goalTarget, flyTick }) => {
  const controlsRef = useRef<OrbitControlsImpl>(null)
  const { camera } = useThree()
  const flying = useRef(false)

  useEffect(() => {
    camera.position.set(...goalPos)
    if (controlsRef.current) {
      controlsRef.current.target.set(...goalTarget)
      controlsRef.current.update()
    }
    flying.current = false
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flyTick === 0 ? goalPos[0] : null])

  useEffect(() => {
    if (flyTick > 0) flying.current = true
  }, [flyTick])

  useFrame(() => {
    if (!flying.current || !controlsRef.current) return
    const dest = { x: goalPos[0], y: goalPos[1], z: goalPos[2] }
    const tgt = { x: goalTarget[0], y: goalTarget[1], z: goalTarget[2] }
    camera.position.lerp(dest as never, 0.085)
    controlsRef.current.target.lerp(tgt as never, 0.085)
    controlsRef.current.update()
    if (camera.position.distanceTo(dest as never) < 0.12) {
      flying.current = false
    }
  })

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.06}
      minDistance={3.2}
      maxDistance={40}
      maxPolarAngle={Math.PI / 2 - 0.06}
      onStart={() => {
        flying.current = false
      }}
    />
  )
}

export const MonumentStage3D: React.FC<MonumentStage3DProps> = ({
  site,
  nextSite,
  onBackToMap,
  onSelectSite,
  isNight,
  onToggleNight,
}) => {
  const { language, setLanguage, t } = useLanguage()
  const isAr = language === 'ar'
  const rawAttraction = getAttractionById(site.attractionId)
  const attraction = rawAttraction ? getLocalizedAttraction(rawAttraction, language) : undefined

  const [activeHotspot, setActiveHotspot] = useState<AtlasHotspot | null>(null)
  const [eraMode, setEraMode] = useState<'present' | 'golden'>('present')
  const [infoOpen, setInfoOpen] = useState(false)
  const [artifactsOpen, setArtifactsOpen] = useState(false)
  const [tourActive, setTourActive] = useState(false)
  const siteArtifacts = REAL_ARTIFACTS.filter(
    (a) => a.foundAtId === site.attractionId || a.museumSiteId === site.attractionId
  )
  const [flyGoal, setFlyGoal] = useState<{ pos: [number, number, number]; target: [number, number, number]; tick: number }>({
    pos: site.cameraPos,
    target: site.target,
    tick: 0,
  })

  useEffect(() => {
    setActiveHotspot(null)
    setTourActive(false)
    setInfoOpen(false)
    setFlyGoal((g) => ({ pos: site.cameraPos, target: site.target, tick: g.tick + 1 }))
  }, [site])

  useEffect(() => {
    if (!tourActive || site.hotspots.length === 0) return
    let idx = activeHotspot ? site.hotspots.findIndex((h) => h.n === activeHotspot.n) : -1
    if (idx === -1) {
      idx = 0
      const first = site.hotspots[0]
      setActiveHotspot(first)
      setFlyGoal((g) => ({ pos: first.cam, target: first.pos, tick: g.tick + 1 }))
    }
    const timer = setInterval(() => {
      idx = (idx + 1) % site.hotspots.length
      const next = site.hotspots[idx]
      setActiveHotspot(next)
      setFlyGoal((g) => ({ pos: next.cam, target: next.pos, tick: g.tick + 1 }))
    }, 5200)
    return () => clearInterval(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tourActive, site.id])

  const focusHotspot = (h: AtlasHotspot) => {
    setTourActive(false)
    setActiveHotspot(h)
    setFlyGoal((g) => ({ pos: h.cam, target: h.pos, tick: g.tick + 1 }))
  }

  const resetCamera = () => {
    setTourActive(false)
    setActiveHotspot(null)
    setFlyGoal((g) => ({ pos: site.cameraPos, target: site.target, tick: g.tick + 1 }))
  }

  const cycleLang = () => {
    const idx = LANG_ORDER.indexOf(language)
    setLanguage(LANG_ORDER[(idx + 1) % LANG_ORDER.length])
  }

  const skyHex = isNight ? '#0C1A28' : eraMode === 'golden' ? '#D6B990' : site.fogColor
  const title = isAr ? site.nameAr : site.name
  const subtitle = isAr ? site.subtitleAr : site.subtitle

  return (
    <div className="relative w-full h-screen overflow-hidden" style={{ backgroundColor: skyHex }}>
      {/* Full-viewport 3D Monument Stage */}
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: site.cameraPos, fov: 38, near: 0.2, far: 140 }}
        className="w-full h-full"
      >
        <color attach="background" args={[skyHex]} />
        <fog attach="fog" args={[skyHex, site.fogNear, site.fogFar]} />
        <ambientLight
          intensity={isNight ? 0.34 : eraMode === 'golden' ? 0.50 : 0.62}
          color={isNight ? '#87B4DB' : eraMode === 'golden' ? '#FFD7A3' : '#FFF7E8'}
        />
        <hemisphereLight
          args={[
            isNight ? '#2C4E70' : eraMode === 'golden' ? '#F2BE86' : '#DCEAF2',
            isNight ? '#1E212B' : '#BFA172',
            isNight ? 0.38 : 0.55,
          ]}
        />
        <directionalLight
          position={eraMode === 'golden' ? [22, 10, 14] : [14, 22, 16]}
          intensity={isNight ? 0.72 : eraMode === 'golden' ? 2.1 : 1.75}
          color={isNight ? '#BBD8F6' : eraMode === 'golden' ? '#FFCA8A' : '#FFF4DE'}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />

        <Suspense fallback={null}>
          <SiteMesh url={site.glbUrl} />
          {site.hotspots.map((h) => {
            const isActive = activeHotspot?.n === h.n
            const hTitle = isAr ? h.titleAr : h.title
            return (
              <Html key={h.n} position={h.pos} center zIndexRange={[15, 0]}>
                <button
                  type="button"
                  onClick={() => focusHotspot(h)}
                  className={cn(
                    'w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold shadow-elevated border-2 transition-all duration-200',
                    isActive
                      ? 'bg-sand text-navy-950 border-white scale-125 ring-4 ring-sand/40'
                      : 'bg-[#174A4C] hover:bg-[#1E6163] text-ivory-50 border-ivory-50/95 hover:scale-115'
                  )}
                  title={hTitle}
                >
                  {h.n}
                </button>
              </Html>
            )
          })}
        </Suspense>

        <CameraFlyer goalPos={flyGoal.pos} goalTarget={flyGoal.target} flyTick={flyGoal.tick} />
      </Canvas>

      {/* Top-Left Minimal Control Pills */}
      <div className="fixed top-4 start-4 z-30 flex items-center gap-2 flex-wrap">
        <button
          type="button"
          onClick={onBackToMap}
          className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-ivory-50/95 hover:bg-white text-navy-900 text-xs font-bold shadow-elevated backdrop-blur-md border border-navy-900/10 transition-colors"
        >
          <ChevronLeft className="w-3.5 h-3.5 rtl:rotate-180" />
          {t.atlas.backToMap}
        </button>
        <button
          type="button"
          onClick={() => setEraMode((m) => (m === 'present' ? 'golden' : 'present'))}
          className={cn(
            'inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full text-xs font-bold shadow-elevated backdrop-blur-md border transition-colors',
            eraMode === 'golden'
              ? 'bg-sand text-navy-950 border-white/60'
              : 'bg-ivory-50/95 text-navy-900 border-navy-900/10 hover:bg-white'
          )}
          title={t.atlas.goldenHour}
        >
          <Contrast className="w-3.5 h-3.5" />
          {eraMode === 'golden' ? t.atlas.goldenHour : t.atlas.daylight}
        </button>
        <button
          type="button"
          onClick={onToggleNight}
          className="w-10 h-10 rounded-full bg-ivory-50/95 hover:bg-white text-navy-900 shadow-elevated backdrop-blur-md border border-navy-900/10 flex items-center justify-center transition-colors"
          title={isNight ? t.atlas.daylight : t.atlas.goldenHour}
        >
          {isNight ? <Sun className="w-4 h-4 text-sand-deep" /> : <Moon className="w-4 h-4" />}
        </button>
        <button
          type="button"
          onClick={cycleLang}
          className="px-2.5 min-w-10 h-10 rounded-full bg-ivory-50/95 hover:bg-white text-navy-900 text-xs font-bold shadow-elevated backdrop-blur-md border border-navy-900/10 flex items-center justify-center"
        >
          {LANGUAGE_META[language].label}
        </button>
      </div>

      {/* Top-Right Monument Title */}
      <div className="fixed top-5 end-5 z-20 text-end pointer-events-none select-none max-w-xs sm:max-w-md">
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.55)] leading-tight">
          {title}
        </h1>
        <p className="text-xs sm:text-sm font-medium text-ivory-100/95 mt-1 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
          {subtitle}
        </p>
      </div>

      {/* Active Hotspot Caption Card */}
      {activeHotspot && (
        <div className="fixed bottom-20 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 z-30 w-[calc(100%-2rem)] max-w-md rounded-2xl bg-ivory-50/96 backdrop-blur-md border border-navy-900/12 shadow-elevated p-4 flex items-start gap-3">
          <span className="w-7 h-7 rounded-full bg-[#174A4C] text-ivory-50 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
            {activeHotspot.n}
          </span>
          <div className="flex-1 min-w-0">
            <div className="font-display text-base font-semibold text-navy-900">
              {isAr ? activeHotspot.titleAr : activeHotspot.title}
            </div>
            <p className="text-xs text-navy-700 leading-relaxed mt-1">
              {isAr ? activeHotspot.descriptionAr : activeHotspot.description}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setTourActive(false)
              setActiveHotspot(null)
            }}
            className="text-navy-500 hover:text-navy-900 p-1"
            aria-label="Close caption"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Bottom-Right Bold Editorial Stats */}
      <div className="hidden sm:flex fixed bottom-6 end-6 z-20 flex-col items-end gap-3 pointer-events-none select-none text-end">
        {site.stats.map((st) => (
          <div key={st.label} className="leading-tight">
            <div className="font-display text-3xl font-semibold text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
              {st.value}
            </div>
            <div className="text-[11px] font-medium text-ivory-100/92 drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]">
              {isAr ? st.labelAr : st.label}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom-Center Floating Action Pill Bar */}
      <div className="fixed bottom-4 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 z-30 flex items-center gap-2 max-w-[calc(100%-1.5rem)] overflow-x-auto no-scrollbar">
        <button
          type="button"
          onClick={resetCamera}
          className="w-10 h-10 rounded-full bg-ivory-50/95 hover:bg-white text-navy-900 shadow-elevated backdrop-blur-md border border-navy-900/10 flex items-center justify-center shrink-0 transition-colors"
          title={t.viewer.resetCamera}
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => setInfoOpen(true)}
          className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-ivory-50/95 hover:bg-white text-navy-900 text-xs font-bold shadow-elevated backdrop-blur-md border border-navy-900/10 whitespace-nowrap shrink-0 transition-colors"
        >
          <Info className="w-3.5 h-3.5" />
          {t.atlas.aboutSite}
        </button>

        <button
          type="button"
          onClick={() => setArtifactsOpen(true)}
          className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full bg-sand-light hover:bg-white text-navy-950 text-xs font-bold shadow-elevated border border-white/50 whitespace-nowrap shrink-0 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-terracotta" />
          {siteArtifacts.length > 0
            ? t.atlas.artifactsCount.replace('{count}', String(siteArtifacts.length))
            : t.atlas.artifactsLabel}
        </button>

        <button
          type="button"
          onClick={() => setTourActive((v) => !v)}
          className={cn(
            'inline-flex items-center gap-1.5 h-10 px-5 rounded-full text-xs font-bold shadow-elevated whitespace-nowrap shrink-0 transition-colors',
            tourActive
              ? 'bg-sand text-navy-950'
              : 'bg-[#174A4C] hover:bg-[#1E5E60] text-ivory-50'
          )}
        >
          {tourActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {tourActive ? t.atlas.pauseTour : t.atlas.startTour}
        </button>

        <button
          type="button"
          onClick={() => onSelectSite(nextSite)}
          className="inline-flex items-center gap-1 h-10 px-4 rounded-full bg-ivory-50/95 hover:bg-white text-navy-900 text-xs font-bold shadow-elevated backdrop-blur-md border border-navy-900/10 whitespace-nowrap shrink-0 transition-colors"
        >
          <span>{isAr ? nextSite.nameAr : nextSite.name.split(' ')[0]}</span>
          <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
        </button>
      </div>

      {/* Slide-Over Authentic Historical Dossier Drawer */}
      {infoOpen && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/45 backdrop-blur-sm flex justify-end"
          onClick={() => setInfoOpen(false)}
        >
          <div
            className="w-full max-w-md h-full bg-ivory-50 shadow-elevated overflow-y-auto flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48 bg-limestone shrink-0">
              <img
                src={site.thumbnail}
                alt={title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setInfoOpen(false)}
                className="absolute top-3 end-3 w-9 h-9 rounded-full bg-navy-950/75 text-ivory-50 flex items-center justify-center hover:bg-navy-950"
                aria-label="Close drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5 flex-1">
              <div>
                <h2 className="font-display text-2xl font-semibold text-navy-900">{title}</h2>
                <p className="text-xs font-semibold text-terracotta mt-1">{subtitle}</p>
              </div>

              {attraction && (
                <>
                  <p className="text-sm text-navy-700 leading-relaxed">{attraction.shortIntro}</p>
                  <div className="space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-navy-600">
                      {t.atlas.histBg}
                    </h3>
                    <p className="text-xs text-navy-700 leading-relaxed">
                      {attraction.historicalBackground}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-navy-600">
                      {t.atlas.highlightsToInspect}
                    </h3>
                    <ul className="space-y-1.5 text-xs text-navy-800">
                      {site.hotspots.map((h) => (
                        <li key={h.n}>
                          <button
                            type="button"
                            onClick={() => {
                              setInfoOpen(false)
                              focusHotspot(h)
                            }}
                            className="flex items-start gap-2 text-start hover:text-med-deep transition-colors"
                          >
                            <span className="w-5 h-5 rounded-full bg-[#174A4C] text-ivory-50 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {h.n}
                            </span>
                            <span>
                              <strong>{isAr ? h.titleAr : h.title}</strong> — {isAr ? h.descriptionAr : h.description}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}

              <div className="pt-4 border-t border-navy-900/10 flex flex-col gap-2">
                <Link
                  to={`/sites/${site.attractionId}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-navy-900 text-ivory-50 text-xs font-bold hover:bg-[#174A4C] transition-colors"
                >
                  {t.atlas.openFullDossier}
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      <RealArtifactsModal
        open={artifactsOpen}
        onClose={() => setArtifactsOpen(false)}
        filterSiteId={siteArtifacts.length > 0 ? site.attractionId : null}
      />

      <Suspense fallback={<div className="fixed inset-0 flex items-center justify-center pointer-events-none"><Loader2 className="w-6 h-6 animate-spin text-white" /></div>}>
        <span className="hidden" />
      </Suspense>
    </div>
  )
}
