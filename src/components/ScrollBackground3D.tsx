import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { ErrorBoundary } from './ErrorBoundary'

function ScrollField() {
  const groupRef = useRef<THREE.Group>(null)
  const shardsRef = useRef<THREE.InstancedMesh>(null)
  const pointsRef = useRef<THREE.Points>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)

  const scrollProgress = useRef(0)
  const smoothScroll = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      scrollProgress.current = Math.min(1, Math.max(0, window.scrollY / maxScroll))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const shardCount = 56
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const shardData = useMemo(() => {
    const arr = []
    for (let i = 0; i < shardCount; i++) {
      const angle = i * 2.3999632 // golden angle
      const radius = 5.5 + (i % 7) * 1.45
      const y = (i / shardCount) * 28 - 14
      const scale = 0.14 + (i % 4) * 0.085
      const speed = 0.25 + (i % 5) * 0.1
      arr.push({
        x: Math.cos(angle) * radius,
        y,
        z: Math.sin(angle) * radius - 6,
        scale,
        speed,
        phase: i * 0.7,
      })
    }
    return arr
  }, [])

  const particlePositions = useMemo(() => {
    const count = 240
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const a = i * 1.6180339 * Math.PI * 2
      const r = 4 + ((i * 37) % 100) / 100 * 14
      positions[i * 3] = Math.cos(a) * r
      positions[i * 3 + 1] = ((i / count) * 32) - 16
      positions[i * 3 + 2] = Math.sin(a) * r - 7
    }
    return positions
  }, [])

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime()
    smoothScroll.current = THREE.MathUtils.lerp(
      smoothScroll.current,
      scrollProgress.current,
      Math.min(1, delta * 4.5),
    )
    const s = smoothScroll.current

    // Scroll-driven camera glide & subtle pointer parallax
    const targetCamY = 4 - s * 10
    const targetCamZ = 11.5 - Math.sin(s * Math.PI) * 2.8
    const targetCamX = Math.sin(s * Math.PI * 1.5) * 2.2 + state.pointer.x * 0.75

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetCamX, 0.05)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetCamY - state.pointer.y * 0.45, 0.05)
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetCamZ, 0.05)
    state.camera.lookAt(0, targetCamY - 1.5, -5)

    if (groupRef.current) {
      groupRef.current.rotation.y = s * Math.PI * 1.15 + t * 0.025
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.08 + s * 2.1
      ring1Ref.current.rotation.x = Math.PI / 2.4 + s * 0.55
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.06 - s * 1.8
      ring2Ref.current.rotation.y = s * 1.4
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = Math.PI / 3 - s * 0.9
      ring3Ref.current.rotation.z = t * 0.05 + s * 1.3
    }

    if (shardsRef.current) {
      for (let i = 0; i < shardCount; i++) {
        const d = shardData[i]
        const driftY = Math.sin(t * d.speed + d.phase) * 0.32
        dummy.position.set(d.x, d.y + driftY + s * 4.5, d.z)
        dummy.rotation.set(
          t * 0.18 * d.speed + s * 2.2 + d.phase,
          t * 0.24 * d.speed + s * 1.8,
          d.phase * 0.3,
        )
        dummy.scale.setScalar(d.scale)
        dummy.updateMatrix()
        shardsRef.current.setMatrixAt(i, dummy.matrix)
      }
      shardsRef.current.instanceMatrix.needsUpdate = true
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y = -s * 0.65 - t * 0.015
    }
  })

  return (
    <group ref={groupRef}>
      {/* Deep architectural copper & steel rings spanning the vertical scroll tunnel */}
      <mesh ref={ring1Ref} position={[0, 2, -6]}>
        <torusGeometry args={[6.4, 0.018, 12, 120]} />
        <meshStandardMaterial color="#d97736" metalness={0.9} roughness={0.28} transparent opacity={0.32} />
      </mesh>
      <mesh ref={ring2Ref} position={[0, -3.5, -7]}>
        <torusGeometry args={[8.2, 0.014, 12, 120]} />
        <meshStandardMaterial color="#71717a" metalness={0.85} roughness={0.35} transparent opacity={0.25} />
      </mesh>
      <mesh ref={ring3Ref} position={[0, -8.5, -6]}>
        <torusGeometry args={[5.6, 0.016, 12, 120]} />
        <meshStandardMaterial color="#e8914f" metalness={0.9} roughness={0.25} transparent opacity={0.28} />
      </mesh>

      {/* Instanced floating obsidian & brushed metal octahedra */}
      <instancedMesh ref={shardsRef} args={[undefined, undefined, shardCount]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#27272e" metalness={0.88} roughness={0.26} />
      </instancedMesh>

      {/* Subtle warm spatial dust field */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.055}
          color="#d97736"
          transparent
          opacity={0.45}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  )
}

export function ScrollBackground3D() {
  return (
    <ErrorBoundary fallback={null}>
      <div className="pointer-events-none fixed inset-0 z-0 opacity-75">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 4, 11.5], fov: 48 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.4} color="#f5f4ef" />
          <directionalLight position={[8, 10, 8]} intensity={1.6} color="#fff7ed" />
          <directionalLight position={[-8, -6, -4]} intensity={1.1} color="#d97736" />
          <ScrollField />
        </Canvas>
      </div>
    </ErrorBoundary>
  )
}
