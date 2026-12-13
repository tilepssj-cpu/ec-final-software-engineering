import { useMemo } from 'react'

// Простое «низкополигональное» дерево: ствол и две кроны-конуса
function Tree({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.8, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.22, 1.6, 8]} />
        <meshStandardMaterial color="#5a3d2e" roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.3, 0]} castShadow>
        <coneGeometry args={[1.1, 2.2, 8]} />
        <meshStandardMaterial color="#2f6b5a" roughness={0.8} flatShading />
      </mesh>
      <mesh position={[0, 3.3, 0]} castShadow>
        <coneGeometry args={[0.8, 1.7, 8]} />
        <meshStandardMaterial color="#3a8068" roughness={0.8} flatShading />
      </mesh>
    </group>
  )
}

// Фонарь с тёплым светом
function Lamp({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.6, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.07, 3.2, 8]} />
        <meshStandardMaterial color="#15133b" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, 3.25, 0]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#ffe2a0" emissive="#ffc53d" emissiveIntensity={2.2} />
      </mesh>
    </group>
  )
}

// Облако из нескольких сфер
function Cloud({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      {[[0, 0, 0, 1.6], [1.6, -0.2, 0.2, 1.2], [-1.5, -0.3, 0, 1.1], [0.6, 0.7, -0.2, 1.1]].map(([x, y, z, r]) => (
        <mesh key={`${x}${y}`} position={[x, y, z]}>
          <sphereGeometry args={[r, 16, 12]} />
          <meshStandardMaterial color="#ffffff" roughness={1} transparent opacity={0.85} />
        </mesh>
      ))}
    </group>
  )
}

// Земля, дорога к колледжу, деревья, фонари, облака и город на горизонте
function Surroundings() {
  // Разметка дороги: штрихи через равные промежутки
  const dashes = useMemo(() => Array.from({ length: 14 }, (_, i) => 24 - i * 2.4), [])
  const trees = [
    [-6, 0, 10, 1.1], [-7.5, 0, 4, 1.3], [-6.5, 0, -1, 1], [12, 0, 6, 1.2], [8.5, 0, -1, 1],
    [-14, 0, 14, 1.4], [15, 0, 13, 1.3], [-20, 0, 2, 1.6], [21, 0, 4, 1.5], [-24, 0, -18, 1.8], [25, 0, -16, 1.7],
  ]
  const lamps = [[-2.6, 0, 12], [2.6, 0, 6], [-2.6, 0, 0], [2.6, 0, 18]]
  // Силуэт города вдали — для глубины кадра
  const skyline = useMemo(
    () => Array.from({ length: 18 }, (_, i) => ({ x: -60 + i * 7 + ((i * 37) % 5), h: 6 + ((i * 53) % 14), w: 4 + ((i * 29) % 4) })),
    []
  )

  return (
    <group>
      {/* Земля */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[300, 300]} />
        <meshStandardMaterial color="#7a76c9" roughness={1} />
      </mesh>
      {/* Газон по сторонам от дороги */}
      {[-1, 1].map((side) => (
        <mesh key={side} rotation={[-Math.PI / 2, 0, 0]} position={[side * 9, 0.01, 8]} receiveShadow>
          <planeGeometry args={[12, 34]} />
          <meshStandardMaterial color="#4f8a72" roughness={1} />
        </mesh>
      ))}
      {/* Дорога */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 9]} receiveShadow>
        <planeGeometry args={[4.4, 30]} />
        <meshStandardMaterial color="#2a2860" roughness={0.9} />
      </mesh>
      {dashes.map((z) => (
        <mesh key={z} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, z]}>
          <planeGeometry args={[0.16, 1.2]} />
          <meshStandardMaterial color="#ffc53d" emissive="#ffc53d" emissiveIntensity={0.3} />
        </mesh>
      ))}
      {/* Площадь перед колледжем */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, -4.5]} receiveShadow>
        <planeGeometry args={[40, 7]} />
        <meshStandardMaterial color="#c9c6ee" roughness={0.9} />
      </mesh>

      {trees.map(([x, y, z, s]) => (
        <Tree key={`${x}${z}`} position={[x, y, z]} scale={s} />
      ))}
      {lamps.map(([x, y, z]) => (
        <Lamp key={`${x}${z}`} position={[x, y, z]} />
      ))}

      {skyline.map((b) => (
        <mesh key={b.x} position={[b.x, b.h / 2, -55]}>
          <boxGeometry args={[b.w, b.h, 4]} />
          <meshStandardMaterial color="#5d58c4" roughness={1} />
        </mesh>
      ))}

      <Cloud position={[-18, 17, -20]} scale={1.4} />
      <Cloud position={[14, 20, -28]} scale={1.8} />
      <Cloud position={[30, 15, -10]} scale={1.2} />
      <Cloud position={[-34, 22, -34]} scale={2} />
    </group>
  )
}

export default Surroundings
