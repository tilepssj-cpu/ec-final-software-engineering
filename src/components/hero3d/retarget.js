import * as THREE from 'three'

// Перенос движения с одного скелета на другой.
// У двух моделей кости называются одинаково, но «нулевые» повороты костей разные,
// поэтому просто скопировать дорожки нельзя — руки выворачиваются.
// Решение: в каждом кадре берём, насколько кость источника повернулась
// относительно её T-позы в мировых координатах, и применяем тот же поворот
// к кости модели относительно её собственной T-позы.

function worldQuaternions(root, names) {
  root.updateMatrixWorld(true)
  const out = {}
  for (const name of names) out[name] = root.getObjectByName(name).getWorldQuaternion(new THREE.Quaternion())
  return out
}

export function retargetClip({ source, sourceClip, target, targetRestClip, hips = 'mixamorigHips' }) {
  // Кости, которые есть в обеих моделях, в порядке «сначала родитель, потом дети»
  const names = []
  target.traverse((o) => {
    if (o.isBone && source.getObjectByName(o.name)) names.push(o.name)
  })

  // T-поза модели: включаем её клип и замораживаем первый кадр
  const targetMixer = new THREE.AnimationMixer(target)
  if (targetRestClip) {
    targetMixer.clipAction(targetRestClip).play()
    targetMixer.setTime(0)
  }
  const restT = worldQuaternions(target, names)
  const hipsT = target.getObjectByName(hips)
  const hipsRestWorldT = hipsT.getWorldPosition(new THREE.Vector3())
  targetMixer.stopAllAction()
  targetMixer.uncacheRoot(target)

  // Источник в исходной позе считаем T-позой
  const restS = worldQuaternions(source, names)
  const hipsS = source.getObjectByName(hips)
  const hipsRestWorldS = hipsS.getWorldPosition(new THREE.Vector3())
  const ratio = hipsRestWorldT.y / hipsRestWorldS.y // разница в росте

  // Время кадров берём из дорожки таза
  const timesTrack = sourceClip.tracks.find((tr) => tr.name === `${hips}.quaternion`)
  const times = Array.from(timesTrack.times)

  const sourceMixer = new THREE.AnimationMixer(source)
  sourceMixer.clipAction(sourceClip).play()

  const values = Object.fromEntries(names.map((n) => [n, []]))
  const hipsPositions = []
  const qWorld = new THREE.Quaternion()
  const qParent = new THREE.Quaternion()
  const restInverse = Object.fromEntries(names.map((n) => [n, restS[n].clone().invert()]))

  for (const time of times) {
    sourceMixer.setTime(time)
    const nowS = worldQuaternions(source, names)
    for (const name of names) {
      const bone = target.getObjectByName(name)
      // Мировой поворот = поворот источника относительно T-позы, приложенный к T-позе модели
      qWorld.copy(nowS[name]).multiply(restInverse[name]).multiply(restT[name])
      bone.parent.updateMatrixWorld(true)
      bone.parent.getWorldQuaternion(qParent)
      bone.quaternion.copy(qParent.invert().multiply(qWorld))
      bone.updateMatrixWorld(true)
      values[name].push(...bone.quaternion.toArray())
    }
    // Таз: переносим смещение (покачивание вверх-вниз) с поправкой на рост
    const delta = hipsS.getWorldPosition(new THREE.Vector3()).sub(hipsRestWorldS).multiplyScalar(ratio)
    const world = hipsRestWorldT.clone().add(delta)
    hipsPositions.push(...hipsT.parent.worldToLocal(world).toArray())
  }
  sourceMixer.stopAllAction()
  sourceMixer.uncacheRoot(source)

  const tracks = names.map((name) => new THREE.QuaternionKeyframeTrack(`${name}.quaternion`, times, values[name]))
  tracks.push(new THREE.VectorKeyframeTrack(`${hips}.position`, times, hipsPositions))
  return new THREE.AnimationClip(sourceClip.name, sourceClip.duration, tracks)
}
