import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Person({
  offset,
  color,
  scarfColor,
  hasHat,
}: {
  offset: [number, number, number]
  color: string
  scarfColor?: string
  hasHat?: boolean
}) {
  const groupRef = useRef<THREE.Group>(null)
  const phase = useRef(Math.random() * Math.PI * 2)

  useFrame((state) => {
    const g = groupRef.current
    if (!g) return
    const t = state.clock.elapsedTime + phase.current
    g.position.set(offset[0], offset[1] + Math.sin(t * 4) * 0.02, offset[2])
    g.rotation.y = Math.sin(t * 2) * 0.15
  })

  return (
    <group ref={groupRef} scale={[1.2, 1.2, 1.2]}>
      {/* Head */}
      <mesh castShadow position={[0, 1.02, 0]}>
        <sphereGeometry args={[0.13, 10, 10]} />
        <meshStandardMaterial color="#e8c4a0" roughness={0.88} />
      </mesh>
      {/* Eyes */}
      <mesh castShadow position={[0.04, 1.05, 0.11]}>
        <sphereGeometry args={[0.022, 6, 6]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh castShadow position={[-0.04, 1.05, 0.11]}>
        <sphereGeometry args={[0.022, 6, 6]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      {/* Nose */}
      <mesh castShadow position={[0, 1.0, 0.14]}>
        <sphereGeometry args={[0.02, 4, 4]} />
        <meshStandardMaterial color="#d4a574" roughness={0.9} />
      </mesh>
      {/* Hat (winter cap) */}
      {hasHat && (
        <>
          <mesh castShadow position={[0, 1.18, 0]}>
            <cylinderGeometry args={[0.12, 0.14, 0.2, 8]} />
            <meshStandardMaterial color="#4a3728" roughness={0.9} />
          </mesh>
          <mesh castShadow position={[0, 1.3, -0.05]}>
            <sphereGeometry args={[0.08, 6, 6]} />
            <meshStandardMaterial color="#4a3728" roughness={0.9} />
          </mesh>
        </>
      )}
      {/* Neck */}
      <mesh castShadow position={[0, 0.88, 0]}>
        <cylinderGeometry args={[0.06, 0.08, 0.12, 8]} />
        <meshStandardMaterial color="#e0b890" roughness={0.9} />
      </mesh>
      {/* Scarf */}
      {scarfColor && (
        <mesh castShadow position={[0, 0.82, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.1, 0.035, 8, 16]} />
          <meshStandardMaterial color={scarfColor} roughness={0.9} />
        </mesh>
      )}
      {/* Coat torso - shoulders wider */}
      <mesh castShadow position={[0, 0.62, 0]}>
        <cylinderGeometry args={[0.18, 0.2, 0.32, 8]} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
      {/* Coat collar / trim */}
      <mesh castShadow position={[0, 0.78, 0]}>
        <cylinderGeometry args={[0.14, 0.18, 0.08, 8]} />
        <meshStandardMaterial color="#3d3d3d" roughness={0.85} />
      </mesh>
      {/* Lower coat */}
      <mesh castShadow position={[0, 0.38, 0]}>
        <cylinderGeometry args={[0.2, 0.18, 0.28, 8]} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
      {/* Belt */}
      <mesh castShadow position={[0, 0.28, 0.11]}>
        <cylinderGeometry args={[0.205, 0.205, 0.04, 8]} />
        <meshStandardMaterial color="#2d2d2d" metalness={0.3} roughness={0.7} />
      </mesh>
      {/* Arms / sleeves */}
      <mesh castShadow position={[0.12, 0.5, 0.06]}>
        <cylinderGeometry args={[0.045, 0.05, 0.38, 6]} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
      <mesh castShadow position={[-0.12, 0.5, 0.06]}>
        <cylinderGeometry args={[0.045, 0.05, 0.38, 6]} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
      {/* Mittens */}
      <mesh castShadow position={[0.12, 0.28, 0.08]}>
        <sphereGeometry args={[0.06, 6, 6]} />
        <meshStandardMaterial color="#8b4513" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[-0.12, 0.28, 0.08]}>
        <sphereGeometry args={[0.06, 6, 6]} />
        <meshStandardMaterial color="#8b4513" roughness={0.9} />
      </mesh>
      {/* Legs / pants */}
      <mesh castShadow position={[0.065, -0.02, 0.09]}>
        <cylinderGeometry args={[0.055, 0.06, 0.4, 6]} />
        <meshStandardMaterial color="#3d3d3d" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[-0.065, -0.02, 0.09]}>
        <cylinderGeometry args={[0.055, 0.06, 0.4, 6]} />
        <meshStandardMaterial color="#3d3d3d" roughness={0.9} />
      </mesh>
      {/* Boots */}
      <mesh castShadow position={[0.065, -0.22, 0.1]}>
        <sphereGeometry args={[0.065, 6, 6]} />
        <meshStandardMaterial color="#2d2d2d" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[-0.065, -0.22, 0.1]}>
        <sphereGeometry args={[0.065, 6, 6]} />
        <meshStandardMaterial color="#2d2d2d" roughness={0.9} />
      </mesh>
    </group>
  )
}

const WALK_GROUPS: {
  start: [number, number, number]
  pathLength: number
  speed: number
  people: {
    offset: [number, number, number]
    color: string
    scarfColor?: string
    hasHat?: boolean
  }[]
}[] = [
  {
    start: [2, 0, 4],
    pathLength: 8,
    speed: 0.4,
    people: [
      { offset: [0, 0, 0], color: '#4a6fa5', scarfColor: '#c0392b', hasHat: true },
      { offset: [0.4, 0, -0.3], color: '#8b7355', scarfColor: '#2c3e50', hasHat: false },
      { offset: [0.8, 0, -0.6], color: '#6b8e6b', scarfColor: '#8e44ad', hasHat: true },
    ],
  },
  {
    start: [-3, 0, 6],
    pathLength: 6,
    speed: 0.35,
    people: [
      { offset: [0, 0, 0], color: '#8b4513', scarfColor: '#16a085', hasHat: true },
      { offset: [-0.35, 0, -0.25], color: '#5a4a3a', scarfColor: '#c0392b', hasHat: true },
    ],
  },
  {
    start: [6, 0, -2],
    pathLength: 7,
    speed: 0.38,
    people: [
      { offset: [0, 0, 0], color: '#6b5b4a', scarfColor: '#2980b9', hasHat: false },
      { offset: [0.3, 0, -0.35], color: '#4a6fa5', scarfColor: '#e74c3c', hasHat: true },
      { offset: [0.6, 0, -0.7], color: '#8b7355', scarfColor: '#27ae60', hasHat: true },
    ],
  },
  {
    start: [-5, 0, -3],
    pathLength: 5,
    speed: 0.32,
    people: [
      { offset: [0, 0, 0], color: '#5a4a3a', scarfColor: '#8e44ad', hasHat: true },
      { offset: [-0.4, 0, -0.3], color: '#6b8e6b', scarfColor: '#d35400', hasHat: false },
    ],
  },
  {
    start: [0, 0, 8],
    pathLength: 6,
    speed: 0.36,
    people: [
      { offset: [0, 0, 0], color: '#8b7355', scarfColor: '#2c3e50', hasHat: true },
      { offset: [0.35, 0, -0.28], color: '#4a6fa5', scarfColor: '#c0392b', hasHat: true },
    ],
  },
]

function WalkingGroup({
  start,
  pathLength,
  speed,
  people,
  phaseOffset,
}: {
  start: [number, number, number]
  pathLength: number
  speed: number
  people: {
    offset: [number, number, number]
    color: string
    scarfColor?: string
    hasHat?: boolean
  }[]
  phaseOffset: number
}) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    const g = groupRef.current
    if (!g) return
    const t = state.clock.elapsedTime * speed + phaseOffset
    const progress = (t % (pathLength * 2)) / (pathLength * 2)
    const segment = Math.floor(progress * 4) % 4
    const localT = (progress * 4) % 1
    let x = start[0]
    let z = start[2]
    if (segment === 0) {
      x = start[0] + localT * pathLength
      z = start[2]
    } else if (segment === 1) {
      x = start[0] + pathLength
      z = start[2] + localT * pathLength
    } else if (segment === 2) {
      x = start[0] + pathLength - localT * pathLength
      z = start[2] + pathLength
    } else {
      x = start[0]
      z = start[2] + pathLength - localT * pathLength
    }
    g.position.set(x, start[1], z)
    const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI] as const
    g.rotation.y = angles[segment] ?? 0
  })

  return (
    <group ref={groupRef}>
      {people.map((p, i) => (
        <Person
          key={i}
          offset={p.offset}
          color={p.color}
          scarfColor={p.scarfColor}
          hasHat={p.hasHat}
        />
      ))}
    </group>
  )
}

export function People() {
  return (
    <>
      {WALK_GROUPS.map((wg, i) => (
        <WalkingGroup
          key={i}
          start={wg.start}
          pathLength={wg.pathLength}
          speed={wg.speed}
          people={wg.people}
          phaseOffset={i * 2}
        />
      ))}
    </>
  )
}
