import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, OrbitControls, useGLTF } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import { Box, Compass, Loader2, RotateCcw } from 'lucide-react'
import type { Attraction } from '../../types/heritage'
import { CATEGORY_META } from '../../data/categoryMeta'
import { BLENDER_MODELS, projectToTunisia3D, REGION_HEIGHT_3D } from '../../data/blenderModels'
import { useLanguage } from '../../i18n/LanguageContext'
import { cn } from '../../lib/utils'

interface TunisiaReliefMap3DProps {
  attractions: Attraction[]
  selectedId?: string | null
  onSelect: (attraction: Attraction) => void
  className?: string
  compact?: boolean
}

const CAMERA_PRESETS: {
  id: string
  pos: [number, number, number]
  target: [number, number, number]
}[] = [
  { id: 'all', pos: [7.6, 11.4, 11.2], target: [0, 0.3, 0.2] },
  { id: 'north', pos: [3.2, 4.8, -0.6], target: [0.8, 0.45, -4.4] },
  { id: 'central', pos: [5.4, 5.2, 1.4], target: [1.1, 0.35, -2.5] },
  { id: 'south', pos: [4.8, 5.6, 6.2], target: [0.3, 0.3, 1.1] },
]

const ReliefMesh: React.FC = () => {
  const gltf = useGLTF('/models/tunisia-3d-map.glb')
  return <primitive object={gltf.scene} receiveShadow castShadow />
}

const PinMarker: React.FC<{
  site: Attraction
  isSelected: boolean
  hoveredId: string | null
  setHoveredId: (id: string | null) => void
  onSelect: (site: Attraction) => void
}> = ({ site, isSelected, hoveredId, setHoveredId, onSelect }) => {
  const { language } = useLanguage()
  const [x, z] = projectToTunisia3D(site.coordinates)
  const baseH = REGION_HEIGHT_3D[site.region] ?? 0.38
  // Extra small height boost on mountainous governorates
  const isoBoost =
    site.governorateIso === 'TN-22'
      ? 0.14
      : site.governorateIso === 'TN-32' || site.governorateIso === 'TN-33' || site.governorateIso === 'TN-42'
      ? 0.16
      : site.governorateIso === 'TN-83'
      ? 0.10
      : site.governorateIso === 'TN-72' || site.governorateIso === 'TN-73'
      ? -0.04
      : 0
  const y = baseH + isoBoost + (isSelected ? 0.18 : 0.06)

  const hasBlender = Boolean(BLENDER_MODELS[site.id])
  const color = CATEGORY_META[site.category].color
  const isHovered = hoveredId === site.id
  const stemRef = useRef<never>(null)

  useFrame(({ clock }) => {
    if (isSelected && stemRef.current) {
      const s = 1 + Math.sin(clock.getElapsedTime() * 4) * 0.12
      ;(stemRef.current as { scale: { set: (a: number, b: number, c: number) => void } }).scale.set(s, s, s)
    }
  })

  const displayName = language === 'ar' ? site.nameAr : site.name

  return (
    <group position={[x, y, z]}>
      {/* Vertical brass pin stem */}
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.015, 0.015, 0.24, 6]} />
        <meshStandardMaterial color={hasBlender || site.isUnesco ? '#DFBC7C' : '#F4EFE6'} metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Glowing pin head */}
      <mesh
        ref={stemRef}
        position={[0, 0.28, 0]}
        onClick={(e) => {
          e.stopPropagation()
          onSelect(site)
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          document.body.style.cursor = 'pointer'
          setHoveredId(site.id)
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto'
          setHoveredId(null)
        }}
      >
        <sphereGeometry args={[isSelected ? 0.16 : hasBlender ? 0.125 : site.isUnesco ? 0.115 : 0.085, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={isSelected ? '#DFBC7C' : hasBlender ? '#2D82C9' : color}
          emissiveIntensity={isSelected ? 0.75 : isHovered ? 0.55 : hasBlender ? 0.35 : 0.15}
          roughness={0.28}
        />
      </mesh>
      {/* UNESCO / Blender gold collar ring */}
      {(site.isUnesco || hasBlender || isSelected) && (
        <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.12, isSelected ? 0.22 : 0.17, 20]} />
          <meshBasicMaterial
            color={hasBlender ? '#46A0E0' : '#DFBC7C'}
            transparent
            opacity={isSelected ? 0.95 : 0.65}
          />
        </mesh>
      )}
      {/* Tooltip label on hover or selection */}
      {(isHovered || isSelected) && (
        <Html position={[0, 0.56, 0]} center distanceFactor={14} style={{ pointerEvents: 'none' }}>
          <div className="px-2.5 py-1 rounded-lg bg-navy-950/92 text-ivory-50 text-[11px] font-semibold whitespace-nowrap shadow-elevated border border-white/15 backdrop-blur-md flex items-center gap-1.5">
            <span>{displayName}</span>
            {hasBlender && (
              <span className="px-1.5 py-0.5 rounded bg-med text-[9px] font-bold text-white inline-flex items-center gap-0.5">
                <Box className="w-2.5 h-2.5" />
                3D
              </span>
            )}
          </div>
        </Html>
      )}
    </group>
  )
}

const RigController: React.FC<{
  preset: { pos: [number, number, number]; target: [number, number, number]; tick: number }
}> = ({ preset }) => {
  const ref = useRef<OrbitControlsImpl>(null)
  const { camera } = useThree()
  const animating = useRef(false)

  useEffect(() => {
    if (preset.tick > 0) animating.current = true
  }, [preset.tick])

  useFrame(() => {
    if (animating.current && ref.current) {
      const p = { x: preset.pos[0], y: preset.pos[1], z: preset.pos[2] }
      const t = { x: preset.target[0], y: preset.target[1], z: preset.target[2] }
      camera.position.lerp(p as never, 0.08)
      ref.current.target.lerp(t as never, 0.08)
      ref.current.update()
      if (camera.position.distanceTo(p as never) < 0.08) animating.current = false
    }
  })

  return (
    <OrbitControls
      ref={ref}
      makeDefault
      enableDamping
      dampingFactor={0.06}
      minDistance={3.2}
      maxDistance={26}
      maxPolarAngle={Math.PI / 2 - 0.08}
      target={CAMERA_PRESETS[0].target}
    />
  )
}

export const TunisiaReliefMap3D: React.FC<TunisiaReliefMap3DProps> = ({
  attractions,
  selectedId,
  onSelect,
  className,
  compact = false,
}) => {
  const { t } = useLanguage()
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [activePreset, setActivePreset] = useState('all')
  const [presetState, setPresetState] = useState({
    pos: CAMERA_PRESETS[0].pos,
    target: CAMERA_PRESETS[0].target,
    tick: 0,
  })

  const presetLabels: Record<string, string> = {
    all: t.explore.presetAll,
    north: t.explore.presetNorth,
    central: t.explore.presetCentral,
    south: t.explore.presetSouth,
  }

  // Prioritize pins slightly on compact homepage view for super clean silhouette
  const visibleSites = useMemo(() => {
    if (!compact) return attractions
    return attractions.filter((a) => a.featured || a.isUnesco || BLENDER_MODELS[a.id])
  }, [attractions, compact])

  const jumpPreset = (id: string) => {
    const found = CAMERA_PRESETS.find((p) => p.id === id)
    if (!found) return
    setActivePreset(id)
    setPresetState((s) => ({ pos: found.pos, target: found.target, tick: s.tick + 1 }))
  }

  return (
    <div className={cn('relative w-full h-full bg-[#DCE6F0] overflow-hidden', className)}>
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: CAMERA_PRESETS[0].pos, fov: 36, near: 0.2, far: 100 }}
        className="w-full h-full"
      >
        <color attach="background" args={['#D6E3EE']} />
        <fog attach="fog" args={['#D6E3EE', 22, 48]} />
        <ambientLight intensity={0.55} color="#FFF9EE" />
        <hemisphereLight args={['#CDE0F4', '#B99869', 0.48]} />
        <directionalLight position={[10, 18, 12]} intensity={1.75} color="#FFF3DC" castShadow />
        <directionalLight position={[-10, 10, -8]} intensity={0.45} color="#A6C8EB" />
        <Suspense fallback={null}>
          <ReliefMesh />
          {visibleSites.map((site) => (
            <PinMarker
              key={site.id}
              site={site}
              isSelected={selectedId === site.id}
              hoveredId={hoveredId}
              setHoveredId={setHoveredId}
              onSelect={onSelect}
            />
          ))}
        </Suspense>
        <RigController preset={presetState} />
      </Canvas>

      {/* Top badge */}
      <div className="absolute top-3.5 start-3.5 z-10 flex items-center gap-2 pointer-events-none">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-navy-950/82 text-ivory-50 text-[11px] font-semibold backdrop-blur-md border border-white/15 shadow-soft">
          <Compass className="w-3.5 h-3.5 text-sand-light" />
          {t.explore.reliefBadge}
        </span>
      </div>

      {/* Camera presets */}
      {!compact && (
        <div className="absolute top-3.5 end-3.5 z-10 flex items-center gap-1.5 flex-wrap justify-end max-w-[60%]">
          <div className="flex items-center bg-ivory-50/92 backdrop-blur-md border border-navy-900/12 rounded-xl p-1 shadow-soft">
            {CAMERA_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => jumpPreset(p.id)}
                className={cn(
                  'px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap',
                  activePreset === p.id ? 'bg-navy-900 text-ivory-50' : 'text-navy-700 hover:bg-ivory-200/70'
                )}
              >
                {presetLabels[p.id] || p.id}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => jumpPreset('all')}
            className="p-2 rounded-xl bg-ivory-50/92 text-navy-800 border border-navy-900/12 backdrop-blur-md shadow-soft hover:bg-navy-900 hover:text-ivory-50 transition-colors"
            aria-label={t.viewer.resetCamera}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Minimal loading/hint indicator */}
      <div className="absolute bottom-3.5 start-3.5 z-10 pointer-events-none hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-950/75 text-ivory-100 text-[10px] backdrop-blur-md">
        <span>{t.explore.reliefHint}</span>
      </div>
      <Suspense fallback={<div className="absolute inset-0 flex items-center justify-center"><Loader2 className="w-6 h-6 animate-spin text-med" /></div>}>
        <span className="hidden" />
      </Suspense>
    </div>
  )
}
