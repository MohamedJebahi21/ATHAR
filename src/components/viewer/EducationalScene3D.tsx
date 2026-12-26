import React, { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, OrbitControls, Sky } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import type { EducationalSceneType } from '../../types/heritage'

interface SceneProps {
  type: EducationalSceneType
  resetSignal: number
}

const STONE = '#DDD0B4'
const STONE_DARK = '#BFA882'
const STONE_WARM = '#C99F6D'
const TERRACOTTA = '#B85432'
const WHITEWASH = '#F4EFE6'
const MED_BLUE = '#1C6BA8'
const WATER_POOL = '#2A89B0'
const SAND = '#E0C699'
const SAND_LIGHT = '#ECD8B5'
const PALM_GREEN = '#4E6E3E'
const PALM_TRUNK = '#7D5C3B'
const MARBLE = '#EFEAE0'

/* ------- Reusable architectural building blocks ------- */

const PalmTree: React.FC<{ position: [number, number, number]; scale?: number }> = ({
  position,
  scale = 1,
}) => {
  const fronds = useMemo(() => [0, 1, 2, 3, 4, 5, 6].map((i) => (i * Math.PI * 2) / 7), [])
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.35, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.16, 2.7, 7]} />
        <meshStandardMaterial color={PALM_TRUNK} roughness={0.92} />
      </mesh>
      <group position={[0, 2.65, 0]}>
        {fronds.map((ang, i) => (
          <mesh
            key={i}
            rotation={[0.55, ang, 0]}
            position={[Math.sin(ang) * 0.65, 0.05, Math.cos(ang) * 0.65]}
            castShadow
          >
            <coneGeometry args={[0.24, 1.45, 4]} />
            <meshStandardMaterial color={i % 2 === 0 ? PALM_GREEN : '#5D7D47'} roughness={0.85} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

const Column: React.FC<{ position: [number, number, number]; height?: number; radius?: number; color?: string }> = ({
  position,
  height = 3.2,
  radius = 0.2,
  color = MARBLE,
}) => (
  <group position={position}>
    <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
      <boxGeometry args={[radius * 2.8, 0.24, radius * 2.8]} />
      <meshStandardMaterial color={STONE_DARK} roughness={0.8} />
    </mesh>
    <mesh position={[0, height / 2 + 0.12, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[radius * 0.88, radius, height, 14]} />
      <meshStandardMaterial color={color} roughness={0.68} />
    </mesh>
    <mesh position={[0, height + 0.22, 0]} castShadow>
      <cylinderGeometry args={[radius * 1.45, radius * 0.9, 0.3, 8]} />
      <meshStandardMaterial color={STONE} roughness={0.7} />
    </mesh>
  </group>
)

/* ------- 1. Roman Amphitheatre (El Jem style) ------- */
const AmphitheatreStudy: React.FC = () => {
  const tiers = [0, 1, 2]
  const bayCount = 32
  const a = 7.4
  const b = 5.9

  const bays = useMemo(() => {
    return Array.from({ length: bayCount }).map((_, i) => {
      const t = (i / bayCount) * Math.PI * 2
      const x = Math.cos(t) * a
      const z = Math.sin(t) * b
      const angle = Math.atan2(a * Math.sin(t), b * Math.cos(t))
      return { x, z, angle, i }
    })
  }, [])

  return (
    <group>
      {/* Flat Sahel ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <circleGeometry args={[28, 64]} />
        <meshStandardMaterial color={SAND} roughness={0.95} />
      </mesh>
      {/* Arena sand floor */}
      <mesh position={[0, 0.05, 0]} scale={[1, 1, 0.78]} receiveShadow>
        <cylinderGeometry args={[4.4, 4.4, 0.14, 48]} />
        <meshStandardMaterial color={SAND_LIGHT} roughness={0.95} />
      </mesh>
      {/* Subterranean central trench hint */}
      <mesh position={[0, 0.07, 0]}>
        <boxGeometry args={[4.8, 0.12, 0.75]} />
        <meshStandardMaterial color="#5E4F3D" roughness={0.95} />
      </mesh>
      {/* Seating cavea bowl */}
      <mesh position={[0, 1.35, 0]} scale={[1, 1, b / a]} receiveShadow castShadow>
        <cylinderGeometry args={[7.1, 4.5, 2.5, 48, 1, true]} />
        <meshStandardMaterial color={STONE_DARK} roughness={0.9} side={2} />
      </mesh>
      {/* Inner podium wall */}
      <mesh position={[0, 0.65, 0]} scale={[1, 1, 0.78]} receiveShadow>
        <cylinderGeometry args={[4.45, 4.45, 1.25, 48, 1, true]} />
        <meshStandardMaterial color={STONE} roughness={0.85} side={2} />
      </mesh>
      {/* Outer 3-tiered arcaded piers */}
      {bays.map(({ x, z, angle, i }) => {
        // Authentic subtle ruin notch on one side
        const maxTier = i >= 12 && i <= 16 ? 1 : i === 11 || i === 17 ? 2 : 3
        return (
          <group key={i} position={[x, 0, z]} rotation={[0, angle, 0]}>
            {tiers.slice(0, maxTier).map((tier) => (
              <group key={tier} position={[0, tier * 1.6 + 0.8, 0]}>
                {/* Pier */}
                <mesh castShadow receiveShadow position={[-0.48, 0, 0]}>
                  <boxGeometry args={[0.38, 1.5, 0.7]} />
                  <meshStandardMaterial color={tier === 0 ? STONE : STONE_WARM} roughness={0.82} />
                </mesh>
                {/* Cornice band */}
                <mesh position={[0, 0.76, 0]} castShadow>
                  <boxGeometry args={[1.45, 0.22, 0.86]} />
                  <meshStandardMaterial color={STONE} roughness={0.78} />
                </mesh>
                {/* Recessed spandrel arch block */}
                <mesh position={[0.08, 0.45, 0]} castShadow>
                  <boxGeometry args={[0.92, 0.36, 0.56]} />
                  <meshStandardMaterial color={STONE_DARK} roughness={0.85} />
                </mesh>
              </group>
            ))}
          </group>
        )
      })}
    </group>
  )
}

/* ------- 2. Roman Capitol Temple (Dougga / Sbeitla style) ------- */
const CapitolTempleStudy: React.FC = () => {
  return (
    <group>
      {/* Hillside plaza paving */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[52, 52]} />
        <meshStandardMaterial color="#CFC3A9" roughness={0.94} />
      </mesh>
      {/* Forum flagstones */}
      <mesh position={[0, 0.04, 3.2]} receiveShadow>
        <boxGeometry args={[14, 0.1, 10]} />
        <meshStandardMaterial color={STONE} roughness={0.88} />
      </mesh>
      {/* Temple Podium */}
      <mesh position={[0, 0.75, -1.6]} castShadow receiveShadow>
        <boxGeometry args={[6.8, 1.5, 9.2]} />
        <meshStandardMaterial color={STONE_DARK} roughness={0.84} />
      </mesh>
      {/* Grand frontal staircase */}
      {[0, 1, 2, 3, 4, 5].map((s) => (
        <mesh key={s} position={[0, 0.13 + s * 0.22, 4.35 - s * 0.32]} castShadow receiveShadow>
          <boxGeometry args={[5.2, 0.22, 0.42]} />
          <meshStandardMaterial color={STONE} roughness={0.82} />
        </mesh>
      ))}
      {/* Cella walls */}
      <mesh position={[0, 3.9, -3.2]} castShadow receiveShadow>
        <boxGeometry args={[5.6, 4.8, 5.2]} />
        <meshStandardMaterial color={STONE_WARM} roughness={0.84} />
      </mesh>
      {/* Sanctuary dark portal */}
      <mesh position={[0, 3.2, -0.58]}>
        <boxGeometry args={[1.65, 3.2, 0.15]} />
        <meshStandardMaterial color="#3A2F24" roughness={0.95} />
      </mesh>
      {/* Iconic 4-column front portico */}
      {[-2.1, -0.7, 0.7, 2.1].map((x) => (
        <Column key={x} position={[x, 1.5, 2.2]} height={4.4} radius={0.28} color={STONE} />
      ))}
      {/* Side return columns */}
      <Column position={[-2.1, 1.5, 0.6]} height={4.4} radius={0.28} color={STONE} />
      <Column position={[2.1, 1.5, 0.6]} height={4.4} radius={0.28} color={STONE} />
      {/* Entablature */}
      <mesh position={[0, 6.45, -1.0]} castShadow receiveShadow>
        <boxGeometry args={[6.4, 0.85, 7.6]} />
        <meshStandardMaterial color={STONE} roughness={0.78} />
      </mesh>
      {/* Classical triangular pediment */}
      <mesh position={[0, 7.55, 2.55]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <cylinderGeometry args={[0.1, 4.4, 1.55, 4]} />
        <meshStandardMaterial color={STONE_WARM} roughness={0.8} />
      </mesh>
      {/* Adjacent fallen column fragments for authentic archaeological feel */}
      <mesh position={[5.2, 0.35, 3.6]} rotation={[0, 0.4, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.25, 0.25, 2.3, 12]} />
        <meshStandardMaterial color={STONE_DARK} roughness={0.88} />
      </mesh>
      <Column position={[-5.4, 0, 2.8]} height={2.5} radius={0.22} color={STONE_DARK} />
      <Column position={[-5.4, 0, 5.1]} height={3.1} radius={0.22} color={STONE} />
      <PalmTree position={[7.5, 0, -4.5]} scale={1.1} />
    </group>
  )
}

/* ------- 3. Coastal Ribat Fortress (Monastir / Sousse / Kelibia) ------- */
const RibatFortressStudy: React.FC = () => {
  return (
    <group>
      {/* Mediterranean sea plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.35, 0]} receiveShadow>
        <planeGeometry args={[65, 65]} />
        <meshStandardMaterial color={WATER_POOL} roughness={0.28} metalness={0.18} />
      </mesh>
      {/* Coastal stone peninsula */}
      <mesh position={[0, 0.15, 0]} receiveShadow castShadow>
        <boxGeometry args={[16, 1.0, 14]} />
        <meshStandardMaterial color={STONE_DARK} roughness={0.92} />
      </mesh>
      {/* Courtyard floor */}
      <mesh position={[0, 0.68, 0]} receiveShadow>
        <boxGeometry args={[9.4, 0.08, 9.4]} />
        <meshStandardMaterial color={SAND_LIGHT} roughness={0.9} />
      </mesh>
      {/* Four curtain walls */}
      <mesh position={[0, 2.4, -4.8]} castShadow receiveShadow>
        <boxGeometry args={[10.4, 3.6, 1.1]} />
        <meshStandardMaterial color={STONE_WARM} roughness={0.84} />
      </mesh>
      <mesh position={[0, 2.4, 4.8]} castShadow receiveShadow>
        <boxGeometry args={[10.4, 3.6, 1.1]} />
        <meshStandardMaterial color={STONE_WARM} roughness={0.84} />
      </mesh>
      <mesh position={[-4.8, 2.4, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.1, 3.6, 10.4]} />
        <meshStandardMaterial color={STONE_WARM} roughness={0.84} />
      </mesh>
      <mesh position={[4.8, 2.4, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.1, 3.6, 10.4]} />
        <meshStandardMaterial color={STONE_WARM} roughness={0.84} />
      </mesh>
      {/* Rounded corner bastions */}
      {[
        [-5, -5],
        [5, -5],
        [-5, 5],
        [5, 5],
      ].map(([x, z], idx) => (
        <mesh key={idx} position={[x, 2.6, z]} castShadow receiveShadow>
          <cylinderGeometry args={[1.15, 1.25, 4.1, 18]} />
          <meshStandardMaterial color={STONE} roughness={0.8} />
        </mesh>
      ))}
      {/* Iconic tall cylindrical Nador watchtower */}
      <group position={[3.6, 0.6, -3.6]}>
        <mesh position={[0, 4.4, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.15, 1.4, 8.8, 22]} />
          <meshStandardMaterial color={STONE} roughness={0.78} />
        </mesh>
        <mesh position={[0, 8.95, 0]} castShadow>
          <cylinderGeometry args={[1.3, 1.2, 0.55, 22]} />
          <meshStandardMaterial color={STONE_DARK} roughness={0.82} />
        </mesh>
      </group>
      {/* Crenellations along front parapet */}
      {[-3.2, -1.6, 0, 1.6, 3.2].map((x) => (
        <mesh key={x} position={[x, 4.4, 4.8]} castShadow>
          <boxGeometry args={[0.7, 0.55, 0.45]} />
          <meshStandardMaterial color={STONE} roughness={0.8} />
        </mesh>
      ))}
      {/* Fortified entrance portal */}
      <mesh position={[0, 1.85, 5.4]} castShadow>
        <boxGeometry args={[2.1, 2.4, 0.6]} />
        <meshStandardMaterial color={STONE} roughness={0.78} />
      </mesh>
      <mesh position={[0, 1.55, 5.65]}>
        <boxGeometry args={[1.05, 1.75, 0.2]} />
        <meshStandardMaterial color="#382A1E" roughness={0.95} />
      </mesh>
      {/* Small white dome inside courtyard prayer hall */}
      <mesh position={[-2.2, 3.55, -2.2]} castShadow>
        <sphereGeometry args={[1.0, 20, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={WHITEWASH} roughness={0.6} />
      </mesh>
    </group>
  )
}

/* ------- 4. Great Mosque (Kairouan style) ------- */
const GreatMosqueStudy: React.FC = () => {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[56, 56]} />
        <meshStandardMaterial color={SAND} roughness={0.96} />
      </mesh>
      {/* Outer fortified buttressed enclosure */}
      <mesh position={[0, 1.7, 0]} castShadow receiveShadow>
        <boxGeometry args={[11.6, 3.4, 16.5]} />
        <meshStandardMaterial color={STONE} roughness={0.82} />
      </mesh>
      {/* Luminous marble courtyard cutout top */}
      <mesh position={[0, 3.43, -0.7]} receiveShadow>
        <boxGeometry args={[9.4, 0.12, 8.6]} />
        <meshStandardMaterial color={MARBLE} roughness={0.45} />
      </mesh>
      {/* Hypostyle prayer hall raised roof */}
      <mesh position={[0, 3.85, 5.7]} castShadow receiveShadow>
        <boxGeometry args={[10.8, 1.25, 4.4]} />
        <meshStandardMaterial color={WHITEWASH} roughness={0.76} />
      </mesh>
      {/* Two ribbed domes flanking the central nave */}
      <mesh position={[0, 4.45, 4.35]} castShadow>
        <sphereGeometry args={[1.15, 22, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={WHITEWASH} roughness={0.6} />
      </mesh>
      <mesh position={[0, 4.45, 7.2]} castShadow>
        <sphereGeometry args={[1.05, 22, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={WHITEWASH} roughness={0.6} />
      </mesh>
      {/* Iconic three-tiered square minaret of Kairouan */}
      <group position={[0, 0, -7.2]}>
        <mesh position={[0, 3.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.2, 6.4, 3.2]} />
          <meshStandardMaterial color={STONE_WARM} roughness={0.78} />
        </mesh>
        <mesh position={[0, 7.3, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.2, 2.3, 2.2]} />
          <meshStandardMaterial color={STONE} roughness={0.76} />
        </mesh>
        <mesh position={[0, 9.0, 0]} castShadow>
          <boxGeometry args={[1.35, 1.4, 1.35]} />
          <meshStandardMaterial color={STONE} roughness={0.75} />
        </mesh>
        <mesh position={[0, 9.75, 0]} castShadow>
          <sphereGeometry args={[0.68, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={WHITEWASH} roughness={0.55} />
        </mesh>
      </group>
      {/* Side buttresses along eastern and western walls */}
      {[-6, -3.5, -1, 1.5, 4, 6.5].map((z) => (
        <React.Fragment key={z}>
          <mesh position={[-6.0, 1.5, z]} castShadow>
            <boxGeometry args={[0.55, 3.0, 0.7]} />
            <meshStandardMaterial color={STONE_DARK} roughness={0.85} />
          </mesh>
          <mesh position={[6.0, 1.5, z]} castShadow>
            <boxGeometry args={[0.55, 3.0, 0.7]} />
            <meshStandardMaterial color={STONE_DARK} roughness={0.85} />
          </mesh>
        </React.Fragment>
      ))}
      <PalmTree position={[-8.8, 0, -4]} scale={1.2} />
      <PalmTree position={[8.6, 0, 4.5]} scale={1.0} />
    </group>
  )
}

/* ------- 5. Fortified Ksar Granary (Ksar Ouled Soltane) ------- */
const KsarGranaryStudy: React.FC = () => {
  const levels = [0, 1, 2, 3]
  const wingSlots = [-4.2, -2.1, 0, 2.1, 4.2]

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[52, 52]} />
        <meshStandardMaterial color={SAND} roughness={0.96} />
      </mesh>
      {/* Stacked ghorfa vaults forming U-shaped courtyard */}
      {wingSlots.map((pos, idx) => (
        <React.Fragment key={idx}>
          {/* Back wing */}
          {levels.map((lvl) => (
            <group key={`b-${lvl}`} position={[pos, lvl * 1.28 + 0.65, -4.6]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[1.98, 1.25, 2.2]} />
                <meshStandardMaterial color={lvl % 2 === 0 ? '#C99862' : '#D4A872'} roughness={0.88} />
              </mesh>
              <mesh position={[0, 0.62, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.98, 0.98, 2.22, 16, 1, false, 0, Math.PI]} />
                <meshStandardMaterial color="#D9AE79" roughness={0.88} />
              </mesh>
              <mesh position={[0, -0.1, 1.12]}>
                <boxGeometry args={[0.62, 0.8, 0.08]} />
                <meshStandardMaterial color="#4B3420" roughness={0.96} />
              </mesh>
            </group>
          ))}
          {/* Left wing */}
          {levels.slice(0, idx === 4 ? 2 : 3).map((lvl) => (
            <group key={`l-${lvl}`} position={[-5.6, lvl * 1.28 + 0.65, pos]} rotation={[0, Math.PI / 2, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[1.98, 1.25, 2.0]} />
                <meshStandardMaterial color="#C6945D" roughness={0.9} />
              </mesh>
              <mesh position={[0, 0.62, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.96, 0.96, 2.02, 14, 1, false, 0, Math.PI]} />
                <meshStandardMaterial color="#D4A66F" roughness={0.9} />
              </mesh>
              <mesh position={[0, -0.1, 1.02]}>
                <boxGeometry args={[0.58, 0.78, 0.08]} />
                <meshStandardMaterial color="#4B3420" roughness={0.96} />
              </mesh>
            </group>
          ))}
          {/* Right wing */}
          {levels.slice(0, idx === 4 ? 2 : 3).map((lvl) => (
            <group key={`r-${lvl}`} position={[5.6, lvl * 1.28 + 0.65, pos]} rotation={[0, -Math.PI / 2, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[1.98, 1.25, 2.0]} />
                <meshStandardMaterial color="#C99862" roughness={0.9} />
              </mesh>
              <mesh position={[0, 0.62, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.96, 0.96, 2.02, 14, 1, false, 0, Math.PI]} />
                <meshStandardMaterial color="#D9AE79" roughness={0.9} />
              </mesh>
              <mesh position={[0, -0.1, 1.02]}>
                <boxGeometry args={[0.58, 0.78, 0.08]} />
                <meshStandardMaterial color="#4B3420" roughness={0.96} />
              </mesh>
            </group>
          ))}
        </React.Fragment>
      ))}
      <PalmTree position={[0, 0, 1.2]} scale={0.95} />
    </group>
  )
}

/* ------- 6. Troglodyte Sunken Courtyard (Matmata) ------- */
const TroglodyteStudy: React.FC = () => {
  const doorways = [0, 1, 2, 3, 4, 5].map((i) => (i * Math.PI * 2) / 6)
  return (
    <group>
      {/* Surrounding earth rim plateau */}
      <mesh position={[0, 1.4, 0]} receiveShadow>
        <cylinderGeometry args={[16, 18, 2.8, 36, 1, false]} />
        <meshStandardMaterial color="#C99A6B" roughness={0.95} />
      </mesh>
      {/* Sunken courtyard cut */}
      <mesh position={[0, 1.45, 0]}>
        <cylinderGeometry args={[4.4, 4.1, 2.82, 32]} />
        <meshStandardMaterial color="#9E7147" roughness={0.96} />
      </mesh>
      {/* Bright inner courtyard floor slightly above dark pit illusion */}
      <mesh position={[0, 2.87, 0]} receiveShadow>
        <ringGeometry args={[4.1, 16, 40]} />
        <meshStandardMaterial color="#D7AE80" roughness={0.95} side={2} />
      </mesh>
      {/* Whitewashed rim accent + arched cave entries around the sunken pit */}
      {doorways.map((ang, i) => (
        <group
          key={i}
          position={[Math.cos(ang) * 4.2, 1.4, Math.sin(ang) * 4.2]}
          rotation={[0, -ang + Math.PI / 2, 0]}
        >
          <mesh position={[0, 0.85, 0]} castShadow>
            <boxGeometry args={[1.55, 1.65, 0.35]} />
            <meshStandardMaterial color={WHITEWASH} roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.65, 0.16]}>
            <boxGeometry args={[0.72, 1.2, 0.12]} />
            <meshStandardMaterial color="#3B291B" roughness={0.95} />
          </mesh>
        </group>
      ))}
      {/* Inner courtyard parapet showing stepped access */}
      <mesh position={[0, 2.95, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.25, 4.75, 40]} />
        <meshStandardMaterial color={WHITEWASH} roughness={0.88} />
      </mesh>
      <PalmTree position={[-6.8, 2.8, -5.2]} scale={1.15} />
    </group>
  )
}

/* ------- 7. Desert Oasis (Douz / Chebika / Ksar Ghilane) ------- */
const DesertOasisStudy: React.FC = () => {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[62, 62]} />
        <meshStandardMaterial color="#E6C58E" roughness={0.96} />
      </mesh>
      {/* Sculpted golden dunes */}
      <mesh position={[-5.5, 0.2, -5.5]} scale={[1.8, 0.65, 1.2]} receiveShadow castShadow>
        <sphereGeometry args={[5.5, 28, 18]} />
        <meshStandardMaterial color="#DFB878" roughness={0.95} />
      </mesh>
      <mesh position={[6.2, 0.1, -3.5]} scale={[1.5, 0.52, 1.4]} receiveShadow castShadow>
        <sphereGeometry args={[4.8, 28, 18]} />
        <meshStandardMaterial color="#ECCB94" roughness={0.95} />
      </mesh>
      {/* Emerald oasis spring pool */}
      <mesh position={[0, 0.04, 1.5]} scale={[1.35, 1, 0.92]} receiveShadow>
        <cylinderGeometry args={[3.1, 3.1, 0.08, 36]} />
        <meshStandardMaterial color="#1F8A7B" roughness={0.2} metalness={0.2} />
      </mesh>
      {/* Surrounding palm ring */}
      {[
        [-3.8, 2.2, 1.05],
        [-2.8, -1.3, 1.2],
        [1.2, -1.8, 1.0],
        [3.6, 0.8, 1.15],
        [3.1, 3.4, 0.92],
        [-1.8, 4.1, 0.95],
      ].map(([x, z, s], i) => (
        <PalmTree key={i} position={[x, 0, z]} scale={s} />
      ))}
    </group>
  )
}

/* ------- 8. Medina Courtyard (Tunis / Tozeur / Sousse) ------- */
const MedinaCourtyardStudy: React.FC = () => {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color={MARBLE} roughness={0.7} />
      </mesh>
      {/* Back arched wall with Sidi Bou Saïd blue door */}
      <mesh position={[0, 2.5, -5.2]} castShadow receiveShadow>
        <boxGeometry args={[10.4, 5.0, 0.9]} />
        <meshStandardMaterial color={WHITEWASH} roughness={0.78} />
      </mesh>
      <mesh position={[0, 1.45, -4.72]}>
        <boxGeometry args={[1.65, 2.9, 0.14]} />
        <meshStandardMaterial color={MED_BLUE} roughness={0.55} />
      </mesh>
      {/* Side courtyard walls */}
      <mesh position={[-5.2, 2.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.9, 5.0, 10.4]} />
        <meshStandardMaterial color={WHITEWASH} roughness={0.78} />
      </mesh>
      <mesh position={[5.2, 2.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.9, 5.0, 10.4]} />
        <meshStandardMaterial color={WHITEWASH} roughness={0.78} />
      </mesh>
      {/* Terracotta eaves */}
      <mesh position={[0, 5.15, -4.7]} castShadow>
        <boxGeometry args={[10.8, 0.4, 1.8]} />
        <meshStandardMaterial color={TERRACOTTA} roughness={0.75} />
      </mesh>
      {/* Central octagonal marble fountain */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.35, 1.15, 0.9, 8]} />
        <meshStandardMaterial color={MARBLE} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.92, 0]}>
        <cylinderGeometry args={[1.08, 1.08, 0.08, 8]} />
        <meshStandardMaterial color={WATER_POOL} roughness={0.18} metalness={0.25} />
      </mesh>
      {/* Corner columns */}
      {[-3.4, -1.7, 1.7, 3.4].map((x) => (
        <Column key={x} position={[x, 0, -3.5]} height={3.5} radius={0.18} color={MED_BLUE} />
      ))}
    </group>
  )
}

/* ------- 9. Zaghouan Water Temple (Nymphaeum) ------- */
const AqueductNymphaeumStudy: React.FC = () => {
  const pillars = Array.from({ length: 9 }).map((_, i) => Math.PI * 0.12 + (i / 8) * Math.PI * 0.76)
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[56, 56]} />
        <meshStandardMaterial color="#BFA988" roughness={0.95} />
      </mesh>
      {/* Semicircular spring basin */}
      <mesh position={[0, 0.2, 0.5]} receiveShadow>
        <cylinderGeometry args={[4.4, 4.4, 0.4, 32, 1, false, 0, Math.PI]} />
        <meshStandardMaterial color={WATER_POOL} roughness={0.2} metalness={0.22} />
      </mesh>
      {/* Curved colonnade */}
      {pillars.map((ang, i) => (
        <Column
          key={i}
          position={[Math.cos(ang) * 5.2, 0, -Math.sin(ang) * 5.2]}
          height={4.1}
          radius={0.22}
          color={STONE}
        />
      ))}
      {/* Central elevated sanctuary cella */}
      <mesh position={[0, 2.7, -5.8]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 5.4, 2.4]} />
        <meshStandardMaterial color={STONE_WARM} roughness={0.82} />
      </mesh>
      {/* Aqueduct departing arches to the right */}
      {[6.2, 8.6, 11.0].map((x) => (
        <group key={x} position={[x, 0, -1.6]}>
          <mesh position={[0, 1.9, 0]} castShadow>
            <boxGeometry args={[0.9, 3.8, 0.9]} />
            <meshStandardMaterial color={STONE} roughness={0.82} />
          </mesh>
          <mesh position={[1.2, 3.8, 0]} castShadow>
            <boxGeometry args={[2.5, 0.75, 0.95]} />
            <meshStandardMaterial color={STONE_WARM} roughness={0.82} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/* ------- 10. Punic Circular Cothon Harbor (Carthage) ------- */
const PunicHarborStudy: React.FC = () => {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
        <planeGeometry args={[62, 62]} />
        <meshStandardMaterial color={SAND} roughness={0.94} />
      </mesh>
      {/* Circular naval harbor water basin */}
      <mesh position={[0, 0.02, -1.5]} receiveShadow>
        <cylinderGeometry args={[6.2, 6.2, 0.08, 48]} />
        <meshStandardMaterial color={WATER_POOL} roughness={0.22} metalness={0.2} />
      </mesh>
      {/* Central Admiralty island */}
      <mesh position={[0, 0.35, -1.5]} castShadow receiveShadow>
        <cylinderGeometry args={[2.2, 2.4, 0.7, 32]} />
        <meshStandardMaterial color={STONE} roughness={0.86} />
      </mesh>
      {/* Admiralty command building */}
      <mesh position={[0, 1.25, -1.5]} castShadow>
        <boxGeometry args={[2.3, 1.15, 1.6]} />
        <meshStandardMaterial color={WHITEWASH} roughness={0.78} />
      </mesh>
      {/* Connecting rectangular commercial harbor */}
      <mesh position={[0, 0.02, 7.2]} receiveShadow>
        <boxGeometry args={[7.2, 0.08, 6.4]} />
        <meshStandardMaterial color={MED_BLUE} roughness={0.25} metalness={0.2} />
      </mesh>
      {/* Channel linking the two basins */}
      <mesh position={[0, 0.03, 3.8]} receiveShadow>
        <boxGeometry args={[2.0, 0.08, 3.0]} />
        <meshStandardMaterial color={WATER_POOL} roughness={0.22} />
      </mesh>
      {/* Ship-shed radial stubs around circular quay */}
      {Array.from({ length: 14 }).map((_, i) => {
        const ang = (i / 14) * Math.PI * 1.65 - Math.PI * 0.32
        return (
          <mesh
            key={i}
            position={[Math.cos(ang) * 6.55, 0.45, Math.sin(ang) * 6.55 - 1.5]}
            rotation={[0, -ang, 0]}
            castShadow
          >
            <boxGeometry args={[1.3, 0.85, 0.8]} />
            <meshStandardMaterial color={STONE_DARK} roughness={0.86} />
          </mesh>
        )
      })}
    </group>
  )
}

/* ------- 11. Antonine Baths Complex ------- */
const BathsComplexStudy: React.FC = () => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.35, 6]} receiveShadow>
      <planeGeometry args={[62, 34]} />
      <meshStandardMaterial color={WATER_POOL} roughness={0.25} metalness={0.18} />
    </mesh>
    <mesh position={[0, 0.1, -3]} receiveShadow>
      <boxGeometry args={[22, 0.7, 14]} />
      <meshStandardMaterial color={STONE} roughness={0.9} />
    </mesh>
    {/* Re-erected iconic monolithic granite column */}
    <Column position={[0, 0.45, -1]} height={6.2} radius={0.34} color={STONE_WARM} />
    {/* Symmetrical basement vaults */}
    {[-6, -3, 3, 6].map((x) => (
      <mesh key={x} position={[x, 1.35, -4.2]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 1.85, 4.4]} />
        <meshStandardMaterial color={STONE_DARK} roughness={0.88} />
      </mesh>
    ))}
    {/* Palaestra reflecting pools */}
    <mesh position={[-5.2, 0.48, 0.8]}>
      <boxGeometry args={[4.4, 0.12, 2.2]} />
      <meshStandardMaterial color="#3FA0C7" roughness={0.18} metalness={0.2} />
    </mesh>
    <mesh position={[5.2, 0.48, 0.8]}>
      <boxGeometry args={[4.4, 0.12, 2.2]} />
      <meshStandardMaterial color="#3FA0C7" roughness={0.18} metalness={0.2} />
    </mesh>
  </group>
)

/* ------- 12. Salt Flat & Canyon (Chott el Jerid / Midès) ------- */
const CanyonSaltflatStudy: React.FC = () => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
      <planeGeometry args={[64, 64]} />
      <meshStandardMaterial color="#F2ECE9" roughness={0.35} metalness={0.12} />
    </mesh>
    {/* Distant flanking desert ridges */}
    {[-9, -4, 1, 6, 10].map((x, i) => (
      <mesh key={x} position={[x, 1.3 + (i % 2) * 0.7, -8.5]} scale={[2.1, 1.0, 1.2]} castShadow receiveShadow>
        <coneGeometry args={[2.6, 3.2, 6]} />
        <meshStandardMaterial color={i % 2 === 0 ? '#C79263' : '#B57B4D'} roughness={0.94} />
      </mesh>
    ))}
    {/* Causeway road ribbon crossing salt basin */}
    <mesh position={[0, 0.08, 1.5]} receiveShadow>
      <boxGeometry args={[28, 0.14, 1.5]} />
      <meshStandardMaterial color="#7B756D" roughness={0.92} />
    </mesh>
  </group>
)

const CameraRig: React.FC<{ resetSignal: number; targetPos: [number, number, number] }> = ({
  resetSignal,
  targetPos,
}) => {
  const controlsRef = useRef<OrbitControlsImpl>(null)
  const { camera } = useThree()
  const needsReset = useRef(false)

  useEffect(() => {
    if (resetSignal > 0) {
      needsReset.current = true
    }
  }, [resetSignal])

  useFrame(() => {
    if (needsReset.current && controlsRef.current) {
      camera.position.lerp({ x: targetPos[0], y: targetPos[1], z: targetPos[2] } as never, 0.1)
      controlsRef.current.target.lerp({ x: 0, y: 1.5, z: 0 } as never, 0.1)
      controlsRef.current.update()
      if (camera.position.distanceTo({ x: targetPos[0], y: targetPos[1], z: targetPos[2] } as never) < 0.15) {
        needsReset.current = false
      }
    }
  })

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.06}
      minDistance={5}
      maxDistance={32}
      maxPolarAngle={Math.PI / 2 - 0.04}
      target={[0, 1.5, 0]}
    />
  )
}

export const EducationalScene3D: React.FC<SceneProps> = ({ type, resetSignal }) => {
  const initialCam: [number, number, number] =
    type === 'amphitheatre'
      ? [14, 9.5, 14]
      : type === 'great-mosque'
      ? [14, 11, -13]
      : type === 'troglodyte'
      ? [11, 12, 11]
      : type === 'desert-oasis'
      ? [11, 7.5, 12]
      : [12, 8.5, 13]

  const renderStudy = () => {
    switch (type) {
      case 'amphitheatre':
        return <AmphitheatreStudy />
      case 'capitol-temple':
        return <CapitolTempleStudy />
      case 'ribat-fortress':
        return <RibatFortressStudy />
      case 'great-mosque':
        return <GreatMosqueStudy />
      case 'ksar-granary':
        return <KsarGranaryStudy />
      case 'troglodyte':
        return <TroglodyteStudy />
      case 'desert-oasis':
        return <DesertOasisStudy />
      case 'medina-courtyard':
        return <MedinaCourtyardStudy />
      case 'aqueduct-nymphaeum':
        return <AqueductNymphaeumStudy />
      case 'punic-harbor':
        return <PunicHarborStudy />
      case 'baths-complex':
        return <BathsComplexStudy />
      case 'canyon-saltflat':
        return <CanyonSaltflatStudy />
      default:
        return <CapitolTempleStudy />
    }
  }

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: initialCam, fov: 42, near: 0.2, far: 150 }}
      className="w-full h-full"
    >
      <color attach="background" args={['#DCE8F4']} />
      <fog attach="fog" args={['#DCE8F4', 28, 62]} />
      <Sky sunPosition={[100, 42, 60]} turbidity={4} rayleigh={0.85} />
      <ambientLight intensity={0.58} color="#FFF8EC" />
      <hemisphereLight args={['#B8D6F0', '#C9A878', 0.45]} />
      <directionalLight
        position={[16, 22, 14]}
        intensity={1.55}
        color="#FFF5E0"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
      />
      {renderStudy()}
      <ContactShadows position={[0, 0.01, 0]} opacity={0.28} scale={30} blur={2.4} far={12} />
      <CameraRig resetSignal={resetSignal} targetPos={initialCam} />
    </Canvas>
  )
}
