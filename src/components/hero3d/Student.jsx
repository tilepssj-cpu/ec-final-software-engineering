import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { studentZ, walkAmount } from './timeline'

const SKIN = '#f1c7a1'
const HAIR = '#15133b'
const JACKET = '#f7f6ff'
const PANTS = '#2b2fd9'
const BACKPACK = '#ff6b5b'
const BOOK = '#ffc53d'

// Конечность: «капсула», подвешенная за верхний край, чтобы вращаться как в суставе
function Limb({ limbRef, position, length, radius, color }) {
  return (
    <group ref={limbRef} position={position}>
      <mesh position={[0, -length / 2, 0]} castShadow>
        <capsuleGeometry args={[radius, length - radius * 2, 6, 12]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
    </group>
  )
}

// Студент с рюкзаком и учебником. time — функция, которая возвращает время «фильма»
function Student({ time }) {
  const root = useRef()
  const body = useRef()
  const legL = useRef()
  const legR = useRef()
  const armL = useRef()

  useFrame(() => {
    const t = time()
    const walk = walkAmount(t)
    const phase = t * 7 // скорость шага
    root.current.position.z = studentZ(t)
    // Ноги и левая рука двигаются в противофазе; правая держит учебник
    legL.current.rotation.x = Math.sin(phase) * 0.6 * walk
    legR.current.rotation.x = -Math.sin(phase) * 0.6 * walk
    armL.current.rotation.x = -Math.sin(phase) * 0.5 * walk
    // Корпус чуть подпрыгивает на каждом шаге
    body.current.position.y = Math.abs(Math.cos(phase)) * 0.06 * walk
  })

  return (
    // Студент идёт к зданию, то есть по оси -Z: разворачиваем его спиной к камере
    <group ref={root} position={[0.9, 0, 16]} rotation={[0, Math.PI, 0]}>
      <group ref={body}>
        {/* Ноги */}
        <Limb limbRef={legL} position={[-0.17, 0.95, 0]} length={0.95} radius={0.13} color={PANTS} />
        <Limb limbRef={legR} position={[0.17, 0.95, 0]} length={0.95} radius={0.13} color={PANTS} />
        {/* Кроссовки двигаются вместе с ногами — они внутри Limb не нужны, хватит капсул */}

        {/* Туловище в куртке */}
        <mesh position={[0, 1.35, 0]} castShadow>
          <capsuleGeometry args={[0.3, 0.55, 6, 16]} />
          <meshStandardMaterial color={JACKET} roughness={0.8} />
        </mesh>

        {/* Рюкзак на спине (спина смотрит на +Z после разворота группы) */}
        <mesh position={[0, 1.4, -0.32]} castShadow>
          <capsuleGeometry args={[0.2, 0.3, 6, 12]} />
          <meshStandardMaterial color={BACKPACK} roughness={0.6} />
        </mesh>
        {/* Лямки рюкзака */}
        {[-0.16, 0.16].map((x) => (
          <mesh key={x} position={[x, 1.5, -0.05]} rotation={[0.15, 0, 0]}>
            <boxGeometry args={[0.06, 0.6, 0.56]} />
            <meshStandardMaterial color="#c7362a" />
          </mesh>
        ))}

        {/* Левая рука машет при ходьбе */}
        <Limb limbRef={armL} position={[-0.38, 1.68, 0]} length={0.72} radius={0.09} color={JACKET} />

        {/* Правая рука согнута и держит учебник у груди */}
        <group position={[0.38, 1.68, 0]} rotation={[-1.1, 0, -0.25]}>
          <mesh position={[0, -0.3, 0]} castShadow>
            <capsuleGeometry args={[0.09, 0.45, 6, 12]} />
            <meshStandardMaterial color={JACKET} roughness={0.8} />
          </mesh>
        </group>
        <group position={[0.12, 1.38, 0.38]} rotation={[0.2, 0, 0.1]}>
          <mesh castShadow>
            <boxGeometry args={[0.5, 0.64, 0.1]} />
            <meshStandardMaterial color={BOOK} roughness={0.5} />
          </mesh>
          {/* Корешок учебника */}
          <mesh position={[-0.25, 0, 0]}>
            <boxGeometry args={[0.04, 0.64, 0.11]} />
            <meshStandardMaterial color="#15133b" />
          </mesh>
        </group>

        {/* Голова и волосы */}
        <mesh position={[0, 2.08, 0]} castShadow>
          <sphereGeometry args={[0.24, 24, 24]} />
          <meshStandardMaterial color={SKIN} roughness={0.7} />
        </mesh>
        <mesh position={[0, 2.16, -0.03]} castShadow>
          <sphereGeometry args={[0.255, 24, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={HAIR} roughness={0.9} />
        </mesh>
      </group>
    </group>
  )
}

export default Student
