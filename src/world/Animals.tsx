import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const BUTTERFLY_POSITIONS: [number, number, number][] = [
  [0.5, 1, 4],
  [-1, 1.1, 3],
  [4, 0.8, 3],
  [-3, 0.9, 6],
  [7, 0.7, -4],
  [-6, 0.85, -1],
  [2, 0.75, -6],
]

function Butterfly({ basePos, color }: { basePos: [number, number, number]; color: string }) {
  const groupRef = useRef<THREE.Group>(null)
  const wingRef = useRef<THREE.Group>(null)
  const phase = useRef(Math.random() * Math.PI * 2)

  useFrame((state) => {
    const g = groupRef.current
    const w = wingRef.current
    if (!g) return
    const t = state.clock.elapsedTime + phase.current
    g.position.x = basePos[0] + Math.sin(t * 0.5) * 1.2
    g.position.y = basePos[1] + Math.sin(t * 0.8) * 0.2
    g.position.z = basePos[2] + Math.cos(t * 0.5) * 1.2
    g.rotation.y = t * 0.4
    g.rotation.x = Math.sin(t * 2) * 0.2
    if (w) {
      w.rotation.z = Math.sin(t * 8) * 0.4
    }
  })

  return (
    <group ref={groupRef} scale={[1.9, 1.9, 1.9]}>
      <mesh castShadow position={[0, 0, 0]}>
        <sphereGeometry args={[0.055, 8, 8]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
      <group ref={wingRef}>
        <mesh position={[0.1, 0.02, 0]}>
          <planeGeometry args={[0.18, 0.1]} />
          <meshBasicMaterial color={color} transparent opacity={0.95} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
        <mesh position={[-0.1, 0.02, 0]}>
          <planeGeometry args={[0.18, 0.1]} />
          <meshBasicMaterial color={color} transparent opacity={0.95} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
      </group>
    </group>
  )
}

const BIRD_POSITIONS: [number, number, number][] = [
  [5, 4, 8],
  [-4, 4.5, 6],
  [15, 6, 10],
  [-12, 7, 8],
  [10, 5, -15],
  [-18, 8, -5],
]

function Bird({ basePos }: { basePos: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null)
  const phase = useRef(Math.random() * Math.PI * 2)

  useFrame((state) => {
    const g = groupRef.current
    if (!g) return
    const t = state.clock.elapsedTime * 0.3 + phase.current
    g.position.x = basePos[0] + Math.sin(t) * 5
    g.position.y = basePos[1] + Math.sin(t * 0.7) * 1
    g.position.z = basePos[2] + Math.cos(t * 0.9) * 5
    g.rotation.y = -t
  })

  return (
    <group ref={groupRef} scale={[1.5, 1.5, 1.5]}>
      <mesh castShadow>
        <sphereGeometry args={[0.2, 8, 8]} />
        <meshStandardMaterial color="#2d2d2d" roughness={0.7} />
      </mesh>
      <mesh castShadow position={[0.14, 0, 0]} rotation={[0, 0, -0.25]}>
        <coneGeometry args={[0.07, 0.18, 6]} />
        <meshStandardMaterial color="#2d2d2d" />
      </mesh>
      <mesh castShadow position={[-0.1, -0.02, 0.05]}>
        <sphereGeometry args={[0.04, 4, 4]} />
        <meshStandardMaterial color="#3d3d3d" />
      </mesh>
    </group>
  )
}

const RABBIT_POSITIONS: [number, number, number][] = [
  [2, 0, 5],
  [-2.5, 0, 4],
  [5, 0, -8],
  [-8, 0, 4],
  [12, 0, 2],
]

function Rabbit({ position }: { position: [number, number, number] }) {
  return (
    <group position={position} scale={[1.5, 1.5, 1.5]}>
      <mesh castShadow position={[0, 0.2, 0]}>
        <sphereGeometry args={[0.24, 10, 10]} />
        <meshStandardMaterial color="#f5f5f5" roughness={0.85} />
      </mesh>
      <mesh castShadow position={[0.14, 0.4, 0]} rotation={[0, 0, -0.2]}>
        <coneGeometry args={[0.07, 0.22, 6]} />
        <meshStandardMaterial color="#f5f5f5" roughness={0.85} />
      </mesh>
      <mesh castShadow position={[-0.14, 0.4, 0]} rotation={[0, 0, 0.2]}>
        <coneGeometry args={[0.07, 0.22, 6]} />
        <meshStandardMaterial color="#f5f5f5" roughness={0.85} />
      </mesh>
      <mesh castShadow position={[0.1, 0.16, 0.16]}>
        <sphereGeometry args={[0.06, 6, 6]} />
        <meshStandardMaterial color="#fffafa" />
      </mesh>
    </group>
  )
}

export function Animals() {
  return (
    <>
      {BUTTERFLY_POSITIONS.map((pos, i) => (
        <Butterfly key={`bf-${i}`} basePos={pos} color={i % 2 === 0 ? '#e91e63' : '#9b59b6'} />
      ))}
      {BIRD_POSITIONS.map((pos, i) => (
        <Bird key={`bird-${i}`} basePos={pos} />
      ))}
      {RABBIT_POSITIONS.map((pos, i) => (
        <Rabbit key={`rabbit-${i}`} position={pos} />
      ))}
    </>
  )
}
