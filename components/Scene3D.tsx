'use client'

import { useRef, useMemo, useEffect, useCallback } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { useLightingStore } from '@/store/useLightingStore'
import { MODIFIERS, kelvinToHex } from '@/lib/modifiers'
import { StudioLight, ModelConfig } from '@/lib/types'

// --- Light map textures for non-circular modifiers ---

const lightMapCache = new Map<string, THREE.CanvasTexture>()

function getLightMap(shape: 'strip' | 'square'): THREE.CanvasTexture {
  if (lightMapCache.has(shape)) return lightMapCache.get(shape)!

  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!

  ctx.fillStyle = 'black'
  ctx.fillRect(0, 0, size, size)

  if (shape === 'strip') {
    // Narrow vertical strip with soft horizontal falloff
    const grad = ctx.createLinearGradient(0, 0, size, 0)
    grad.addColorStop(0, 'black')
    grad.addColorStop(0.3, '#999')
    grad.addColorStop(0.4, 'white')
    grad.addColorStop(0.6, 'white')
    grad.addColorStop(0.7, '#999')
    grad.addColorStop(1, 'black')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, size, size)
  } else {
    // Soft-edged square
    const margin = size * 0.1
    const w = size - margin * 2
    ctx.fillStyle = 'white'
    ctx.beginPath()
    const r = size * 0.06
    ctx.moveTo(margin + r, margin)
    ctx.lineTo(margin + w - r, margin)
    ctx.quadraticCurveTo(margin + w, margin, margin + w, margin + r)
    ctx.lineTo(margin + w, margin + w - r)
    ctx.quadraticCurveTo(margin + w, margin + w, margin + w - r, margin + w)
    ctx.lineTo(margin + r, margin + w)
    ctx.quadraticCurveTo(margin, margin + w, margin, margin + w - r)
    ctx.lineTo(margin, margin + r)
    ctx.quadraticCurveTo(margin, margin, margin + r, margin)
    ctx.closePath()
    ctx.fill()
    // Soft edge blur via radial gradient overlay
    const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.25, size / 2, size / 2, size * 0.52)
    grad.addColorStop(0, 'rgba(255,255,255,0)')
    grad.addColorStop(0.7, 'rgba(0,0,0,0)')
    grad.addColorStop(1, 'rgba(0,0,0,0.8)')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, size, size)
  }

  const texture = new THREE.CanvasTexture(canvas)
  lightMapCache.set(shape, texture)
  return texture
}

// --- Grid effect ---

function getGridModifiedProps(
  mod: (typeof MODIFIERS)[keyof typeof MODIFIERS],
  gridAttached: boolean,
  gridDegrees: number
) {
  if (!gridAttached) return { angle: mod.angle, penumbra: mod.penumbra, intensityMult: mod.intensityMult }
  const gridRad = (gridDegrees * Math.PI) / 180
  return {
    angle: Math.min(mod.angle, gridRad),
    penumbra: Math.min(mod.penumbra, 0.3),
    intensityMult: mod.intensityMult * 0.9,
  }
}

// --- Head Model ---

function Head({ config }: { config: ModelConfig }) {
  const skinMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(config.skinTone),
        roughness: 0.55,
        metalness: 0,
        clearcoat: 0.08,
        clearcoatRoughness: 0.4,
        sheen: 0.25,
        sheenRoughness: 0.6,
        sheenColor: new THREE.Color(config.skinTone).offsetHSL(0, 0.1, 0.1),
      }),
    [config.skinTone]
  )

  const eyeMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(config.eyeColor),
        roughness: 0.2,
        metalness: 0,
        clearcoat: 0.8,
        clearcoatRoughness: 0.1,
      }),
    [config.eyeColor]
  )

  const socketMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(config.skinTone).offsetHSL(0, 0, -0.15),
        roughness: 0.6,
        metalness: 0,
      }),
    [config.skinTone]
  )

  return (
    <group>
      <mesh material={skinMat} castShadow receiveShadow>
        <sphereGeometry args={[0.85, 64, 64]} />
      </mesh>
      <mesh position={[0, -0.05, 0.75]} material={skinMat} castShadow>
        <sphereGeometry args={[0.15, 32, 32]} />
      </mesh>
      {/* Eye sockets */}
      <mesh position={[0.28, 0.15, 0.64]} material={socketMat}>
        <sphereGeometry args={[0.14, 32, 32]} />
      </mesh>
      <mesh position={[-0.28, 0.15, 0.64]} material={socketMat}>
        <sphereGeometry args={[0.14, 32, 32]} />
      </mesh>
      {/* Eyes */}
      <mesh position={[0.28, 0.15, 0.72]} material={eyeMat} castShadow>
        <sphereGeometry args={[0.1, 32, 32]} />
      </mesh>
      <mesh position={[-0.28, 0.15, 0.72]} material={eyeMat} castShadow>
        <sphereGeometry args={[0.1, 32, 32]} />
      </mesh>
      {/* Ears */}
      {config.showEars && (
        <>
          <mesh position={[0.82, 0.05, -0.05]} material={skinMat} castShadow scale={[0.22, 0.45, 0.35]}>
            <sphereGeometry args={[0.3, 32, 32]} />
          </mesh>
          <mesh position={[-0.82, 0.05, -0.05]} material={skinMat} castShadow scale={[0.22, 0.45, 0.35]}>
            <sphereGeometry args={[0.3, 32, 32]} />
          </mesh>
        </>
      )}
      {/* Neck */}
      <mesh position={[0, -0.95, -0.05]} material={skinMat} castShadow>
        <cylinderGeometry args={[0.28, 0.32, 0.6, 32]} />
      </mesh>
      {/* Shoulders */}
      <mesh position={[0, -1.4, -0.1]} material={skinMat} receiveShadow castShadow>
        <boxGeometry args={[1.8, 0.5, 0.7]} />
      </mesh>
    </group>
  )
}

// --- Light Component ---

function StudioLightComponent({ light }: { light: StudioLight }) {
  const ref = useRef<THREE.SpotLight>(null)
  const mod = MODIFIERS[light.modifier]

  const angleRad = (light.angle * Math.PI) / 180
  const featherRad = (light.feather * Math.PI) / 180
  const totalAngle = angleRad + featherRad

  const x = Math.sin(totalAngle) * light.distance
  const z = Math.cos(totalAngle) * light.distance
  const y = light.height

  const lightColor = useMemo(() => {
    if (light.color !== '#ffffff') return light.color
    return kelvinToHex(light.colorTemp)
  }, [light.color, light.colorTemp])

  const gridProps = getGridModifiedProps(mod, light.gridAttached, light.gridDegrees)
  const intensity = (light.intensity / 100) * gridProps.intensityMult * 15

  const lightMap = useMemo(() => {
    if (mod.lightMap) return getLightMap(mod.lightMap)
    return null
  }, [mod.lightMap])

  // Always call hooks before conditional returns
  useEffect(() => {
    if (ref.current) {
      ref.current.target.position.set(0, -0.2, 0)
      ref.current.target.updateMatrixWorld()
    }
  }, [x, y, z])

  if (!light.enabled) return null

  if (mod.isPointLight) {
    return (
      <pointLight
        position={[x, y, z]}
        color={lightColor}
        intensity={intensity}
        decay={mod.decay}
        distance={light.distance * 5}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
    )
  }

  return (
    <spotLight
      ref={ref}
      position={[x, y, z]}
      color={lightColor}
      intensity={intensity}
      angle={gridProps.angle}
      penumbra={gridProps.penumbra}
      decay={mod.decay}
      distance={light.distance * 5}
      castShadow
      shadow-mapSize-width={1024}
      shadow-mapSize-height={1024}
      shadow-bias={-0.001}
      map={lightMap}
    />
  )
}

function Lights() {
  const lights = useLightingStore((s) => s.lights)
  const ambientIntensity = useLightingStore((s) => s.ambientIntensity)
  return (
    <>
      <ambientLight intensity={ambientIntensity} />
      {lights.map((light) => (
        <StudioLightComponent key={light.id} light={light} />
      ))}
    </>
  )
}

// --- Environment ---

function Studio() {
  const backgroundColor = useLightingStore((s) => s.backgroundColor)
  const subjectDistance = useLightingStore((s) => s.subjectDistance)

  return (
    <>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.7, -subjectDistance / 2]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color={backgroundColor} roughness={0.8} />
      </mesh>
      {/* Back wall — moves based on subject distance */}
      <mesh position={[0, 2, -3 - subjectDistance]} receiveShadow>
        <planeGeometry args={[20, 12]} />
        <meshStandardMaterial color={backgroundColor} roughness={0.9} />
      </mesh>
    </>
  )
}

// --- Camera ---

function CameraRig() {
  const ref = useRef<any>(null)
  useFrame(() => ref.current?.update())
  return (
    <OrbitControls
      ref={ref}
      makeDefault
      minDistance={2}
      maxDistance={10}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 1.5}
      target={[0, 0, 0]}
      enableDamping
      dampingFactor={0.05}
    />
  )
}

// --- Export helper ---

export function exportCanvasAsPNG() {
  const canvas = document.querySelector('canvas')
  if (!canvas) return
  const link = document.createElement('a')
  link.download = 'lighting-studio.png'
  link.href = canvas.toDataURL('image/png')
  link.click()
}

// --- Main ---

export default function Scene3D() {
  const modelConfig = useLightingStore((s) => s.modelConfig)
  return (
    <div className="w-full h-full">
      <Canvas
        shadows
        camera={{ position: [0, 0.5, 4], fov: 50 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
          preserveDrawingBuffer: true,
        }}
      >
        <color attach="background" args={['#0a0a0f']} />
        <fog attach="fog" args={['#0a0a0f', 10, 25]} />
        <Lights />
        <Head config={modelConfig} />
        <Studio />
        <CameraRig />
      </Canvas>
    </div>
  )
}
