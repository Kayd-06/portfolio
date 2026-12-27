import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html, OrbitControls, Line } from '@react-three/drei'
import * as THREE from 'three'
import type { OpenSourceRepo } from '../data/portfolio'
import { ErrorBoundary } from './ErrorBoundary'

const LANGUAGE_COLORS: Record<string, string> = {
  Go: '#d97736',
  Rust: '#c45b3e',
  JavaScript: '#e4e0d5',
  TypeScript: '#c7c2b4',
  Python: '#4ea885',
  JSON: '#8c96a5',
  CSS: '#8c96a5',
}

interface NodeProps {
  repo: OpenSourceRepo
  position: [number, number, number]
  radius: number
  isSelected: boolean
  onSelect: (repo: OpenSourceRepo) => void
}

function RepoNode({ repo, position, radius, isSelected, onSelect }: NodeProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const color = LANGUAGE_COLORS[repo.language] || '#a1a1aa'

  useFrame((_, delta) => {
    if (!meshRef.current) return
    const targetScale = isSelected ? 1.32 : hovered ? 1.18 : 1
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), Math.min(1, delta * 8))
    meshRef.current.rotation.y += delta * 0.45
  })

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation()
          onSelect(repo)
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          setHovered(false)
          document.body.style.cursor = 'auto'
        }}
      >
        <dodecahedronGeometry args={[radius, 0]} />
        <meshStandardMaterial
          color={color}
          metalness={0.72}
          roughness={0.28}
          emissive={isSelected || hovered ? color : '#000000'}
          emissiveIntensity={isSelected ? 0.35 : hovered ? 0.2 : 0}
        />
      </mesh>

      {(isSelected || hovered) && (
        <Html distanceFactor={10} position={[0, radius + 0.38, 0]} center>
          <div className="pointer-events-none whitespace-nowrap rounded-md border border-white/15 bg-[#09090b]/95 px-2.5 py-1 text-xs font-mono text-[#f5f4ef] shadow-xl">
            {repo.name} <span className="text-[#d97736]">({repo.prCount})</span>
          </div>
        </Html>
      )}
    </group>
  )
}

function ConstellationScene({
  repos,
  selectedRepo,
  onSelect,
}: {
  repos: OpenSourceRepo[]
  selectedRepo: OpenSourceRepo
  onSelect: (repo: OpenSourceRepo) => void
}) {
  const groupRef = useRef<THREE.Group>(null)

  const layout = useMemo(() => {
    return repos.map((repo, idx) => {
      if (idx === 0) {
        return {
          repo,
          position: [0, 0, 0] as [number, number, number],
          radius: 0.56,
        }
      }
      const innerRing = idx <= 4
      const ringRadius = innerRing ? 2.15 : 3.55
      const ringIdx = innerRing ? idx - 1 : idx - 5
      const ringTotal = innerRing ? 4 : Math.max(1, repos.length - 5)
      const angle = (ringIdx / ringTotal) * Math.PI * 2 + (innerRing ? 0.3 : 0.7)
      const yOffset = Math.sin(angle * 2 + idx) * (innerRing ? 0.45 : 0.72)
      const size = Math.min(0.42, 0.19 + Math.sqrt(repo.prCount) * 0.09)

      return {
        repo,
        position: [Math.cos(angle) * ringRadius, yOffset, Math.sin(angle) * ringRadius] as [number, number, number],
        radius: size,
      }
    })
  }, [repos])

  const ringPointsA = useMemo(() => {
    const pts: [number, number, number][] = []
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * Math.PI * 2
      pts.push([Math.cos(a) * 2.15, 0, Math.sin(a) * 2.15])
    }
    return pts
  }, [])

  const ringPointsB = useMemo(() => {
    const pts: [number, number, number][] = []
    for (let i = 0; i <= 96; i++) {
      const a = (i / 96) * Math.PI * 2
      pts.push([Math.cos(a) * 3.55, 0, Math.sin(a) * 3.55])
    }
    return pts
  }, [])

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.07
    }
  })

  return (
    <group ref={groupRef}>
      <Line points={ringPointsA} color="#d97736" opacity={0.28} transparent lineWidth={1} />
      <Line points={ringPointsB} color="#52525b" opacity={0.28} transparent lineWidth={1} />

      {layout.slice(1).map((node) => (
        <Line
          key={`link-${node.repo.repo}`}
          points={[[0, 0, 0], node.position]}
          color={selectedRepo.repo === node.repo.repo ? '#d97736' : '#3f3f46'}
          opacity={selectedRepo.repo === node.repo.repo ? 0.65 : 0.22}
          transparent
          lineWidth={1}
        />
      ))}

      {layout.map((node) => (
        <RepoNode
          key={node.repo.repo}
          repo={node.repo}
          position={node.position}
          radius={node.radius}
          isSelected={selectedRepo.repo === node.repo.repo}
          onSelect={onSelect}
        />
      ))}
    </group>
  )
}

export function OpenSourceConstellation({
  repos,
  selectedRepo,
  onSelect,
}: {
  repos: OpenSourceRepo[]
  selectedRepo: OpenSourceRepo
  onSelect: (repo: OpenSourceRepo) => void
}) {
  return (
    <ErrorBoundary
      fallback={
        <div className="flex h-[380px] w-full items-center justify-center rounded-2xl border border-white/10 bg-[#111114] p-6 text-center text-sm text-zinc-400">
          3D repository map unavailable in this browser. Use the repository list below to inspect all merged PRs.
        </div>
      }
    >
      <div className="relative h-[380px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d10] cursor-grab active:cursor-grabbing lg:h-[430px]">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 3.8, 7.2], fov: 42 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.55} color="#f5f4ef" />
          <directionalLight position={[6, 8, 5]} intensity={1.8} color="#fff7ed" />
          <directionalLight position={[-5, -3, -6]} intensity={0.9} color="#d97736" />

          <ConstellationScene repos={repos} selectedRepo={selectedRepo} onSelect={onSelect} />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            rotateSpeed={0.6}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={(2 * Math.PI) / 3}
          />
        </Canvas>

        <div className="pointer-events-none absolute bottom-3 left-3 flex flex-wrap items-center gap-3 rounded-lg border border-white/10 bg-[#09090b]/85 px-3 py-1.5 font-mono text-[11px] text-zinc-400 backdrop-blur">
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#d97736]" />Go</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#c45b3e]" />Rust</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#e4e0d5]" />JS/TS</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#4ea885]" />Python</span>
        </div>

        <div className="pointer-events-none absolute right-3 top-3 rounded-md border border-white/10 bg-[#09090b]/85 px-2.5 py-1 font-mono text-[11px] text-zinc-400 backdrop-blur">
          Drag to orbit / Click node to inspect
        </div>
      </div>
    </ErrorBoundary>
  )
}
