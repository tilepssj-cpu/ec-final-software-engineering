import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { makeTextTexture } from './textTexture'

const WALL = '#f2f0ff'
const ROOF = '#15133b'
const ACCENT = '#2b2fd9'
const WINDOW_LIT = '#ffc53d'

// Окно: тёмная рама и светящееся стекло
function Window({ position, lit = true }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <boxGeometry args={[1.1, 1.5, 0.12]} />
        <meshStandardMaterial color={ROOF} />
      </mesh>
      <mesh position={[0, 0, 0.07]}>
        <planeGeometry args={[0.9, 1.3]} />
        <meshStandardMaterial
          color={lit ? WINDOW_LIT : '#3b3f9e'}
          emissive={lit ? WINDOW_LIT : '#000'}
          emissiveIntensity={lit ? 1.4 : 0}
        />
      </mesh>
    </group>
  )
}

// Треугольный фронтон над колоннами
function Pediment({ width, height, depth, position }) {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(-width / 2, 0)
    shape.lineTo(width / 2, 0)
    shape.lineTo(0, height)
    shape.closePath()
    const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false })
    g.translate(0, 0, -depth / 2)
    return g
  }, [width, height, depth])
  return (
    <mesh geometry={geometry} position={position} castShadow receiveShadow>
      <meshStandardMaterial color={WALL} />
    </mesh>
  )
}

// Флаг, который колышется на ветру
function Flag({ position, time }) {
  const mesh = useRef()
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(1.8, 1.1, 16, 4)
    g.translate(0.9, 0, 0)
    return g
  }, [])
  const base = useMemo(() => geometry.attributes.position.array.slice(), [geometry])

  useFrame(() => {
    // Геометрию берём через ref на mesh, а не из useMemo — её меняем каждый кадр
    const g = mesh.current.geometry
    const pos = g.attributes.position
    const t = time()
    for (let i = 0; i < pos.count; i++) {
      const x = base[i * 3]
      // Чем дальше от древка, тем сильнее волна
      pos.setZ(i, Math.sin(x * 3 - t * 4) * 0.12 * x)
    }
    pos.needsUpdate = true
    g.computeVertexNormals()
  })

  return (
    <group position={position}>
      <mesh castShadow>
        <cylinderGeometry args={[0.05, 0.05, 4, 8]} />
        <meshStandardMaterial color="#c9c7e8" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh ref={mesh} geometry={geometry} position={[0.05, 1.4, 0]} castShadow>
        <meshStandardMaterial color="#ff6b5b" side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

// Здание колледжа: центральный корпус с колоннами и два крыла
function College({ position = [0, 0, -12], time }) {
  const sign = useMemo(() => makeTextTexture('ИНЖЕНЕРНЫЙ КОЛЛЕДЖ', { bg: ACCENT, color: '#ffc53d', size: 84 }), [])

  const columns = [-4.5, -2.7, -0.9, 0.9, 2.7, 4.5]
  const floors = [2.2, 4.8, 7.4]

  return (
    <group position={position}>
      {/* Центральный корпус */}
      <mesh position={[0, 5, 0]} castShadow receiveShadow>
        <boxGeometry args={[12, 10, 8]} />
        <meshStandardMaterial color={WALL} roughness={0.85} />
      </mesh>
      {/* Карниз и крыша */}
      <mesh position={[0, 10.15, 0.2]} castShadow>
        <boxGeometry args={[12.8, 0.3, 8.6]} />
        <meshStandardMaterial color={ROOF} />
      </mesh>

      {/* Крылья здания */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 12, 0, -1]}>
          <mesh position={[0, 4, 0]} castShadow receiveShadow>
            <boxGeometry args={[12, 8, 6]} />
            <meshStandardMaterial color={WALL} roughness={0.85} />
          </mesh>
          <mesh position={[0, 8.12, 0]} castShadow>
            <boxGeometry args={[12.4, 0.25, 6.4]} />
            <meshStandardMaterial color={ROOF} />
          </mesh>
          {/* Окна крыльев: по 4 в ряд, 2 этажа */}
          {[2.2, 5.2].map((y) =>
            [-4.2, -1.4, 1.4, 4.2].map((x) => (
              <Window key={`${x}-${y}`} position={[x, y, 3.06]} lit={(x + y) % 3 !== 0} />
            ))
          )}
          {/* Синяя полоса — фирменный цвет */}
          <mesh position={[0, 7.3, 3.02]}>
            <boxGeometry args={[12, 0.35, 0.05]} />
            <meshStandardMaterial color={ACCENT} />
          </mesh>
        </group>
      ))}

      {/* Портик: колонны, фронтон */}
      <group position={[0, 0, 5]}>
        {columns.map((x) => (
          <mesh key={x} position={[x, 3.9, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.38, 0.45, 7, 20]} />
            <meshStandardMaterial color="#ffffff" roughness={0.6} />
          </mesh>
        ))}
        <mesh position={[0, 7.6, 0]} castShadow>
          <boxGeometry args={[11, 0.6, 2.4]} />
          <meshStandardMaterial color={WALL} />
        </mesh>
        {/* Вывеска на антаблементе */}
        <mesh position={[0, 7.6, 1.22]}>
          <planeGeometry args={[9, 0.56]} />
          <meshStandardMaterial map={sign} emissive="#ffffff" emissiveMap={sign} emissiveIntensity={0.35} />
        </mesh>
        <Pediment width={11.6} height={2.4} depth={2.4} position={[0, 7.9, 0]} />
        {/* Круглое окно во фронтоне */}
        <mesh position={[0, 8.9, 1.21]}>
          <circleGeometry args={[0.55, 32]} />
          <meshStandardMaterial color={WINDOW_LIT} emissive={WINDOW_LIT} emissiveIntensity={1.2} />
        </mesh>
        {/* Ступени */}
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[0, 0.15 + i * 0.3, 1.8 - i * 0.6]} receiveShadow castShadow>
            <boxGeometry args={[11 - i * 0.6, 0.3, 1.2]} />
            <meshStandardMaterial color="#dcd9f5" />
          </mesh>
        ))}
      </group>

      {/* Окна центрального корпуса за колоннами */}
      {floors.map((y) =>
        [-3.6, -1.8, 0, 1.8, 3.6].map((x) => (
          <Window key={`c${x}-${y}`} position={[x, y, 4.06]} lit={y < 7 || x === 0} />
        ))
      )}
      {/* Большая дверь */}
      <mesh position={[0, 1.6, 4.07]}>
        <planeGeometry args={[2, 3.2]} />
        <meshStandardMaterial color="#ffd27a" emissive="#ffb84d" emissiveIntensity={1.1} />
      </mesh>

      <Flag position={[0, 12.3, 1]} time={time} />
    </group>
  )
}

export default College
