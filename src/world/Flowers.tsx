const FLOWERS: { position: [number, number, number]; color: string }[] = [
  { position: [5, 0, 3], color: '#e74c3c' },
  { position: [-4, 0, 6], color: '#f1c40f' },
  { position: [8, 0, -5], color: '#e91e63' },
  { position: [-7, 0, -3], color: '#9b59b6' },
  { position: [2, 0, -8], color: '#e74c3c' },
  { position: [-3, 0, 2], color: '#2ecc71' },
  { position: [6, 0, 8], color: '#f1c40f' },
  { position: [-8, 0, -7], color: '#3498db' },
  { position: [0, 0, 5], color: '#e91e63' },
  { position: [4, 0, -2], color: '#9b59b6' },
  { position: [-2, 0, -4], color: '#e67e22' },
  { position: [7, 0, 2], color: '#1abc9c' },
  { position: [-5, 0, 9], color: '#e74c3c' },
  { position: [9, 0, -9], color: '#f1c40f' },
  { position: [-9, 0, 4], color: '#9b59b6' },
  { position: [3, 0, -6], color: '#2ecc71' },
  { position: [-6, 0, -9], color: '#3498db' },
  { position: [11, 0, 5], color: '#e91e63' },
  { position: [-11, 0, -2], color: '#e67e22' },
  { position: [1, 0, 10], color: '#1abc9c' },
  { position: [-1, 0, -10], color: '#e74c3c' },
  { position: [10, 0, -3], color: '#f1c40f' },
  { position: [-10, 0, 7], color: '#9b59b6' },
  { position: [5, 0, -12], color: '#2ecc71' },
  { position: [-4, 0, -5], color: '#3498db' },
  { position: [12, 0, 7], color: '#e91e63' },
  { position: [-12, 0, 3], color: '#e67e22' },
  { position: [0, 0, -7], color: '#1abc9c' },
  { position: [6, 0, 4], color: '#e74c3c' },
  { position: [-6, 0, 1], color: '#f1c40f' },
  { position: [2, 0, 12], color: '#9b59b6' },
  { position: [-2, 0, -12], color: '#2ecc71' },
  { position: [14, 0, 0], color: '#3498db' },
  { position: [-14, 0, 8], color: '#e91e63' },
  { position: [8, 0, 11], color: '#e67e22' },
  { position: [-8, 0, -11], color: '#1abc9c' },
  { position: [3, 0, -4], color: '#e74c3c' },
  { position: [-5, 0, 2], color: '#f1c40f' },
  { position: [15, 0, -6], color: '#9b59b6' },
  { position: [-15, 0, -8], color: '#2ecc71' },
  { position: [1, 0, 7], color: '#3498db' },
  { position: [-7, 0, 10], color: '#e91e63' },
  { position: [13, 0, -10], color: '#e67e22' },
  { position: [-13, 0, 5], color: '#1abc9c' },
  { position: [4, 0, 1], color: '#e74c3c' },
  { position: [-1, 0, -3], color: '#f1c40f' },
  { position: [16, 0, 4], color: '#9b59b6' },
  { position: [-16, 0, -4], color: '#2ecc71' },
  { position: [7, 0, -7], color: '#3498db' },
  { position: [-9, 0, 6], color: '#e91e63' },
  { position: [0, 0, 14], color: '#e67e22' },
  { position: [-3, 0, -14], color: '#1abc9c' },
  { position: [18, 0, 2], color: '#e74c3c' },
  { position: [-18, 0, 9], color: '#f1c40f' },
  { position: [2, 0, -2], color: '#9b59b6' },
  { position: [-4, 0, 12], color: '#2ecc71' },
  { position: [20, 0, -8], color: '#3498db' },
  { position: [-20, 0, -6], color: '#e91e63' },
  { position: [9, 0, 6], color: '#e67e22' },
  { position: [-10, 0, 0], color: '#1abc9c' },
  { position: [5, 0, -15], color: '#e74c3c' },
  { position: [-5, 0, 15], color: '#f1c40f' },
  { position: [22, 0, 3], color: '#9b59b6' },
  { position: [-22, 0, -10], color: '#2ecc71' },
  { position: [1, 0, -6], color: '#3498db' },
  { position: [-6, 0, 14], color: '#e91e63' },
  { position: [11, 0, -12], color: '#e67e22' },
  { position: [-11, 0, 11], color: '#1abc9c' },
  { position: [7, 0, 9], color: '#e74c3c' },
  { position: [-7, 0, -13], color: '#f1c40f' },
  { position: [14, 0, 14], color: '#9b59b6' },
  { position: [-14, 0, 2], color: '#2ecc71' },
  { position: [3, 0, 9], color: '#3498db' },
  { position: [-8, 0, -15], color: '#e91e63' },
  { position: [17, 0, -4], color: '#e67e22' },
  { position: [-17, 0, 13], color: '#1abc9c' },
  { position: [6, 0, -11], color: '#e74c3c' },
  { position: [-9, 0, 4], color: '#f1c40f' },
  { position: [19, 0, 8], color: '#9b59b6' },
  { position: [-19, 0, -12], color: '#2ecc71' },
  { position: [0, 0, 8], color: '#3498db' },
  { position: [-2, 0, -9], color: '#e91e63' },
  { position: [21, 0, -2], color: '#e67e22' },
  { position: [-21, 0, 7], color: '#1abc9c' },
  { position: [8, 0, 2], color: '#e74c3c' },
  { position: [-12, 0, -9], color: '#f1c40f' },
  { position: [10, 0, 13], color: '#9b59b6' },
  { position: [-10, 0, -14], color: '#2ecc71' },
  { position: [4, 0, -13], color: '#3498db' },
  { position: [-13, 0, 16], color: '#e91e63' },
  { position: [23, 0, 6], color: '#e67e22' },
  { position: [-23, 0, 1], color: '#1abc9c' },
  { position: [12, 0, -14], color: '#e74c3c' },
  { position: [-15, 0, 5], color: '#f1c40f' },
  { position: [5, 0, 16], color: '#9b59b6' },
  { position: [-4, 0, -16], color: '#2ecc71' },
  { position: [16, 0, 10], color: '#3498db' },
  { position: [-16, 0, -16], color: '#e91e63' },
  { position: [9, 0, -1], color: '#e67e22' },
  { position: [-18, 0, 4], color: '#1abc9c' },
  { position: [13, 0, 5], color: '#e74c3c' },
  { position: [-14, 0, 14], color: '#f1c40f' },
  { position: [1, 0, 11], color: '#9b59b6' },
  { position: [-1, 0, -11], color: '#2ecc71' },
  { position: [24, 0, -5], color: '#3498db' },
  { position: [-24, 0, 11], color: '#e91e63' },
  { position: [15, 0, -12], color: '#e67e22' },
  { position: [-20, 0, -2], color: '#1abc9c' },
  { position: [11, 0, 8], color: '#e74c3c' },
  { position: [-11, 0, 6], color: '#f1c40f' },
  { position: [6, 0, -9], color: '#9b59b6' },
  { position: [-6, 0, 8], color: '#2ecc71' },
  { position: [18, 0, -15], color: '#3498db' },
  { position: [-17, 0, 15], color: '#e91e63' },
  { position: [2, 0, 13], color: '#e67e22' },
  { position: [-2, 0, -13], color: '#1abc9c' },
  { position: [25, 0, 2], color: '#e74c3c' },
  { position: [-25, 0, -7], color: '#f1c40f' },
  { position: [14, 0, 9], color: '#9b59b6' },
  { position: [-12, 0, 12], color: '#2ecc71' },
  { position: [7, 0, 15], color: '#3498db' },
  { position: [-8, 0, -17], color: '#e91e63' },
  { position: [20, 0, 4], color: '#e67e22' },
  { position: [-19, 0, 10], color: '#1abc9c' },
]

type FlowerKind = 'round' | 'tulip' | 'daisy' | 'bell'

function Stem({ height = 0.3 }: { height?: number }) {
  return (
    <mesh castShadow position={[0, height / 2, 0]}>
      <cylinderGeometry args={[0.025, 0.035, height, 6]} />
      <meshStandardMaterial color="#2d5a27" />
    </mesh>
  )
}

function RoundFlower({ color }: { color: string }) {
  return (
    <>
      <mesh castShadow position={[0, 0.38, 0]}>
        <sphereGeometry args={[0.11, 8, 6]} />
        <meshStandardMaterial color={color} roughness={0.8} />
      </mesh>
    </>
  )
}

function TulipFlower({ color }: { color: string }) {
  return (
    <group position={[0, 0.42, 0]}>
      <mesh castShadow scale={[1, 1.4, 1]}>
        <sphereGeometry args={[0.08, 8, 6]} />
        <meshStandardMaterial color={color} roughness={0.8} />
      </mesh>
    </group>
  )
}

function DaisyFlower({ color }: { color: string }) {
  return (
    <>
      <mesh castShadow position={[0, 0.32, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 0.04, 8]} />
        <meshStandardMaterial color="#fffacd" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0, 0.34, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.03, 6]} />
        <meshStandardMaterial color={color} roughness={0.8} />
      </mesh>
    </>
  )
}

function BellFlower({ color }: { color: string }) {
  return (
    <mesh castShadow position={[0, 0.36, 0]} rotation={[0, 0, Math.PI / 2]}>
      <coneGeometry args={[0.08, 0.18, 6]} />
      <meshStandardMaterial color={color} roughness={0.8} />
    </mesh>
  )
}

function SingleFlower({
  position,
  color,
  kind,
}: {
  position: [number, number, number]
  color: string
  kind: FlowerKind
}) {
  const stemH = kind === 'bell' ? 0.25 : 0.3
  return (
    <group position={position} scale={[1.5, 1.5, 1.5]}>
      <Stem height={stemH} />
      {kind === 'round' && <RoundFlower color={color} />}
      {kind === 'tulip' && <TulipFlower color={color} />}
      {kind === 'daisy' && <DaisyFlower color={color} />}
      {kind === 'bell' && <BellFlower color={color} />}
    </group>
  )
}

const KINDS: FlowerKind[] = ['round', 'tulip', 'daisy', 'bell']

export function Flowers() {
  return (
    <>
      {FLOWERS.map((f, i) => (
        <SingleFlower key={i} position={f.position} color={f.color} kind={KINDS[i % KINDS.length] ?? 'round'} />
      ))}
    </>
  )
}
