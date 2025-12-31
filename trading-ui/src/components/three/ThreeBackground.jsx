import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'

function Particles() {
  const ref = useRef()
  const { mouse } = useThree()

  const positions = useMemo(() => {
    const p = new Float32Array(2500 * 3)
    for (let i = 0; i < p.length; i++) {
      p[i] = (Math.random() - 0.5) * 18
    }
    return p
  }, [])

  useFrame(() => {
    if (!ref.current) return
    ref.current.rotation.y += 0.0008
    ref.current.rotation.x = mouse.y * 0.2
    ref.current.rotation.y += mouse.x * 0.2
  })

  return (
    <Points ref={ref} positions={positions}>
      <PointMaterial
        transparent
        color="#00E5FF"
        size={0.015}
        depthWrite={false}
      />
    </Points>
  )
}

export default function ThreeBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false }}
      >
        <ambientLight intensity={0.6} />
        <Particles />
      </Canvas>
      <div className="absolute inset-0 pointer-events-none" />
    </div>
  )
}
