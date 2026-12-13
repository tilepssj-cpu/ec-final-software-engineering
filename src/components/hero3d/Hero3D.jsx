import { Suspense, useRef, useCallback } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import ModernCollege from './ModernCollege'
import Student from './Student'
import Plane from './Plane'
import Environment from './Environment'
import { SUN } from './sun'
import { studentZ, WALK_DURATION, FINAL_TIME, easeInOutCubic, clamp01 } from './timeline'

const FOG_COLOR = '#d9c4b8' // тёплая вечерняя дымка у горизонта

// Кинокамера: сначала летит за студентом, потом поднимается и показывает колледж целиком
function CameraRig({ time }) {
  const look = useRef(new THREE.Vector3())
  const pointer = useRef({ x: 0, y: 0 })
  const follow = new THREE.Vector3()
  // Общий план: на широком экране — всё здание справа от текста,
  // на телефоне — ближе, чтобы студент у входа был виден под текстом
  const finalWide = new THREE.Vector3(-1, 3, 30)
  const finalLookWide = new THREE.Vector3(-5, 5.4, -8)
  const finalNarrow = new THREE.Vector3(2.4, 1.3, 9.5)
  const finalLookNarrow = new THREE.Vector3(0.2, 5.2, -8)
  const followLook = new THREE.Vector3()

  // camera и size берём из аргумента useFrame — так в three.js принято менять камеру каждый кадр
  useFrame((state) => {
    const { camera, size } = state
    const t = time()
    const z = studentZ(t)
    // Камера идёт сбоку-сзади студента и чуть поднимается
    follow.set(3.2, 1.55, z + 5)
    followLook.set(0.4, 1.7, z - 8)
    // Плавный переход к общему плану
    const k = easeInOutCubic(clamp01((t - (WALK_DURATION - 3.5)) / (FINAL_TIME - WALK_DURATION + 3.5)))
    const wide = size.width / size.height > 1.15
    camera.position.lerpVectors(follow, wide ? finalWide : finalNarrow, k)
    look.current.lerpVectors(followLook, wide ? finalLookWide : finalLookNarrow, k)

    // На общем плане камера слегка следует за мышью — «живой» кадр
    pointer.current.x += (state.pointer.x - pointer.current.x) * 0.03
    pointer.current.y += (state.pointer.y - pointer.current.y) * 0.03
    camera.position.x += pointer.current.x * 1.2 * k
    camera.position.y += pointer.current.y * 0.5 * k
    camera.lookAt(look.current)

    // На широком экране сдвигаем кадр вправо, чтобы слева было место для текста
    const shift = wide ? -size.width * 0.2 : 0
    camera.setViewOffset(size.width, size.height, shift, 0, size.width, size.height)
  })
  return null
}

function Scene({ reducedMotion }) {
  const start = useRef(null)
  // Время «фильма» в секундах. При «уменьшить движение» сразу показываем финальный кадр
  const timeRef = useRef(reducedMotion ? FINAL_TIME : 0)
  useFrame(({ clock }) => {
    if (reducedMotion) return
    if (start.current === null) start.current = clock.elapsedTime
    timeRef.current = clock.elapsedTime - start.current
  })
  const time = useCallback(() => timeRef.current, [])

  return (
    <>
      <fog attach="fog" args={[FOG_COLOR, 45, 160]} />
      {/* Низкое вечернее солнце — длинные мягкие тени */}
      <directionalLight
        position={SUN.clone().multiplyScalar(60).toArray()}
        intensity={2.4}
        color="#ffd7ae"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-35}
        shadow-camera-right={35}
        shadow-camera-top={30}
        shadow-camera-bottom={-25}
        shadow-camera-far={140}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />
      <hemisphereLight args={['#bcd3f0', '#4a5a36', 0.35]} />

      <CameraRig time={time} />
      <Environment />
      <ModernCollege />
      <Student time={time} />
      <Plane time={time} />
    </>
  )
}

// Первый экран в 3D. Небо, солнце и отражения в стёклах считает three.js
function Hero3D() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const small = window.innerWidth < 700

  return (
    <Canvas
      className="hero3d__canvas"
      shadows={!small}
      dpr={small ? [1, 1.5] : [1, 1.75]}
      camera={{ fov: 40, near: 0.1, far: 600, position: [3.2, 1.55, 17] }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 0.9 }}
      aria-hidden="true"
    >
      {/* Пока грузится модель студента, сцена не стартует — «фильм» начинается целиком */}
      <Suspense fallback={null}>
        <Scene reducedMotion={reducedMotion} />
      </Suspense>
    </Canvas>
  )
}

export default Hero3D
