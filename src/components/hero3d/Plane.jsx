import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { makeTextTexture } from './textTexture'

const RADIUS = 14 // радиус круга, по которому летит самолёт
// Самолёт кружит в небе справа, за колледжем, и не залетает на текст
const CENTER = new THREE.Vector3(10, 21, -40)
const SPEED = 0.13 // радиан в секунду

// Самолёт с баннером «ENGINEERING COLLEGE»
function Plane({ time }) {
  const plane = useRef()
  const propeller = useRef()
  const frontMesh = useRef()
  const backMesh = useRef()
  const texture = useMemo(() => makeTextTexture('ENGINEERING COLLEGE', { width: 1400, height: 220, size: 110 }), [])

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

  // Фюзеляж — тело вращения по профилю: нос, кабина, сужение к хвосту
  const fuselage = useMemo(() => {
    const profile = [[0, -2.4], [0.12, -2.3], [0.22, -1.6], [0.36, -0.4], [0.44, 0.6], [0.42, 1.2], [0.3, 1.55], [0.16, 1.62], [0, 1.64]]
    return new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), 32)
  }, [])
  // Киль со стреловидной передней кромкой
  const fin = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(-0.35, 0)
    shape.lineTo(0.45, 0)
    shape.lineTo(0.05, 1.05)
    shape.lineTo(-0.35, 1.05)
    shape.closePath()
    return new THREE.ExtrudeGeometry(shape, { depth: 0.06, bevelEnabled: false }).translate(0, 0, -0.03)
  }, [])
  const white = useMemo(() => new THREE.MeshStandardMaterial({ color: '#f4f5f8', roughness: 0.35, metalness: 0.15 }), [])
  const blue = useMemo(() => new THREE.MeshStandardMaterial({ color: '#2b2fd9', roughness: 0.4 }), [])

  useFrame(() => {
    const t = time()
    // Подбираем начальный угол так, чтобы к концу проезда камеры (около 12 с)
    // самолёт пролетал прямо перед колледжем
    const angle = Math.PI / 2 - 11 * SPEED + t * SPEED
    const x = CENTER.x + Math.cos(angle) * RADIUS
    const z = CENTER.z + Math.sin(angle) * RADIUS * 0.6
    const y = CENTER.y + Math.sin(t * 0.5) * 0.3
    plane.current.position.set(x, y, z)
    // Направление полёта — касательная к кругу
    const dx = -Math.sin(angle) * RADIUS
    const dz = Math.cos(angle) * RADIUS * 0.6
    plane.current.rotation.set(0, Math.atan2(-dz, dx), 0)
    plane.current.rotateX(-0.22) // крен внутрь поворота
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
      {/* Лёгкий самолёт с высоким крылом. Фюзеляж смотрит вдоль +X */}
      <mesh geometry={fuselage} rotation={[0, 0, -Math.PI / 2]} material={white} castShadow />
      {/* Синяя полоса вдоль борта */}
      <mesh position={[0.2, -0.02, 0]} rotation={[0, 0, -Math.PI / 2]} scale={[1.01, 1, 1.01]}>
        <cylinderGeometry args={[0.43, 0.4, 2.6, 24, 1, true]} />
        <meshStandardMaterial color="#2b2fd9" roughness={0.35} side={THREE.DoubleSide} />
      </mesh>
      {/* Остекление кабины */}
      <mesh position={[0.75, 0.3, 0]} scale={[0.75, 0.32, 0.42]}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshPhysicalMaterial color="#1c2a3d" metalness={0.3} roughness={0.05} clearcoat={1} />
      </mesh>
      {/* Высокое крыло с законцовками */}
      <mesh position={[0.45, 0.52, 0]} castShadow>
        <boxGeometry args={[1.1, 0.09, 7.2]} />
        <primitive object={white} attach="material" />
      </mesh>
      {[-3.62, 3.62].map((zz) => (
        <mesh key={zz} position={[0.45, 0.52, zz]}>
          <boxGeometry args={[1.1, 0.1, 0.06]} />
          <meshStandardMaterial color="#ff6b5b" />
        </mesh>
      ))}
      {/* Подкосы крыла */}
      {[-1, 1].map((sgn) => (
        <mesh key={sgn} position={[0.4, 0.05, sgn * 1.1]} rotation={[sgn * 0.95, 0, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 1.6, 6]} />
          <meshStandardMaterial color="#8a8f9c" metalness={0.6} roughness={0.4} />
        </mesh>
      ))}
      {/* Киль и стабилизатор */}
      <mesh geometry={fin} position={[-2.2, 0.15, 0]} material={blue} castShadow />
      <mesh position={[-2.25, 0.18, 0]}>
        <boxGeometry args={[0.6, 0.05, 2.4]} />
        <primitive object={white} attach="material" />
      </mesh>
      {/* Шасси */}
      {[-0.6, 0.6].map((zz) => (
        <mesh key={zz} position={[0.6, -0.62, zz]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.1, 16]} />
          <meshStandardMaterial color="#1b1d24" roughness={0.9} />
        </mesh>
      ))}
      {/* Кок винта и сам винт */}
      <mesh position={[1.75, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.16, 0.35, 16]} />
        <meshStandardMaterial color="#d5d8de" metalness={0.8} roughness={0.25} />
      </mesh>
      <group ref={propeller} position={[1.7, 0, 0]}>
        <mesh>
          <boxGeometry args={[0.04, 1.5, 0.1]} />
          <meshStandardMaterial color="#20222a" />
        </mesh>
      </group>

      {/* Трос и баннер позади самолёта */}
      <mesh position={[-3.4, -0.1, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.015, 0.015, 2, 4]} />
        <meshBasicMaterial color="#f7f6ff" />
      </mesh>
      <group position={[-8.6, -0.2, 0]}>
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
