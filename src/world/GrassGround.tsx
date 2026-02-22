const SIZE = 80
const SEGMENTS = 32

export function GrassGround() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[SIZE, SIZE, SEGMENTS, SEGMENTS]} />
      <meshStandardMaterial color="#2d5a27" roughness={0.95} metalness={0.05} />
    </mesh>
  )
}
