import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const cyan = '#347c78'
const violet = '#dd7058'

function Satellite({
  position,
  color,
  delay = 0,
}: {
  position: [number, number, number]
  color: string
  delay?: number
}) {
  const ref = useRef<THREE.Group>(null)
  const shellRef = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(t * 1.15 + delay) * 0.08
    }
    if (shellRef.current) {
      shellRef.current.rotation.y = t * 0.45 + delay
      shellRef.current.rotation.z = t * 0.25
    }
  })

  return (
    <group ref={ref} position={position}>
      <mesh>
        <icosahedronGeometry args={[0.14, 1]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.5}
          roughness={0.25}
          metalness={0.45}
        />
      </mesh>
      <mesh ref={shellRef} scale={1.68}>
        <icosahedronGeometry args={[0.14, 1]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.62} />
      </mesh>
      <pointLight color={color} intensity={1.3} distance={2.6} />
    </group>
  )
}

function Packet({
  curve,
  color,
  offset = 0,
  speed = 0.14,
}: {
  curve: THREE.CatmullRomCurve3
  color: string
  offset?: number
  speed?: number
}) {
  const ref = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (!ref.current) return
    const progress = (clock.elapsedTime * speed + offset) % 1
    ref.current.position.copy(curve.getPointAt(progress))
  })

  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[0.042, 12, 12]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.082, 12, 12]} />
        <meshBasicMaterial color={color} transparent opacity={0.24} depthWrite={false} />
      </mesh>
    </group>
  )
}

function RouterRig({ pulseKey }: { pulseKey: number }) {
  const rig = useRef<THREE.Group>(null)
  const core = useRef<THREE.Group>(null)
  const orbitRing = useRef<THREE.Mesh>(null)
  const nucleus = useRef<THREE.Mesh>(null)
  const wave = useRef<THREE.Mesh>(null)
  const waveStart = useRef(-100)
  const pendingPulse = useRef(false)

  const routes = useMemo(
    () => [
      {
        color: cyan,
        speed: 0.14,
        curve: new THREE.CatmullRomCurve3([
          new THREE.Vector3(-1.55, 0.72, 0.05),
          new THREE.Vector3(-0.78, 0.96, 0.34),
          new THREE.Vector3(0, 0.05, 0),
        ]),
      },
      {
        color: violet,
        speed: 0.16,
        curve: new THREE.CatmullRomCurve3([
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(0.75, -0.05, 0.38),
          new THREE.Vector3(1.5, -0.62, 0.12),
        ]),
      },
      {
        color: cyan,
        speed: 0.12,
        curve: new THREE.CatmullRomCurve3([
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(0.22, 0.68, -0.35),
          new THREE.Vector3(0.32, 1.12, -0.15),
        ]),
      },
      {
        color: violet,
        speed: 0.11,
        curve: new THREE.CatmullRomCurve3([
          new THREE.Vector3(-1.55, 0.72, 0.05),
          new THREE.Vector3(-0.92, -0.78, 0.25),
          new THREE.Vector3(0.25, -0.74, 0.22),
          new THREE.Vector3(1.5, -0.62, 0.12),
        ]),
      },
    ],
    [],
  )

  useEffect(() => {
    const pulse = () => {
      pendingPulse.current = true
    }
    window.addEventListener('oblivion:pulse', pulse)
    return () => window.removeEventListener('oblivion:pulse', pulse)
  }, [])

  useEffect(() => {
    if (pulseKey > 0) pendingPulse.current = true
  }, [pulseKey])

  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime
    if (pendingPulse.current) {
      waveStart.current = t
      pendingPulse.current = false
    }

    if (rig.current) {
      rig.current.rotation.y = THREE.MathUtils.lerp(rig.current.rotation.y, pointer.x * 0.28, 0.04)
      rig.current.rotation.x = THREE.MathUtils.lerp(rig.current.rotation.x, -pointer.y * 0.18, 0.04)
    }

    if (core.current) {
      core.current.rotation.y = t * 0.24
      core.current.rotation.x = Math.sin(t * 0.3) * 0.14
    }

    if (orbitRing.current) {
      orbitRing.current.rotation.z = -t * 0.32
      orbitRing.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.4) * 0.12
    }

    if (nucleus.current) {
      const s = 1 + Math.sin(t * 2.2) * 0.14
      nucleus.current.scale.setScalar(s)
    }

    if (wave.current) {
      const elapsed = t - waveStart.current
      wave.current.visible = elapsed >= 0 && elapsed < 1.25
      if (wave.current.visible) {
        const scale = 0.5 + elapsed * 2.9
        wave.current.scale.setScalar(scale)
        ;(wave.current.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 1 - elapsed / 1.25)
      }
    }
  })

  return (
    <group ref={rig} onClick={() => window.dispatchEvent(new Event('oblivion:pulse'))}>
      <mesh ref={wave} visible={false}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color={violet} wireframe transparent opacity={0} depthWrite={false} />
      </mesh>

      {routes.map((route, i) => (
        <group key={i}>
          <mesh>
            <tubeGeometry args={[route.curve, 48, 0.008, 5, false]} />
            <meshBasicMaterial color={route.color} transparent opacity={0.62} />
          </mesh>
          <Packet curve={route.curve} color={route.color} offset={i * 0.27} speed={route.speed} />
          <Packet curve={route.curve} color="#e5fdff" offset={i * 0.27 + 0.5} speed={route.speed} />
        </group>
      ))}

      <Satellite position={[-1.55, 0.72, 0.05]} color={cyan} />
      <Satellite position={[0.32, 1.12, -0.15]} color={violet} delay={1.3} />
      <Satellite position={[1.5, -0.62, 0.12]} color={cyan} delay={2.4} />

      <group ref={core}>
        <mesh>
          <icosahedronGeometry args={[0.56, 1]} />
          <meshStandardMaterial
            color="#173148"
            emissive="#28556b"
            emissiveIntensity={0.55}
            metalness={0.65}
            roughness={0.28}
            transparent
            opacity={0.9}
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.6, 1]} />
          <meshBasicMaterial color={cyan} wireframe transparent opacity={0.82} />
        </mesh>
        <mesh rotation={[Math.PI / 3, 0, 0.4]}>
          <icosahedronGeometry args={[0.66, 1]} />
          <meshBasicMaterial color={violet} wireframe transparent opacity={0.48} />
        </mesh>
        <mesh ref={nucleus}>
          <sphereGeometry args={[0.11, 20, 20]} />
          <meshBasicMaterial color="#e5fdff" />
        </mesh>
        <pointLight color={cyan} intensity={1.5} distance={3.2} />
      </group>

      <mesh ref={orbitRing} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[0.88, 0.012, 12, 72]} />
        <meshBasicMaterial color={violet} transparent opacity={0.45} />
      </mesh>

    </group>
  )
}

export default function NeuralRouter({ pulseKey }: { pulseKey: number }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5.2], fov: 43 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      fallback={<div className="scene-fallback"><div className="fallback-core" /><span>ROUTING PREVIEW</span></div>}
    >
      <ambientLight intensity={0.85} />
      <pointLight position={[2, 2, 3]} color={violet} intensity={1.6} />
      <RouterRig pulseKey={pulseKey} />
    </Canvas>
  )
}
