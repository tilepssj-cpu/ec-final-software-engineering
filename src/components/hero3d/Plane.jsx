import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { makeTextTexture } from './textTexture'

const RADIUS = 20 // радиус круга, по которому летит самолёт
const CENTER = new THREE.Vector3(0, 10.6, -6)
const SPEED = 0.16 // радиан в секунду

// Самолёт с баннером «ИНЖЕНЕРНЫЙ КОЛЛЕДЖ»
function Plane({ time }) {
  const plane = useRef()
  const propeller = useRef()
  const frontMesh = useRef()
  const backMesh = useRef()
  const texture = useMemo(() => makeTextTexture('ИНЖЕНЕРНЫЙ КОЛЛЕДЖ', { width: 1400, height: 220, size: 110 }), [])

  // Баннер с сеткой вершин, чтобы он развевался.
  // Две стороны: у обратной перевёрнута текстура, чтобы надпись читалась с обеих сторон
  const [front, back] = useMemo(() => {
    const f = new THREE.PlaneGeometry(9, 1.4, 30, 4)
    const b = f.clone()
    const uv = b.attributes.uv
    for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i))
    const index = b.index.array
    for (let i = 0; i < index.length; i += 3) {
      const tmp = index[i]
      index[i] = index[i + 2]
      index[i + 2] = tmp
    }
    return [f, b]
  }, [])
  const base = useMemo(() => front.attributes.position.array.slice(), [front])

  useFrame(() => {
    const t = time()
    // Подбираем начальный угол так, чтобы к концу проезда камеры (около 12 с)
    // самолёт пролетал прямо перед колледжем
    const angle = Math.PI / 2 - 12 * SPEED + t * SPEED
    const x = CENTER.x + Math.cos(angle) * RADIUS
    const z = CENTER.z + Math.sin(angle) * RADIUS * 0.55
    const y = CENTER.y + Math.sin(t * 0.7) * 0.4
    plane.current.position.set(x, y, z)
    // Направление полёта — касательная к кругу
    const dx = -Math.sin(angle) * RADIUS
    const dz = Math.cos(angle) * RADIUS * 0.55
    plane.current.rotation.set(0, Math.atan2(-dz, dx), 0.25) // лёгкий крен в повороте
    propeller.current.rotation.x = t * 40

    // Волна по баннеру: сильнее к дальнему от троса краю
    for (const m of [frontMesh.current, backMesh.current]) {
      const g = m.geometry
      const pos = g.attributes.position
      for (let i = 0; i < pos.count; i++) {
        const bx = base[i * 3]
        pos.setZ(i, Math.sin(bx * 1.2 + t * 6) * 0.2 * ((4.5 - bx) / 9))
      }
      pos.needsUpdate = true
      g.computeVertexNormals()
    }
  })

  return (
    <group ref={plane}>
      {/* Фюзеляж смотрит вдоль +X */}
      <mesh rotation={[0, 0, -Math.PI / 2]} castShadow>
        <capsuleGeometry args={[0.38, 2.6, 8, 16]} />
        <meshStandardMaterial color="#f7f6ff" metalness={0.2} roughness={0.4} />
      </mesh>
      {/* Кабина */}
      <mesh position={[0.6, 0.3, 0]}>
        <sphereGeometry args={[0.32, 16, 16]} />
        <meshStandardMaterial color="#2b2fd9" metalness={0.5} roughness={0.2} />
      </mesh>
      {/* Крылья */}
      <mesh position={[0.2, 0, 0]} castShadow>
        <boxGeometry args={[0.9, 0.08, 4.6]} />
        <meshStandardMaterial color="#ffc53d" />
      </mesh>
      {/* Хвост */}
      <mesh position={[-1.55, 0.5, 0]} castShadow>
        <boxGeometry args={[0.5, 0.9, 0.08]} />
        <meshStandardMaterial color="#ff6b5b" />
      </mesh>
      <mesh position={[-1.55, 0.1, 0]}>
        <boxGeometry args={[0.5, 0.06, 1.5]} />
        <meshStandardMaterial color="#ffc53d" />
      </mesh>
      {/* Пропеллер */}
      <group ref={propeller} position={[1.75, 0, 0]}>
        <mesh>
          <boxGeometry args={[0.05, 1.3, 0.12]} />
          <meshStandardMaterial color="#15133b" />
        </mesh>
      </group>

      {/* Трос и баннер позади самолёта */}
      <mesh position={[-2.6, -0.1, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.015, 0.015, 2, 4]} />
        <meshBasicMaterial color="#f7f6ff" />
      </mesh>
      <group position={[-8.1, -0.2, 0]}>
        <mesh ref={frontMesh} geometry={front}>
          <meshStandardMaterial map={texture} emissive="#ffffff" emissiveMap={texture} emissiveIntensity={0.3} />
        </mesh>
        <mesh ref={backMesh} geometry={back}>
          <meshStandardMaterial map={texture} emissive="#ffffff" emissiveMap={texture} emissiveIntensity={0.3} />
        </mesh>
      </group>
    </group>
  )
}

export default Plane
