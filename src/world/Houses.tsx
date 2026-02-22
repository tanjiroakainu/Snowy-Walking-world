const HOUSES: {
  position: [number, number, number]
  rotation: number
  wallColor?: string
  hasPorch?: boolean
  hasShutters?: boolean
  hasFlowerBox?: boolean
  hasLantern?: boolean
  hasFence?: boolean
}[] = [
  { position: [10, 0, 10], rotation: 0.3, wallColor: '#e8ddd0', hasPorch: true, hasShutters: true, hasLantern: true },
  { position: [-12, 0, 8], rotation: -0.2, wallColor: '#e0d8cc', hasPorch: true, hasFence: true },
  { position: [6, 0, -12], rotation: 0.8, wallColor: '#efe6dc', hasShutters: true, hasFlowerBox: true },
  { position: [-8, 0, -10], rotation: -0.5, wallColor: '#e8ddd0', hasPorch: true, hasLantern: true },
  { position: [-2, 0, -6], rotation: 0.2, wallColor: '#e5dfd5', hasFence: true, hasFlowerBox: true },
]

function WindowWithFrame({
  x,
  y,
  z,
  shutters,
}: {
  x: number
  y: number
  z: number
  shutters?: boolean
}) {
  return (
    <group position={[x, y, z]}>
      <mesh castShadow>
        <boxGeometry args={[0.68, 0.58, 0.06]} />
        <meshStandardMaterial color="#f5f5f0" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0, 0.031]}>
        <boxGeometry args={[0.56, 0.46, 0.02]} />
        <meshStandardMaterial color="#a8d4f0" transparent opacity={0.9} />
      </mesh>
      {shutters && (
        <>
          <mesh position={[-0.38, 0, 0.04]} castShadow>
            <boxGeometry args={[0.12, 0.54, 0.04]} />
            <meshStandardMaterial color="#6b4423" roughness={0.9} />
          </mesh>
          <mesh position={[0.38, 0, 0.04]} castShadow>
            <boxGeometry args={[0.12, 0.54, 0.04]} />
            <meshStandardMaterial color="#6b4423" roughness={0.9} />
          </mesh>
        </>
      )}
    </group>
  )
}

function SingleHouse({
  position,
  rotationY,
  wallColor = '#e8ddd0',
  hasPorch = false,
  hasShutters = false,
  hasFlowerBox = false,
  hasLantern = false,
  hasFence = false,
}: {
  position: [number, number, number]
  rotationY: number
  wallColor?: string
  hasPorch?: boolean
  hasShutters?: boolean
  hasFlowerBox?: boolean
  hasLantern?: boolean
  hasFence?: boolean
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Foundation */}
      <mesh castShadow receiveShadow position={[0, 0.15, 0]}>
        <boxGeometry args={[4.2, 0.2, 3.2]} />
        <meshStandardMaterial color="#5a4a3a" roughness={0.95} />
      </mesh>
      {/* Porch / steps */}
      {hasPorch && (
        <>
          <mesh castShadow receiveShadow position={[0, 0.25, 1.8]}>
            <boxGeometry args={[2.2, 0.15, 1.2]} />
            <meshStandardMaterial color="#6b5344" roughness={0.95} />
          </mesh>
          <mesh castShadow receiveShadow position={[0, 0.1, 1.5]}>
            <boxGeometry args={[2.4, 0.1, 0.6]} />
            <meshStandardMaterial color="#5a4a3a" roughness={0.95} />
          </mesh>
        </>
      )}
      {/* Main walls */}
      <mesh castShadow receiveShadow position={[0, 1.35, 0]}>
        <boxGeometry args={[4, 2.4, 3]} />
        <meshStandardMaterial color={wallColor} roughness={0.85} />
      </mesh>
      {/* Roof */}
      <mesh castShadow receiveShadow position={[0, 3.1, 0]}>
        <coneGeometry args={[2.6, 1.6, 4]} />
        <meshStandardMaterial color="#6b4423" roughness={0.9} />
      </mesh>
      {/* Snow on roof */}
      <mesh castShadow position={[0, 3.85, 0]}>
        <cylinderGeometry args={[1.1, 1.4, 0.35, 4]} />
        <meshStandardMaterial color="#f0f4f8" roughness={0.95} />
      </mesh>
      {/* Door */}
      <mesh castShadow position={[0.65, 0.85, 1.51]}>
        <boxGeometry args={[0.9, 1.4, 0.08]} />
        <meshStandardMaterial color="#4a3728" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0.95, 0.85, 1.55]}>
        <sphereGeometry args={[0.04, 6, 6]} />
        <meshStandardMaterial color="#8b7355" metalness={0.5} />
      </mesh>
      {/* Windows with optional shutters */}
      <WindowWithFrame x={-0.9} y={1.5} z={1.51} shutters={hasShutters} />
      <WindowWithFrame x={0.9} y={1.5} z={1.51} shutters={hasShutters} />
      <WindowWithFrame x={-0.9} y={0.75} z={1.51} />
      <WindowWithFrame x={0.9} y={0.75} z={1.51} />
      {/* Flower box under one window */}
      {hasFlowerBox && (
        <mesh castShadow position={[-0.9, 0.35, 1.6]}>
          <boxGeometry args={[0.7, 0.2, 0.25]} />
          <meshStandardMaterial color="#5a4a3a" roughness={0.9} />
        </mesh>
      )}
      {/* Chimney */}
      <mesh castShadow receiveShadow position={[1.2, 2.2, -0.6]}>
        <boxGeometry args={[0.5, 1.8, 0.5]} />
        <meshStandardMaterial color="#8b7355" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[1.2, 3.25, -0.6]}>
        <boxGeometry args={[0.6, 0.2, 0.6]} />
        <meshStandardMaterial color="#2d2d2d" roughness={0.8} />
      </mesh>
      <mesh castShadow position={[1.2, 3.15, -0.6]}>
        <boxGeometry args={[0.55, 0.12, 0.55]} />
        <meshStandardMaterial color="#f0f4f8" roughness={0.95} />
      </mesh>
      {/* Lantern by door */}
      {hasLantern && (
        <group position={[1.1, 1.1, 1.55]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.04, 0.05, 0.25, 6]} />
            <meshStandardMaterial color="#4a3728" />
          </mesh>
          <mesh position={[0, 0.18, 0]}>
            <sphereGeometry args={[0.08, 6, 6]} />
            <meshStandardMaterial color="#f5e6a0" emissive="#f5e6a0" emissiveIntensity={0.4} />
          </mesh>
        </group>
      )}
      {/* Small fence segment */}
      {hasFence && (
        <group position={[-1.8, 0, 1.2]} rotation={[0, 0, 0]}>
          <mesh castShadow position={[0, 0.3, 0]}>
            <boxGeometry args={[0.08, 0.5, 0.08]} />
            <meshStandardMaterial color="#6b4423" />
          </mesh>
          <mesh castShadow position={[0.25, 0.35, 0]}>
            <boxGeometry args={[0.08, 0.08, 0.6]} />
            <meshStandardMaterial color="#6b4423" />
          </mesh>
          <mesh castShadow position={[0.5, 0.3, 0]}>
            <boxGeometry args={[0.08, 0.5, 0.08]} />
            <meshStandardMaterial color="#6b4423" />
          </mesh>
        </group>
      )}
    </group>
  )
}

export function Houses() {
  return (
    <>
      {HOUSES.map((h, i) => (
        <SingleHouse
          key={i}
          position={h.position}
          rotationY={h.rotation}
          wallColor={h.wallColor}
          hasPorch={h.hasPorch}
          hasShutters={h.hasShutters}
          hasFlowerBox={h.hasFlowerBox}
          hasLantern={h.hasLantern}
          hasFence={h.hasFence}
        />
      ))}
    </>
  )
}
