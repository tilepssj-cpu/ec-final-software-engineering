import { useRef, useCallback } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import College from './College'
import Student from './Student'
import Plane from './Plane'
import Surroundings from './Surroundings'
import { studentZ, WALK_DURATION, FINAL_TIME, easeInOutCubic, clamp01 } from './timeline'

const FOG_COLOR = '#c9b4ff'

// Кинокамера: сначала летит за студентом, потом поднимается и показывает колледж целиком
function CameraRig({ time }) {
  const look = useRef(new THREE.Vector3())
  const pointer = useRef({ x: 0, y: 0 })
  const follow = new THREE.Vector3()
  const final = new THREE.Vector3(10, 5.4, 17)
  const followLook = new THREE.Vector3()
  const finalLook = new THREE.Vector3(-0.5, 5.6, -8)

  // camera и size берём из аргумента useFrame — так в three.js принято менять камеру каждый кадр
  useFrame((state) => {
    const { camera, size } = state
    const t = time()
    const z = studentZ(t)
    // Камера идёт сбоку-сзади студента и чуть поднимается
    follow.set(4.6, 1.6 + clamp01(t / WALK_DURATION) * 1.6, z + 8.5)
    followLook.set(0.4, 2.2, z - 6)
    // Плавный переход к общему плану
    const k = easeInOutCubic(clamp01((t - (WALK_DURATION - 3.5)) / (FINAL_TIME - WALK_DURATION + 3.5)))
    camera.position.lerpVectors(follow, final, k)
    look.current.lerpVectors(followLook, finalLook, k)

    // На общем плане камера слегка следует за мышью — «живой» кадр
    pointer.current.x += (state.pointer.x - pointer.current.x) * 0.03
    pointer.current.y += (state.pointer.y - pointer.current.y) * 0.03
    camera.position.x += pointer.current.x * 1.2 * k
    camera.position.y += pointer.current.y * 0.5 * k
    camera.lookAt(look.current)

    // На широком экране сдвигаем кадр вправо, чтобы слева было место для текста
    const wide = size.width / size.height > 1.15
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
      <fog attach="fog" args={[FOG_COLOR, 30, 95]} />
      <hemisphereLight args={['#c7c3ff', '#3d356e', 1.1]} />
      {/* Низкое закатное солнце — длинные тени */}
      <directionalLight
        position={[-22, 16, 14]}
        intensity={2.6}
        color="#ffd2a1"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
        shadow-camera-far={80}
        shadow-bias={-0.0005}
      />
      <ambientLight intensity={0.25} />

      <CameraRig time={time} />
      <Surroundings />
      <College time={time} />
      <Student time={time} />
      <Plane time={time} />
    </>
  )
}

// Первый экран в 3D. Холст прозрачный: небо — это CSS-градиент под ним
function Hero3D() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const small = window.innerWidth < 700

  return (
    <Canvas
      className="hero3d__canvas"
      shadows={!small}
      dpr={small ? [1, 1.5] : [1, 1.75]}
      camera={{ fov: 42, near: 0.1, far: 200, position: [3.4, 1.9, 21] }}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      aria-hidden="true"
    >
      <Scene reducedMotion={reducedMotion} />
    </Canvas>
  )
}

export default Hero3D
