/** Snowmen, frozen pond, rocks, well, lamppost, and other world props */

const SNOWMEN: [number, number, number][] = [
  [4, 0, 3],
  [-5, 0, 7],
  [12, 0, -5],
]

function Snowman({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 0.25, 0]}>
        <sphereGeometry args={[0.35, 12, 12]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.95} />
      </mesh>
      <mesh castShadow position={[0, 0.85, 0]}>
        <sphereGeometry args={[0.28, 12, 12]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.95} />
      </mesh>
      <mesh castShadow position={[0, 1.35, 0]}>
        <sphereGeometry args={[0.22, 12, 12]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.95} />
      </mesh>
      <mesh castShadow position={[0.18, 1.38, 0.12]}>
        <sphereGeometry args={[0.04, 6, 6]} />
        <meshStandardMaterial color="#2d2d2d" />
      </mesh>
      <mesh castShadow position={[0.18, 1.38, -0.12]}>
        <sphereGeometry args={[0.04, 6, 6]} />
        <meshStandardMaterial color="#2d2d2d" />
      </mesh>
      <mesh castShadow position={[0, 1.48, 0.2]}>
        <coneGeometry args={[0.06, 0.15, 6]} />
        <meshStandardMaterial color="#e67e22" />
      </mesh>
    </group>
  )
}

const POND_POSITION: [number, number, number] = [7, 0, -4]

function FrozenPond() {
  return (
    <group position={POND_POSITION}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[3, 24]} />
        <meshStandardMaterial color="#b8d4e8" roughness={0.3} metalness={0.2} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[2.85, 3, 24]} />
        <meshStandardMaterial color="#e0e8f0" roughness={0.9} />
      </mesh>
    </group>
  )
}

const ROCKS: { position: [number, number, number]; scale: number }[] = [
  { position: [2, 0, 6], scale: 0.5 },
  { position: [-3, 0, 2], scale: 0.45 },
  { position: [9, 0, 1], scale: 0.6 },
  { position: [-7, 0, -5], scale: 0.55 },
  { position: [5, 0, -10], scale: 0.4 },
  { position: [0, 0, -3], scale: 0.5 },
]

function Rock({ position, scale }: { position: [number, number, number]; scale: number }) {
  return (
    <mesh position={position} scale={[scale, scale * 0.7, scale]} castShadow receiveShadow>
      <sphereGeometry args={[0.4, 6, 5]} />
      <meshStandardMaterial color="#6b6b6b" roughness={0.95} />
    </mesh>
  )
}

const WELL_POSITION: [number, number, number] = [-4, 0, -2]

function Well() {
  return (
    <group position={WELL_POSITION}>
      <mesh castShadow receiveShadow position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.8, 0.9, 0.4, 8]} />
        <meshStandardMaterial color="#5a4a3a" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0, 0.85, 0]}>
        <cylinderGeometry args={[0.5, 0.55, 0.15, 8]} />
        <meshStandardMaterial color="#4a3728" />
      </mesh>
      <mesh castShadow position={[0.6, 0.9, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.06, 0.06, 0.5, 6]} />
        <meshStandardMaterial color="#4a3728" />
      </mesh>
      <mesh castShadow position={[0, 1.1, 0]}>
        <boxGeometry args={[0.15, 0.15, 0.4]} />
        <meshStandardMaterial color="#6b4423" />
      </mesh>
      <mesh castShadow position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.5, 6]} />
        <meshStandardMaterial color="#2d2d2d" />
      </mesh>
    </group>
  )
}

const LAMPPOSTS: [number, number, number][] = [
  [0, 0, 6],
  [8, 0, 8],
  [-6, 0, -3],
]

function Lamppost({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.08, 0.12, 2.4, 6]} />
        <meshStandardMaterial color="#3d3d3d" metalness={0.5} roughness={0.6} />
      </mesh>
      <mesh castShadow position={[0, 2.6, 0.25]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 0.6, 6]} />
        <meshStandardMaterial color="#3d3d3d" />
      </mesh>
      <mesh position={[0, 2.65, 0.55]}>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshStandardMaterial color="#f5e6a0" emissive="#f5e6a0" emissiveIntensity={0.5} />
      </mesh>
    </group>
  )
}

const BUSHES: { position: [number, number, number]; scale: number }[] = [
  { position: [3, 0, 4], scale: 0.8 },
  { position: [-2, 0, 5], scale: 0.6 },
  { position: [5, 0, -2], scale: 0.7 },
  { position: [-6, 0, 3], scale: 0.9 },
  { position: [1, 0, -4], scale: 0.5 },
  { position: [10, 0, 2], scale: 0.7 },
  { position: [-9, 0, -6], scale: 0.8 },
]

function Bush({ position, scale }: { position: [number, number, number]; scale: number }) {
  return (
    <group position={position} scale={[scale, scale, scale]}>
      <mesh castShadow position={[0, 0.35, 0]}>
        <sphereGeometry args={[0.5, 6, 6]} />
        <meshStandardMaterial color="#1a4d1a" roughness={0.95} />
      </mesh>
      <mesh castShadow position={[0, 0.55, 0]}>
        <sphereGeometry args={[0.35, 6, 6]} />
        <meshStandardMaterial color="#f0f4f8" roughness={0.95} />
      </mesh>
    </group>
  )
}

export function Scenery() {
  return (
    <>
      {SNOWMEN.map((pos, i) => (
        <Snowman key={`sm-${i}`} position={pos} />
      ))}
      <FrozenPond />
      {ROCKS.map((r, i) => (
        <Rock key={`rock-${i}`} position={r.position} scale={r.scale} />
      ))}
      <Well />
      {LAMPPOSTS.map((pos, i) => (
        <Lamppost key={`lp-${i}`} position={pos} />
      ))}
      {BUSHES.map((b, i) => (
        <Bush key={`bush-${i}`} position={b.position} scale={b.scale} />
      ))}
    </>
  )
}
