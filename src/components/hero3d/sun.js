import * as THREE from 'three'

// Солнце низко над горизонтом — тёплый вечерний свет
export const SUN = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(82), THREE.MathUtils.degToRad(-38))
