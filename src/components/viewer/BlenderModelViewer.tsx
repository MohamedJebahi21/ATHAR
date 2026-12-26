import React, { Suspense, useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Center, ContactShadows, Environment, OrbitControls, useGLTF } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import type { BlenderModelMeta } from '../../data/blenderModels'

interface Props {
  model: BlenderModelMeta
  resetSignal: number
  autoRotate?: boolean
}

const LoadedGLB: React.FC<{ url: string }> = ({ url }) => {
  const gltf = useGLTF(url)
  return (
    <Center top>
      <primitive object={gltf.scene.clone(true)} castShadow receiveShadow />
    </Center>
  )
}

const CameraController: React.FC<{
  cameraPos: [number, number, number]
  target: [number, number, number]
  resetSignal: number
  autoRotate: boolean
}> = ({ cameraPos, target, resetSignal, autoRotate }) => {
  const controlsRef = useRef<OrbitControlsImpl>(null)
  const { camera } = useThree()
  const resetting = useRef(false)

  useEffect(() => {
    camera.position.set(...cameraPos)
    if (controlsRef.current) {
      controlsRef.current.target.set(...target)
      controlsRef.current.update()
    }
    resetting.current = false
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cameraPos[0], cameraPos[1], cameraPos[2], target[0], target[1], target[2]])

  useEffect(() => {
    if (resetSignal > 0) resetting.current = true
  }, [resetSignal])

  useFrame(() => {
    if (resetting.current && controlsRef.current) {
      const dest = { x: cameraPos[0], y: cameraPos[1], z: cameraPos[2] }
      const tgt = { x: target[0], y: target[1], z: target[2] }
      camera.position.lerp(dest as never, 0.12)
      controlsRef.current.target.lerp(tgt as never, 0.12)
      controlsRef.current.update()
      if (camera.position.distanceTo(dest as never) < 0.15) {
        resetting.current = false
      }
    }
  })

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.06}
      autoRotate={autoRotate}
      autoRotateSpeed={0.65}
      minDistance={5}
      maxDistance={38}
      maxPolarAngle={Math.PI / 2 - 0.04}
      target={target}
    />
  )
}

export const BlenderModelViewer: React.FC<Props> = ({ model, resetSignal, autoRotate = false }) => {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: model.cameraPos, fov: 38, near: 0.2, far: 150 }}
      className="w-full h-full"
    >
      <color attach="background" args={['#D5E1EC']} />
      <fog attach="fog" args={['#D5E1EC', 30, 75]} />
      <ambientLight intensity={0.48} color="#FFF8EB" />
      <hemisphereLight args={['#CBE0F5', '#C2A072', 0.55]} />
      <directionalLight
        position={[16, 22, 16]}
        intensity={1.9}
        color="#FFF3DB"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-12, 10, -10]} intensity={0.55} color="#A6CCF0" />
      <Suspense fallback={null}>
        <LoadedGLB url={model.url} />
        <Environment preset="sunset" environmentIntensity={0.45} />
      </Suspense>
      <ContactShadows position={[0, 0.01, 0]} opacity={0.34} scale={34} blur={2.4} far={12} />
      <CameraController
        cameraPos={model.cameraPos}
        target={model.target}
        resetSignal={resetSignal}
        autoRotate={autoRotate}
      />
    </Canvas>
  )
}
