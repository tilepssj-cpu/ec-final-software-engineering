import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import * as THREE from 'three'
import { studentZ, WALK_DURATION } from './timeline'
import { retargetClip } from './retarget'

const BASE = import.meta.env.BASE_URL
// Модель человека со скелетом и отдельный файл с движениями (ходьба и стойка).
// Источник — примеры three.js (персонажи и анимации Mixamo), см. README
const MODEL_URL = `${BASE}models/student.glb`
const ANIMS_URL = `${BASE}models/anims.glb`
const X = 0.9 // студент идёт чуть правее середины дорожки

// Учебник в руке: обложка, страницы и корешок
function makeBook() {
  const book = new THREE.Group()
  const cover = new THREE.MeshStandardMaterial({ color: '#2b2fd9', roughness: 0.55 })
  const pages = new THREE.MeshStandardMaterial({ color: '#f4efe2', roughness: 0.9 })
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.235, 0.03), [pages, cover, pages, pages, cover, cover])
  body.castShadow = true
  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.235, 0.032), cover)
  spine.position.x = -0.087
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.03, 0.031), new THREE.MeshStandardMaterial({ color: '#ffc53d' }))
  stripe.position.y = 0.06
  book.add(body, spine, stripe)
  return book
}

// Рюкзак за спиной: скруглённый корпус и клапан
function makeBackpack() {
  const pack = new THREE.Group()
  const fabric = new THREE.MeshStandardMaterial({ color: '#23264a', roughness: 0.85 })
  const shape = new THREE.Shape()
  const w = 0.27, h = 0.36, r = 0.07
  shape.moveTo(-w / 2 + r, -h / 2)
  shape.lineTo(w / 2 - r, -h / 2)
  shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r)
  shape.lineTo(w / 2, h / 2 - r)
  shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2)
  shape.lineTo(-w / 2 + r, h / 2)
  shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r)
  shape.lineTo(-w / 2, -h / 2 + r)
  shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2)
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.03, bevelSegments: 4 })
  const body = new THREE.Mesh(geo, fabric)
  body.castShadow = true
  const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.12, 0.04), new THREE.MeshStandardMaterial({ color: '#2b2fd9', roughness: 0.8 }))
  pocket.position.set(0, -0.08, -0.04)
  body.position.z = -0.17 // за спиной
  pocket.position.z = -0.2
  pack.add(body, pocket)
  return pack
}

function Student({ time }) {
  const root = useRef()
  const gltf = useLoader(GLTFLoader, MODEL_URL)
  const anims = useLoader(GLTFLoader, ANIMS_URL)

  // Масштабируем модель к нужному росту и находим кости для учебника и рюкзака
  const { scene, mixer, walk, idle } = useMemo(() => {
    const model = gltf.scene
    model.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true
        o.receiveShadow = true
        o.frustumCulled = false
      }
    })
    model.updateMatrixWorld(true)

    const hand = model.getObjectByName('mixamorigLeftHand')
    const spine = model.getObjectByName('mixamorigSpine2')
    // Предметы крепим к костям; кости внутри уменьшенной модели — компенсируем масштаб
    const attach = (bone, object, position, rotation) => {
      if (!bone) return
      const s = new THREE.Vector3()
      bone.getWorldScale(s)
      object.scale.setScalar(1 / s.x)
      object.position.copy(position).multiplyScalar(1 / s.x)
      object.rotation.set(...rotation)
      bone.add(object)
    }
    attach(hand, makeBook(), new THREE.Vector3(0.03, 0.1, 0.02), [0, Math.PI / 2, 0.15])
    attach(spine, makeBackpack(), new THREE.Vector3(0, -0.06, 0), [0, 0, 0])

    const m = new THREE.AnimationMixer(model)
    // Движения записаны для другого скелета — переносим их с поправкой на позы костей
    const tpose = gltf.animations.find((a) => a.name === 'TPose')
    const find = (name) =>
      retargetClip({
        source: anims.scene,
        sourceClip: anims.animations.find((a) => a.name === name),
        target: model,
        targetRestClip: tpose,
      })
    const walkAction = m.clipAction(find('walk'))
    const idleAction = m.clipAction(find('idle'))
    return { scene: model, mixer: m, walk: walkAction, idle: idleAction }
  }, [gltf, anims])

  const stopped = useRef(false)
  useEffect(() => {
    walk.play()
    return () => mixer.stopAllAction()
  }, [mixer, walk])

  useFrame((_, delta) => {
    const t = time()
    // В конце пути плавно переходим от ходьбы к спокойной стойке
    if (t >= WALK_DURATION && !stopped.current) {
      stopped.current = true
      idle.reset().play()
      walk.crossFadeTo(idle, 0.6, false)
    }
    mixer.update(Math.min(delta, 0.05))
    root.current.position.set(X, 0, studentZ(t))
  })

  // Модель смотрит вдоль +Z, а идти нужно к колледжу (в сторону −Z)
  return (
    <group ref={root} rotation={[0, Math.PI, 0]}>
      <primitive object={scene} />
    </group>
  )
}

export default Student
