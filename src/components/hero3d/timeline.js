// Общие настройки «фильма» на первом экране.
// Все части сцены берут время и позиции отсюда, чтобы двигаться согласованно.

export const WALK_START_Z = 16 // откуда студент начинает идти
export const WALK_END_Z = -3.2 // где останавливается — у ступеней колледжа
export const WALK_DURATION = 10 // секунд на путь
export const FINAL_TIME = WALK_DURATION + 2 // момент, когда камера заканчивает подъём

// Плавное замедление в конце движения
export const easeOutCubic = (x) => 1 - Math.pow(1 - x, 3)
export const easeInOutCubic = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
export const clamp01 = (x) => Math.min(1, Math.max(0, x))

// Где студент находится в момент времени t (секунды)
export function studentZ(t) {
  const progress = easeOutCubic(clamp01(t / WALK_DURATION))
  return WALK_START_Z + (WALK_END_Z - WALK_START_Z) * progress
}

// Идёт ли студент сейчас (для анимации ног)
export function walkAmount(t) {
  return 1 - clamp01((t - (WALK_DURATION - 1.5)) / 1.5)
}
