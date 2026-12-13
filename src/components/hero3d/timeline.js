// Общие настройки «фильма» на первом экране.
// Все части сцены берут время и позиции отсюда, чтобы двигаться согласованно.

export const WALK_START_Z = 12 // откуда студент начинает идти
export const WALK_END_Z = -1.4 // где останавливается — у входа в колледж
export const WALK_DURATION = 9.5 // секунд на путь: обычный шаг, около 1,4 м/с
export const WALK_SPEED = (WALK_START_Z - WALK_END_Z) / WALK_DURATION
export const FINAL_TIME = WALK_DURATION + 1.5 // момент, когда камера заканчивает подъём

export const easeInOutCubic = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
export const clamp01 = (x) => Math.min(1, Math.max(0, x))

// Где студент находится в момент времени t (секунды).
// Идёт с постоянной скоростью, как живой человек, — тогда ноги не «скользят»
export function studentZ(t) {
  return WALK_START_Z - WALK_SPEED * Math.min(Math.max(t, 0), WALK_DURATION)
}
