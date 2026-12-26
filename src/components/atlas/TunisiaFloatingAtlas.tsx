import React, { Suspense, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { Html, OrbitControls, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { Moon, Sparkles, Sun } from 'lucide-react'
import { ATLAS_SITES, TUNISIA_MAP_CITIES, type AtlasSite } from '../../data/atlasScenes'
import { projectToTunisia3D, REGION_HEIGHT_3D } from '../../data/blenderModels'
import { useLanguage } from '../../i18n/LanguageContext'
import { LANGUAGE_META } from '../../i18n/translations'
import type { Language } from '../../types/heritage'
import { RealArtifactsModal } from '../heritage/RealArtifactsModal'
import { cn } from '../../lib/utils'

interface Props {
  onSelectSite: (site: AtlasSite) => void
  isNight: boolean
  onToggleNight: () => void
  onExitToClassicMap: () => void
}

const LANG_ORDER: Language[] = ['ar', 'fr', 'en', 'de', 'it']

const BathymetryOcean: React.FC<{ isNight: boolean }> = ({ isNight }) => {
  const tex = useLoader(THREE.TextureLoader, '/textures/tunisia-ocean-bathymetry.jpg')
  tex.colorSpace = THREE.SRGBColorSpace
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
      <planeGeometry args={[34, 22]} />
      <meshStandardMaterial
        map={tex}
        roughness={isNight ? 0.55 : 0.42}
        metalness={0.08}
        color={isNight ? '#2B4B5F' : '#FFFFFF'}
      />
    </mesh>
  )
}

const TunisiaLandmass: React.FC = () => {
  const gltf = useGLTF('/models/tunisia-relief-seamless.glb')
  return <primitive object={gltf.scene} receiveShadow castShadow />
}

/** Projects a 3D world point (x, y, z) to screen line? Better: render exact 3D curved tube leader lines + floating Html diorama badges right in Three.js! */
const FloatingSitePin: React.FC<{
  site: AtlasSite
  isHovered: boolean
  onHover: (id: string | null) => void
  onSelect: (site: AtlasSite) => void
  isNight: boolean
}> = ({ site, isHovered, onHover, onSelect, isNight }) => {
  const { language } = useLanguage()
  const [px, pz] = projectToTunisia3D(site.coords)
  const py = 0.42

  // Ring floating badges smoothly around Tunisia's east/west flanks (mirroring reference layout!)
  const isRight = site.badgePos.x > 50
  const bx = isRight ? 4.35 + (site.badgePos.x - 62) * 0.14 : -4.45 - (40 - site.badgePos.x) * 0.14
  const bz = ((site.badgePos.y - 52) / 100) * 11.2
  const by = isHovered ? 1.55 : 1.32

  // Smooth curved leader line connecting GPS pin -> floating card!
  const lineGeo = useMemo(() => {
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(px, py + 0.04, pz),
      new THREE.Vector3((px + bx) * 0.5, py + 1.05, (pz + bz) * 0.5),
      new THREE.Vector3(bx, by - 0.12, bz)
    )
    return new THREE.TubeGeometry(curve, 18, isHovered ? 0.032 : 0.020, 6, false)
  }, [px, py, pz, bx, by, bz, isHovered])

  const dotRef = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    if (dotRef.current && isHovered) {
      const s = 1 + Math.sin(clock.getElapsedTime() * 5) * 0.18
      dotRef.current.scale.set(s, s, s)
    }
  })

  const label = language === 'ar' ? site.nameAr : site.name

  return (
    <group>
      {/* Glowing exact GPS dot directly on Tunisia */}
      <mesh ref={dotRef} position={[px, py + 0.04, pz]}>
        <sphereGeometry args={[isHovered ? 0.14 : 0.095, 14, 14]} />
        <meshStandardMaterial
          color="#FDFBF7"
          emissive={isHovered ? '#DFBC7C' : '#F4E5C2'}
          emissiveIntensity={isHovered ? 1.2 : 0.65}
        />
      </mesh>

      {/* Curved delicate cream/gold leader line */}
      <mesh geometry={lineGeo}>
        <meshBasicMaterial
          color={isHovered ? '#DFBC7C' : isNight ? '#A8C7D4' : '#FDF8EC'}
          transparent
          opacity={isHovered ? 0.98 : 0.72}
        />
      </mesh>

      {/* Floating miniature thumbnail medallion + cream pill label */}
      <Html
        position={[bx, by, bz]}
        center
        zIndexRange={[10, 0]}
        style={{ pointerEvents: 'auto' }}
      >
        <button
          type="button"
          onClick={() => onSelect(site)}
          onMouseEnter={() => onHover(site.id)}
          onMouseLeave={() => onHover(null)}
          className={cn(
            'group flex flex-col items-center gap-1 cursor-pointer select-none transition-transform duration-200',
            isHovered ? 'scale-110 z-50' : 'hover:scale-110'
          )}
        >
          <div
            className={cn(
              'w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden border-2 shadow-elevated bg-sand-tint transition-all',
              isHovered
                ? 'border-sand-light ring-4 ring-sand/40'
                : isNight
                ? 'border-ivory-200/80'
                : 'border-ivory-50'
            )}
          >
            <img
              src={site.thumbnail}
              alt={label}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <span
            className={cn(
              'px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold whitespace-nowrap shadow-soft border transition-colors',
              isHovered
                ? 'bg-teal-900 text-ivory-50 border-sand-light'
                : 'bg-ivory-50/95 text-navy-900 border-navy-900/10'
            )}
          >
            {label}
          </span>
        </button>
      </Html>
    </group>
  )
}

const CityDots: React.FC = () => {
  const { language } = useLanguage()
  return (
    <group>
      {TUNISIA_MAP_CITIES.map((city) => {
        const [cx, cz] = projectToTunisia3D(city.coords)
        const h = (REGION_HEIGHT_3D[city.name === 'El Kef' ? 'northwest' : 'central'] || 0.34) + 0.08
        return (
          <group key={city.name} position={[cx, h, cz]}>
            <mesh>
              <sphereGeometry args={[0.065, 10, 10]} />
              <meshBasicMaterial color="#FFFFFF" />
            </mesh>
            <Html position={[0, 0.16, 0]} center style={{ pointerEvents: 'none' }}>
              <span className="text-[9px] sm:text-[10px] font-bold text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] whitespace-nowrap">
                {language === 'ar' ? city.nameAr : city.name}
              </span>
            </Html>
          </group>
        )
      })}
    </group>
  )
}

export const TunisiaFloatingAtlas: React.FC<Props> = ({
  onSelectSite,
  isNight,
  onToggleNight,
  onExitToClassicMap,
}) => {
  const { language, setLanguage, t } = useLanguage()
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [artifactsOpen, setArtifactsOpen] = useState(false)

  const cycleLang = () => {
    const idx = LANG_ORDER.indexOf(language)
    setLanguage(LANG_ORDER[(idx + 1) % LANG_ORDER.length])
  }

  return (
    <div
      className={cn(
        'relative w-full h-screen overflow-hidden transition-colors duration-700',
        isNight ? 'bg-[#082433]' : 'bg-[#0A6A7C]'
      )}
    >
      {/* Full-Bleed 3D Canvas */}
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 13.8, 12.2], fov: 38, near: 0.2, far: 120 }}
        className="w-full h-full"
      >
        <color attach="background" args={[isNight ? '#082433' : '#0B6F82']} />
        <fog attach="fog" args={[isNight ? '#082433' : '#0B6F82', 20, 40]} />
        <ambientLight intensity={isNight ? 0.36 : 0.65} color={isNight ? '#9CC6E2' : '#FFF8E8'} />
        <hemisphereLight
          args={[isNight ? '#3B6F99' : '#CBEAF0', isNight ? '#1D2C3A' : '#BFA06C', isNight ? 0.35 : 0.52]}
        />
        <directionalLight
          position={[8, 18, 10]}
          intensity={isNight ? 0.85 : 1.75}
          color={isNight ? '#C2E0FF' : '#FFF2D6'}
          castShadow
        />

        <Suspense fallback={null}>
          <BathymetryOcean isNight={isNight} />
          <TunisiaLandmass />
          <CityDots />
          {ATLAS_SITES.map((site) => (
            <FloatingSitePin
              key={site.id}
              site={site}
              isHovered={hoveredId === site.id}
              onHover={setHoveredId}
              onSelect={onSelectSite}
              isNight={isNight}
            />
          ))}
        </Suspense>

        <OrbitControls
          makeDefault
          enableDamping
          dampingFactor={0.07}
          minDistance={6.5}
          maxDistance={22}
          maxPolarAngle={Math.PI / 2 - 0.22}
          minPolarAngle={0.28}
          target={[0, 0.2, 0.2]}
        />
      </Canvas>

      {/* Top-left floating minimal pills (Language + Day/Night + 2D Map) */}
      <div className="fixed top-4 start-4 z-30 flex items-center gap-2">
        <button
          type="button"
          onClick={cycleLang}
          className="px-2.5 min-w-10 h-10 rounded-full bg-ivory-50/95 hover:bg-white text-navy-900 text-xs font-bold shadow-elevated backdrop-blur-md transition-all flex items-center justify-center border border-navy-900/10"
          title={t.footer.languages}
        >
          {LANGUAGE_META[language].label}
        </button>
        <button
          type="button"
          onClick={onToggleNight}
          className="w-10 h-10 rounded-full bg-ivory-50/95 hover:bg-white text-navy-900 shadow-elevated backdrop-blur-md transition-all flex items-center justify-center border border-navy-900/10"
          title={isNight ? t.atlas.daylight : t.atlas.goldenHour}
        >
          {isNight ? <Sun className="w-4 h-4 text-sand-deep" /> : <Moon className="w-4 h-4" />}
        </button>
        <button
          type="button"
          onClick={() => setArtifactsOpen(true)}
          className="inline-flex items-center gap-1.5 px-3.5 h-10 rounded-full bg-sand-light hover:bg-white text-navy-950 text-xs font-bold shadow-elevated border border-white/50 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-terracotta" />
          {t.atlas.artifactsBtn}
        </button>
        <button
          type="button"
          onClick={onExitToClassicMap}
          className="hidden sm:inline-flex items-center px-3.5 h-10 rounded-full bg-ivory-50/92 hover:bg-white text-navy-900 text-xs font-bold shadow-elevated backdrop-blur-md border border-navy-900/10 transition-colors"
        >
          {t.atlas.map2dBtn}
        </button>
      </div>

      <RealArtifactsModal open={artifactsOpen} onClose={() => setArtifactsOpen(false)} />

      {/* Top-right floating Brand Title matching reference! */}
      <div className="fixed top-5 end-5 z-20 text-end pointer-events-none select-none max-w-xs sm:max-w-sm">
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-ivory-50 drop-shadow-[0_3px_14px_rgba(0,0,0,0.45)] leading-tight">
          {t.atlas.title}
        </h1>
        <p className="text-xs sm:text-sm font-medium text-ivory-100/90 mt-1 drop-shadow">
          {t.atlas.subtitle}
        </p>
      </div>

      {/* Bottom horizontal monument pill bar (EXACT match to Screenshot 1!) */}
      <div className="fixed bottom-4 inset-x-0 z-30 px-3 sm:px-6 flex justify-center">
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1 no-scrollbar">
          {ATLAS_SITES.map((site) => (
            <button
              key={site.id}
              type="button"
              onClick={() => onSelectSite(site)}
              onMouseEnter={() => setHoveredId(site.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={cn(
                'shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold shadow-elevated backdrop-blur-md border transition-all',
                hoveredId === site.id
                  ? 'bg-teal-900 text-ivory-50 border-sand-light -translate-y-0.5'
                  : 'bg-ivory-50/95 text-navy-900 border-navy-900/10 hover:bg-white hover:-translate-y-0.5'
              )}
            >
              <span className="w-2 h-2 rounded-full bg-sand shrink-0" />
              <span>{language === 'ar' ? site.nameAr : site.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
