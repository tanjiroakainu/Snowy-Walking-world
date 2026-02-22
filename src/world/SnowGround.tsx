import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const SIZE = 80
const SEGMENTS = 48

export function SnowGround() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const mesh = meshRef.current
    if (!mesh?.geometry) return
    const pos = mesh.geometry.attributes.position
    if (!pos) return
    const time = state.clock.elapsedTime * 0.05
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const z = pos.getZ(i)
      const bump =
        Math.sin(x * 0.08 + time) * 0.15 +
        Math.sin(z * 0.06 + time * 1.1) * 0.12 +
        Math.sin((x + z) * 0.05 + time * 0.8) * 0.08
      pos.setY(i, bump)
    }
    pos.needsUpdate = true
    mesh.geometry.computeVertexNormals()
  })

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[SIZE, SIZE, SEGMENTS, SEGMENTS]} />
      <meshStandardMaterial color="#e8eef4" roughness={0.95} metalness={0.02} />
    </mesh>
  )
}
