import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const BEE_POSITIONS: [number, number, number][] = [
  [1, 0.7, 4],
  [-1.5, 0.65, 5],
  [2.5, 0.6, 2],
  [0, 0.7, 6],
  [3, 0.5, 2],
  [-2, 0.6, 5],
  [6, 0.4, -3],
  [-5, 0.5, -2],
  [1, 0.55, -5],
  [-4, 0.45, 3],
  [8, 0.5, 4],
  [-7, 0.5, -6],
  [2, 0.5, 8],
  [-3, 0.5, -4],
]

function SingleBee({ basePos }: { basePos: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null)
  const phase = useRef(Math.random() * Math.PI * 2)

  useFrame((state) => {
    const g = groupRef.current
    if (!g) return
    const t = state.clock.elapsedTime + phase.current
    g.position.x = basePos[0] + Math.sin(t * 0.8) * 0.8
    g.position.y = basePos[1] + Math.sin(t * 1.2) * 0.15
    g.position.z = basePos[2] + Math.cos(t * 0.7) * 0.8
    g.rotation.y = t * 0.5
  })

  return (
    <group ref={groupRef} scale={[2.2, 2.2, 2.2]}>
      <mesh castShadow position={[0, 0, 0]}>
        <sphereGeometry args={[0.07, 8, 8]} />
        <meshStandardMaterial color="#f5d030" roughness={0.6} />
      </mesh>
      <mesh castShadow position={[0.025, 0, 0]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh castShadow position={[-0.025, 0, 0]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh position={[0, 0.05, 0.08]} rotation={[0.25, 0, 0]}>
        <planeGeometry args={[0.14, 0.08]} />
        <meshBasicMaterial color="#e8e8e8" transparent opacity={0.85} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.05, -0.08]} rotation={[-0.25, 0, 0]}>
        <planeGeometry args={[0.14, 0.08]} />
        <meshBasicMaterial color="#e8e8e8" transparent opacity={0.85} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
    </group>
  )
}

export function Bees() {
  return (
    <>
      {BEE_POSITIONS.map((pos, i) => (
        <SingleBee key={i} basePos={pos} />
      ))}
    </>
  )
}
