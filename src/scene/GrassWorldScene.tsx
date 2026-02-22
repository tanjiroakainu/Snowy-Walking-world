import { Suspense, useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Sky, Environment, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { SnowGround } from '../world/SnowGround'
import { Flowers } from '../world/Flowers'
import { Houses } from '../world/Houses'
import { Bees } from '../world/Bees'
import { Animals } from '../world/Animals'
import { SnowFall } from '../world/SnowFall'
import { SnowyTrees } from '../world/SnowyTrees'
import { Scenery } from '../world/Scenery'
import { People } from '../world/People'

const WALK_SPEED = 0.12
const BOUNDS = 35

export interface WalkKeysRef {
  forward: boolean
  back: boolean
  left: boolean
  right: boolean
}

export function GrassWorldScene({ walkKeysRef }: { walkKeysRef: React.MutableRefObject<WalkKeysRef> }) {
  const { camera } = useThree()
  const controlsRef = useRef<React.ComponentRef<typeof OrbitControls>>(null)

  useEffect(() => {
    camera.position.set(0, 1.6, 8)
    camera.lookAt(0, 1, 0)
    camera.updateProjectionMatrix()
  }, [camera])

  useFrame((_, delta) => {
    const move = WALK_SPEED * delta * 60
    const controls = controlsRef.current
    if (!controls) return

    const target = (controls as unknown as { target: THREE.Vector3 }).target
    const dx = target.x - camera.position.x
    const dz = target.z - camera.position.z
    const len = Math.hypot(dx, dz) || 1
    const forwardX = dx / len
    const forwardZ = dz / len
    const rightX = forwardZ
    const rightZ = -forwardX

    let vx = 0
    let vz = 0
    if (walkKeysRef.current.forward) {
      vx += forwardX * move
      vz += forwardZ * move
    }
    if (walkKeysRef.current.back) {
      vx -= forwardX * move
      vz -= forwardZ * move
    }
    if (walkKeysRef.current.right) {
      vx += rightX * move
      vz += rightZ * move
    }
    if (walkKeysRef.current.left) {
      vx -= rightX * move
      vz -= rightZ * move
    }

    if (vx !== 0 || vz !== 0) {
      camera.position.x = THREE.MathUtils.clamp(camera.position.x + vx, -BOUNDS, BOUNDS)
      camera.position.z = THREE.MathUtils.clamp(camera.position.z + vz, -BOUNDS, BOUNDS)
      target.x += vx
      target.z += vz
    }
  })

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[20, 32, 18]} intensity={0.95} castShadow color="#f8fafc" />
      <pointLight position={[-12, 18, 12]} intensity={0.3} color="#e8f0f8" />
      <pointLight position={[10, 12, -8]} intensity={0.15} color="#f0f4ff" />
      <Suspense fallback={null}>
        <Sky sunPosition={[60, 8, 60]} turbidity={15} rayleigh={0.6} inclination={0.52} />
        <Environment preset="apartment" environmentIntensity={0.35} />
      </Suspense>
      <SnowGround />
      <SnowFall />
      <Flowers />
      <SnowyTrees />
      <Scenery />
      <Houses />
      <People />
      <Bees />
      <Animals />
      <OrbitControls
        ref={controlsRef}
        makeDefault
        target={[0, 1, 0]}
        enablePan
        minDistance={2}
        maxDistance={40}
        minPolarAngle={0.2 * Math.PI}
        maxPolarAngle={0.48 * Math.PI}
        enableDamping
        dampingFactor={0.08}
      />
    </>
  )
}

