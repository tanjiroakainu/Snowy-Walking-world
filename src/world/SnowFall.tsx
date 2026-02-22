import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const COUNT = 5000
const SPREAD = 55
const FALL_SPEED = 0.35

export function SnowFall() {
  const pointsRef = useRef<THREE.Points>(null)
  const { positions } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3)
    for (let i = 0; i < COUNT * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * SPREAD * 2
      positions[i + 1] = Math.random() * SPREAD + 5
      positions[i + 2] = (Math.random() - 0.5) * SPREAD * 2
    }
    return { positions }
  }, [])

  useFrame((_, delta) => {
    const points = pointsRef.current
    if (!points?.geometry) return
    const attr = points.geometry.attributes.position
    if (!attr) return
    const pos = attr.array as Float32Array
    for (let i = 1; i < COUNT * 3; i += 3) {
      const y = pos[i] ?? 0
      pos[i] = y < -5 ? y + SPREAD + 10 : y - FALL_SPEED * delta * 40
    }
    attr.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={COUNT} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.18}
        transparent
        opacity={0.92}
        color="#ffffff"
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}
