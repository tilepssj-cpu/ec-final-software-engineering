import { useMemo } from 'react'
import * as THREE from 'three'
import { makeTextTexture } from './textTexture'

const FLOOR = 3.8 // высота этажа, м
const FRONT_Z = -8 // линия фасада

// Материалы общие для всего здания
function useMaterials() {
  return useMemo(
    () => ({
      // Стекло отражает небо (карта окружения) и пропускает свет из комнат
      glass: new THREE.MeshPhysicalMaterial({
        color: '#a9c2d6', metalness: 0.1, roughness: 0.04, transparent: true, opacity: 0.42,
        envMapIntensity: 1.6, clearcoat: 1, clearcoatRoughness: 0.03,
      }),
      concrete: new THREE.MeshStandardMaterial({ color: '#e9e7e2', roughness: 0.78 }),
      darkPanel: new THREE.MeshStandardMaterial({ color: '#2b2e38', roughness: 0.5, metalness: 0.4 }),
      aluminium: new THREE.MeshStandardMaterial({ color: '#4a4f5c', roughness: 0.35, metalness: 0.8 }),
      wood: new THREE.MeshStandardMaterial({ color: '#a8754a', roughness: 0.7 }),
    }),
    [],
  )
}

// Комнаты за стеклом: тёплый свет, потолочные светильники, где-то опущены шторы
function makeInteriorTexture(floors, bays, seed) {
  const W = 64 * bays
  const H = 128 * floors
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  let s = seed
  const r = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
  for (let f = 0; f < floors; f++) {
    const y = H - (f + 1) * 128
    for (let b = 0; b < bays; b++) {
      const x = b * 64
      const lit = r() > 0.22
      const g = ctx.createLinearGradient(0, y, 0, y + 128)
      if (lit) {
        g.addColorStop(0, '#fff1d0')
        g.addColorStop(0.18, '#f2c98f')
        g.addColorStop(1, '#8a6247')
      } else {
        g.addColorStop(0, '#5d6473')
        g.addColorStop(1, '#2c303a')
      }
      ctx.fillStyle = g
      ctx.fillRect(x, y, 64, 128)
      // Шторы-жалюзи в части окон
      if (r() > 0.7) {
        ctx.fillStyle = lit ? 'rgba(240, 226, 200, .85)' : 'rgba(150, 156, 168, .8)'
        ctx.fillRect(x, y, 64, 30 + r() * 60)
      }
      // Силуэты мебели внизу
      ctx.fillStyle = 'rgba(40, 30, 28, .45)'
      ctx.fillRect(x + 6 + r() * 20, y + 92, 24 + r() * 16, 36)
    }
    // Потолочная линия светильников
    ctx.fillStyle = 'rgba(255, 252, 240, .9)'
    ctx.fillRect(0, y + 6, W, 4)
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

// Стеклянный фасад: комнаты, стекло, тонкие алюминиевые стойки и белые плиты перекрытий
function GlassFacade({ width, floors, position, bay = 1.6, seed = 3, materials, slabs = true }) {
  const height = floors * FLOOR
  const bays = Math.round(width / bay)
  const interior = useMemo(() => makeInteriorTexture(floors, bays, seed), [floors, bays, seed])
  const mullions = useMemo(() => {
    const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.06, height, 0.12), materials.aluminium, bays + 1)
    const m = new THREE.Matrix4()
    for (let i = 0; i <= bays; i++) {
      m.makeTranslation(-width / 2 + (i * width) / bays, height / 2, 0.02)
      mesh.setMatrixAt(i, m)
    }
    return mesh
  }, [bays, height, width, materials])

  return (
    <group position={position}>
      {/* комнаты в глубине */}
      <mesh position={[0, height / 2, -0.9]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial map={interior} toneMapped={false} color="#d9cfc4" />
      </mesh>
      <mesh position={[0, height / 2, 0]} material={materials.glass}>
        <planeGeometry args={[width, height]} />
      </mesh>
      <primitive object={mullions} />
      {slabs &&
        Array.from({ length: floors + 1 }, (_, i) => (
          <mesh key={i} position={[0, i * FLOOR, 0.15]} material={materials.concrete} castShadow receiveShadow>
            <boxGeometry args={[width + 0.3, i === floors ? 0.7 : 0.38, 0.5]} />
          </mesh>
        ))}
    </group>
  )
}

function Box({ args, position, material }) {
  return (
    <mesh position={position} material={material} castShadow receiveShadow>
      <boxGeometry args={args} />
    </mesh>
  )
}

// Современное здание колледжа: панорамное остекление, консоль над входом,
// высокий корпус слева, вывеска на крыше
function ModernCollege() {
  const mat = useMaterials()
  const sign = useMemo(
    () => makeTextTexture('ENGINEERING COLLEGE', { width: 2048, height: 200, bg: null, color: '#ffffff', size: 150 }),
    [],
  )

  const mainW = 28
  const upperFloors = 2
  const groundH = FLOOR
  const upperH = upperFloors * FLOOR

  return (
    <group>
      {/* ===== Главный корпус ===== */}
      {/* Первый этаж утоплен: стеклянный вестибюль */}
      <Box args={[mainW - 2, groundH, 11]} position={[0, groundH / 2, FRONT_Z - 8]} material={mat.concrete} />
      <GlassFacade width={mainW - 2} floors={1} position={[0, 0, FRONT_Z - 1.5]} bay={2.2} seed={5} materials={mat} slabs={false} />
      {/* Колонны под консолью */}
      {[-10, -3.5, 3.5, 10].map((x) => (
        <Box key={x} args={[0.45, groundH, 0.45]} position={[x, groundH / 2, FRONT_Z - 0.4]} material={mat.concrete} />
      ))}
      {/* Верхние этажи нависают над входом */}
      <Box args={[mainW, upperH, 13]} position={[0, groundH + upperH / 2, FRONT_Z - 7.5]} material={mat.concrete} />
      <GlassFacade width={mainW} floors={upperFloors} position={[0, groundH, FRONT_Z]} seed={9} materials={mat} />
      {/* Деревянный потолок консоли — тёплый акцент */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, groundH - 0.2, FRONT_Z - 0.75]}>
        <planeGeometry args={[mainW, 1.6]} />
        <primitive object={mat.wood} attach="material" />
      </mesh>
      {/* Вход: тёмный портал с дверями */}
      <Box args={[5, 3.1, 0.3]} position={[0.6, 1.55, FRONT_Z - 1.35]} material={mat.darkPanel} />
      {/* Стеклянные двери: тёплый свет вестибюля за стеклом и тонкие рамы */}
      <mesh position={[0.6, 1.3, FRONT_Z - 1.18]}>
        <planeGeometry args={[3.2, 2.6]} />
        <meshStandardMaterial color="#6b5544" emissive="#e8b77e" emissiveIntensity={0.55} />
      </mesh>
      <mesh position={[0.6, 1.3, FRONT_Z - 1.12]} material={mat.glass}>
        <planeGeometry args={[3.2, 2.6]} />
      </mesh>
      {[-1, 0, 1].map((i) => (
        <Box key={i} args={[0.07, 2.6, 0.08]} position={[0.6 + i * 1.6, 1.3, FRONT_Z - 1.1]} material={mat.aluminium} />
      ))}
      <Box args={[3.3, 0.08, 0.08]} position={[0.6, 2.6, FRONT_Z - 1.1]} material={mat.aluminium} />
      {/* Вывеска на крыше: отдельные белые буквы на тонкой раме */}
      <Box args={[17, 0.08, 0.08]} position={[0, groundH + upperH + 0.45, FRONT_Z + 0.1]} material={mat.aluminium} />
      <mesh position={[0, groundH + upperH + 1.25, FRONT_Z + 0.12]}>
        <planeGeometry args={[17, 1.66]} />
        <meshStandardMaterial map={sign} transparent emissive="#ffffff" emissiveMap={sign} emissiveIntensity={0.35} />
      </mesh>

      {/* ===== Высокий корпус слева, с тёмным стеклом ===== */}
      <Box args={[10, 5 * FLOOR, 14]} position={[-19, (5 * FLOOR) / 2, FRONT_Z - 9.95]} material={mat.darkPanel} />
      <GlassFacade width={10} floors={5} position={[-19, 0, FRONT_Z - 1.95]} bay={1.25} seed={21} materials={mat} />

      {/* ===== Низкое крыло справа ===== */}
      <Box args={[12, 2 * FLOOR, 12]} position={[20, FLOOR, FRONT_Z - 8.95]} material={mat.concrete} />
      <GlassFacade width={12} floors={2} position={[20, 0, FRONT_Z - 1.95]} bay={2} seed={33} materials={mat} />
    </group>
  )
}

export default ModernCollege
