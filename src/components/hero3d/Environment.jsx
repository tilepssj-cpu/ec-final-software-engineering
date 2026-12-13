import { useEffect, useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Sky } from 'three/examples/jsm/objects/Sky.js'
import { Tree } from '@dgreenheck/ez-tree'
import { SUN } from './sun'


// Небо с физическим рассеянием света. Оно же даёт отражения в стёклах колледжа
function SkyDome() {
  const gl = useThree((state) => state.gl)
  const { sky, environment } = useMemo(() => {
    const s = new Sky()
    s.scale.setScalar(450)
    const u = s.material.uniforms
    u.turbidity.value = 6
    u.rayleigh.value = 2.2
    u.mieCoefficient.value = 0.006
    u.mieDirectionalG.value = 0.82
    u.sunPosition.value.copy(SUN)
    // Карта окружения из неба: по ней считаются отражения в стёклах и мягкий свет
    const pmrem = new THREE.PMREMGenerator(gl)
    const envScene = new THREE.Scene()
    envScene.add(s.clone())
    const target = pmrem.fromScene(envScene, 0.02)
    pmrem.dispose()
    return { sky: s, environment: target }
  }, [gl])

  useEffect(() => () => environment.dispose(), [environment])

  return (
    <>
      <primitive object={sky} />
      {/* attach="environment" — текстура становится scene.environment */}
      <primitive object={environment.texture} attach="environment" />
    </>
  )
}

// Текстура из шума на canvas: трава, плитка — без загрузки картинок
function makeCanvasTexture(size, paint, repeat) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  paint(canvas.getContext('2d'), size)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(repeat[0], repeat[1])
  tex.anisotropy = 8
  return tex
}

// Детерминированный «случайный» генератор, чтобы картинка была одинаковой при каждой загрузке
function random(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function useGroundTextures() {
  return useMemo(() => {
    const grass = makeCanvasTexture(512, (ctx, n) => {
      const r = random(7)
      ctx.fillStyle = '#4d6b34'
      ctx.fillRect(0, 0, n, n)
      for (let i = 0; i < 26000; i++) {
        const g = 70 + r() * 70
        ctx.fillStyle = `rgba(${40 + r() * 40}, ${g + 20}, ${30 + r() * 25}, ${0.35 + r() * 0.4})`
        ctx.fillRect(r() * n, r() * n, 1 + r() * 2, 2 + r() * 4)
      }
    }, [60, 60])
    const tiles = makeCanvasTexture(512, (ctx, n) => {
      const r = random(11)
      const step = n / 8
      for (let y = 0; y < 8; y++) {
        for (let x = 0; x < 8; x++) {
          const v = 196 + r() * 22
          ctx.fillStyle = `rgb(${v}, ${v - 2}, ${v - 8})`
          ctx.fillRect(x * step, y * step, step, step)
        }
      }
      ctx.strokeStyle = 'rgba(90, 88, 84, .55)'
      ctx.lineWidth = 2
      for (let i = 0; i <= 8; i++) {
        ctx.beginPath(); ctx.moveTo(i * step, 0); ctx.lineTo(i * step, n); ctx.stroke()
        ctx.beginPath(); ctx.moveTo(0, i * step); ctx.lineTo(n, i * step); ctx.stroke()
      }
    }, [1, 1])
    return { grass, tiles }
  }, [])
}

// Плитка с повтором, зависящим от размера площадки (1 плитка = 0,6 м)
function Paving({ texture, width, depth, position }) {
  const map = useMemo(() => {
    const t = texture.clone()
    t.needsUpdate = true
    t.repeat.set(width / 4.8, depth / 4.8)
    return t
  }, [texture, width, depth])
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={position} receiveShadow>
      <planeGeometry args={[width, depth]} />
      <meshStandardMaterial map={map} roughness={0.85} />
    </mesh>
  )
}

// Настоящие деревья: генератор ez-tree строит ствол, ветви и листья
const TREES = [
  { preset: 'Oak Medium', seed: 12, position: [-27, 0, 9], scale: 0.4 },
  { preset: 'Aspen Medium', seed: 4, position: [15, 0, 8], scale: 0.4 },
  { preset: 'Oak Medium', seed: 31, position: [-21, 0, -2], scale: 0.46 },
  { preset: 'Ash Medium', seed: 22, position: [25, 0, -3], scale: 0.46 },
]

function Trees() {
  const trees = useMemo(
    () =>
      TREES.map(({ preset, seed, position, scale }) => {
        const tree = new Tree()
        tree.loadPreset(preset)
        tree.options.seed = seed
        tree.generate()
        tree.position.set(...position)
        tree.scale.setScalar(scale)
        tree.traverse((o) => {
          if (o.isMesh) {
            o.castShadow = true
            o.receiveShadow = true
          }
        })
        return tree
      }),
    [],
  )
  return trees.map((tree, i) => <primitive key={i} object={tree} />)
}

function Environment() {
  const { grass, tiles } = useGroundTextures()
  return (
    <>
      <SkyDome />
      {/* Газон */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[400, 400]} />
        <meshStandardMaterial map={grass} roughness={1} />
      </mesh>
      {/* Дорожка к колледжу и площадь перед входом */}
      <Paving texture={tiles} width={3.6} depth={30} position={[0.6, 0.01, 8]} />
      <Paving texture={tiles} width={30} depth={8} position={[0, 0.012, -4]} />
      {/* Бордюры вдоль дорожки */}
      {[-1.25, 2.45].map((x) => (
        <mesh key={x} position={[x, 0.06, 8]} castShadow receiveShadow>
          <boxGeometry args={[0.14, 0.12, 30]} />
          <meshStandardMaterial color="#b9b6ae" roughness={0.8} />
        </mesh>
      ))}
      <Trees />
    </>
  )
}

export default Environment
