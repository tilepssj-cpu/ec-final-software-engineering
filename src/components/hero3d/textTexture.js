import * as THREE from 'three'

// Рисуем надпись на обычном <canvas> и превращаем его в текстуру для 3D.
// Так не нужно загружать 3D-шрифты.
export function makeTextTexture(text, { width = 1024, height = 192, bg = '#ffc53d', color = '#15133b', font = 'Unbounded', size = 88 } = {}) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4

  const draw = () => {
    ctx.clearRect(0, 0, width, height)
    if (bg) {
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, width, height)
    }
    ctx.fillStyle = color
    ctx.font = `700 ${size}px ${font}, 'Arial Black', sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(text, width / 2, height / 2 + 4, width - 60)
    texture.needsUpdate = true
  }

  draw()
  // Когда веб-шрифт догрузится — перерисуем надпись им
  if (document.fonts) {
    document.fonts.load(`700 ${size}px ${font}`).then(draw).catch(() => {})
  }
  return texture
}
