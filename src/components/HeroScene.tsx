import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls, ContactShadows, Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import { ErrorBoundary } from './ErrorBoundary'

export type HeroMode = 'architecture' | 'constellation' | 'wireframe'

interface SculptureProps {
  mode: HeroMode
}

function KineticSculpture({ mode }: SculptureProps) {
  const groupRef = useRef<THREE.Group>(null)
  const ringARef = useRef<THREE.Mesh>(null)
  const ringBRef = useRef<THREE.Mesh>(null)
  const cubesRef = useRef<THREE.InstancedMesh>(null)

  const count = 42
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const targets = useMemo(() => {
    const arch: THREE.Vector3[] = []
    const constellation: THREE.Vector3[] = []
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))

    for (let i = 0; i < count; i++) {
      // Modular stepped architectural cluster
      const layer = Math.floor(i / 7) - 2.5
      const slot = i % 7
      const angle = (slot / 7) * Math.PI * 2 + layer * 0.45
      const radius = 1.65 + (slot % 2) * 0.35
      arch.push(new THREE.Vector3(Math.cos(angle) * radius, layer * 0.42, Math.sin(angle) * radius))

      // Fibonacci sphere constellation
      const y = 1 - (i / (count - 1)) * 2
      const r = Math.sqrt(Math.max(0, 1 - y * y))
      const theta = goldenAngle * i
      const spread = 2.45 + (i % 3) * 0.22
      constellation.push(new THREE.Vector3(Math.cos(theta) * r * spread, y * spread * 0.85, Math.sin(theta) * r * spread))
    }

    return { arch, constellation }
  }, [])

  const currentPositions = useMemo(
    () => targets.arch.map((v) => v.clone()),
    [targets],
  )

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime()

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16
      const targetX = state.pointer.y * 0.18
      const targetZ = -state.pointer.x * 0.12
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.04)
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetZ, 0.04)
    }

    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.24
      ringARef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.08
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.18
      ringBRef.current.rotation.y = Math.PI / 4 + Math.cos(t * 0.35) * 0.08
    }

    if (cubesRef.current) {
      const destSet = mode === 'constellation' ? targets.constellation : targets.arch
      for (let i = 0; i < count; i++) {
        const cur = currentPositions[i]
        const dest = destSet[i]
        cur.lerp(dest, Math.min(1, delta * 3.2))

        const bob = Math.sin(t * 1.1 + i * 0.5) * 0.06
        dummy.position.set(cur.x, cur.y + bob, cur.z)
        dummy.rotation.set(t * 0.3 + i * 0.2, t * 0.4 + i * 0.1, 0)
        const s = mode === 'constellation' ? 0.12 : i % 3 === 0 ? 0.22 : 0.15
        dummy.scale.set(s, s, s)
        dummy.updateMatrix()
        cubesRef.current.setMatrixAt(i, dummy.matrix)
      }
      cubesRef.current.instanceMatrix.needsUpdate = true
    }
  })

  const isWireframe = mode === 'wireframe'

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.35}>
        {/* Primary obsidian core */}
        <mesh castShadow receiveShadow>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial
            color={isWireframe ? '#d97736' : '#18181d'}
            metalness={0.88}
            roughness={0.22}
            wireframe={isWireframe}
          />
        </mesh>

        {/* Precision copper geodesic frame */}
        <mesh scale={1.12}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial
            color="#d97736"
            metalness={0.9}
            roughness={0.28}
            wireframe
            transparent
            opacity={isWireframe ? 0.85 : 0.42}
          />
        </mesh>

        {/* Inner machined octahedron */}
        <mesh scale={0.58}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#e8914f"
            metalness={0.95}
            roughness={0.18}
            emissive="#8a3f12"
            emissiveIntensity={0.25}
          />
        </mesh>
      </Float>

      {/* Dual machined orbital rings */}
      <mesh ref={ringARef}>
        <torusGeometry args={[2.35, 0.016, 16, 120]} />
        <meshStandardMaterial color="#d97736" metalness={0.92} roughness={0.24} />
      </mesh>
      <mesh ref={ringBRef}>
        <torusGeometry args={[2.75, 0.01, 16, 120]} />
        <meshStandardMaterial color="#71717a" metalness={0.85} roughness={0.35} transparent opacity={0.55} />
      </mesh>

      {/* Instanced modular satellite nodes */}
      <instancedMesh ref={cubesRef} args={[undefined, undefined, count]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color={isWireframe ? '#e8914f' : '#27272e'}
          metalness={0.82}
          roughness={0.26}
          wireframe={isWireframe}
        />
      </instancedMesh>
    </group>
  )
}

export function HeroScene({ mode }: { mode: HeroMode }) {
  return (
    <ErrorBoundary
      fallback={
        <div className="flex h-full w-full items-center justify-center rounded-2xl border border-white/10 bg-[#111114] p-8 text-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#d97736]">3D Viewport</p>
            <p className="mt-2 text-sm text-zinc-400">Interactive WebGL canvas ready in supported browsers.</p>
          </div>
        </div>
      }
    >
      <div className="relative h-full w-full cursor-grab active:cursor-grabbing">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0.6, 6.4], fov: 42 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.45} color="#f5f4ef" />
          <directionalLight position={[6, 8, 6]} intensity={2.2} color="#fff7ed" />
          <directionalLight position={[-6, -4, -5]} intensity={1.1} color="#d97736" />
          <pointLight position={[0, 3, 4]} intensity={1.4} color="#e8914f" distance={14} />

          {/* Procedural studio lighting: no external HDRI fetch, renders once. */}
          <Environment resolution={256} frames={1}>
            {/* Warm ivory overhead key */}
            <Lightformer form="rect" intensity={3.2} color="#fdf6ea" position={[0, 6, 1]} rotation={[Math.PI / 2, 0, 0]} scale={[9, 5, 1]} />
            {/* Warm copper side rim */}
            <Lightformer form="rect" intensity={2.6} color="#d97736" position={[6, 1, -2]} rotation={[0, -Math.PI / 2.4, 0]} scale={[4, 7, 1]} />
            {/* Cool subtle fill */}
            <Lightformer form="rect" intensity={1.1} color="#8c96a5" position={[-6, -1, 3]} rotation={[0, Math.PI / 2.6, 0]} scale={[5, 5, 1]} />
            {/* Soft front strip for crisp edge highlights */}
            <Lightformer form="ring" intensity={1.4} color="#e4e0d5" position={[0, 0, 7]} scale={3} />
          </Environment>

          <KineticSculpture mode={mode} />

          <ContactShadows
            position={[0, -2.55, 0]}
            opacity={0.35}
            scale={10}
            blur={2.4}
            far={4.5}
            color="#000000"
          />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            rotateSpeed={0.65}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={(3 * Math.PI) / 4}
          />
        </Canvas>
      </div>
    </ErrorBoundary>
  )
}
