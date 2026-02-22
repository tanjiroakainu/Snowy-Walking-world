const TREES: { position: [number, number, number]; scale: number }[] = [
  { position: [8, 0, 6], scale: 1.2 },
  { position: [-6, 0, 9], scale: 0.9 },
  { position: [14, 0, -8], scale: 1.4 },
  { position: [-14, 0, -4], scale: 1 },
  { position: [3, 0, -14], scale: 1.1 },
  { position: [-10, 0, 12], scale: 0.85 },
  { position: [18, 0, 4], scale: 1.3 },
  { position: [-4, 0, -8], scale: 0.95 },
  { position: [11, 0, -2], scale: 1.15 },
  { position: [-16, 0, 6], scale: 1.05 },
  { position: [1, 0, 10], scale: 0.8 },
  { position: [-8, 0, 0], scale: 1.1 },
  { position: [15, 0, 2], scale: 0.95 },
  { position: [-12, 0, -10], scale: 1.2 },
  { position: [7, 0, -6], scale: 0.85 },
]

function SingleTree({ position, scale: s }: { position: [number, number, number]; scale: number }) {
  return (
    <group position={position} scale={[s, s, s]}>
      <mesh castShadow receiveShadow position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.25, 0.35, 0.8, 6]} />
        <meshStandardMaterial color="#4a3728" roughness={0.95} />
      </mesh>
      <mesh castShadow position={[0, 1.8, 0]}>
        <coneGeometry args={[1.2, 2.2, 6]} />
        <meshStandardMaterial color="#1a3d1a" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0, 2.9, 0]}>
        <coneGeometry args={[0.7, 1.2, 6]} />
        <meshStandardMaterial color="#1a3d1a" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0, 3.5, 0]}>
        <coneGeometry args={[0.35, 0.6, 6]} />
        <meshStandardMaterial color="#1a3d1a" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0, 3.95, 0]}>
        <coneGeometry args={[0.4, 0.35, 6]} />
        <meshStandardMaterial color="#f0f4f8" roughness={0.95} />
      </mesh>
    </group>
  )
}

export function SnowyTrees() {
  return (
    <>
      {TREES.map((t, i) => (
        <SingleTree key={i} position={t.position} scale={t.scale} />
      ))}
    </>
  )
}
