// Цикл шага человека. Углы взяты по форме графиков из биомеханики ходьбы:
// бедро качается вперёд-назад, колено сгибается чуть-чуть при опоре и сильно в переносе,
// стопа стоит плоско на земле, отрывается пяткой и встаёт на пятку.
// p — фаза шага ноги от 0 до 1 (0 — пятка касается земли).

export const BODY = {
  thigh: 36, // длина бедра
  shin: 33, // длина голени
  upperArm: 25,
  forearm: 23,
  shoulderY: -44, // плечо над тазом
}

const bump = (p, center, width) => Math.exp(-(((p - center) / width) ** 2))
const wrap = (p) => p - Math.floor(p)

// Угол бедра (градусы, «+» — вперёд)
export function hipAngle(p) {
  return 6 + 19 * Math.cos(2 * Math.PI * p)
}

// Сгиб колена (градусы)
export function kneeAngle(p) {
  return 3 + 14 * bump(p, 0.14, 0.08) + 60 * bump(p, 0.73, 0.12)
}

// Наклон стопы к земле (градусы, «+» — носок вверх)
export function footPitch(p) {
  return 14 * (bump(p, 0, 0.05) + bump(p, 1, 0.05)) - 34 * bump(p, 0.6, 0.06) + 6 * bump(p, 0.85, 0.08)
}

// Мах руки: противоположна ноге той же стороны
export function armAngle(p) {
  return -17 * Math.cos(2 * Math.PI * p)
}
export function elbowAngle(p) {
  return 16 + 14 * Math.max(0, -Math.cos(2 * Math.PI * p))
}

const rad = (d) => (d * Math.PI) / 180

// Поворот точки на угол a (градусы) по часовой стрелке — как в SVG, где ось Y смотрит вниз
function rotate([x, y], a) {
  const c = Math.cos(rad(a))
  const s = Math.sin(rad(a))
  return [x * c - y * s, x * s + y * c]
}

// Положение колена, голеностопа, пятки и носка относительно таза.
// amount — насколько человек идёт (1 — полный шаг, 0 — стоит ровно)
export function legPose(p, amount = 1) {
  const hip = hipAngle(p) * amount
  const knee = kneeAngle(p) * amount
  const pitch = footPitch(p) * amount
  const kneePos = rotate([0, BODY.thigh], -hip)
  const shinVec = rotate([0, BODY.shin], -hip + knee)
  const ankle = [kneePos[0] + shinVec[0], kneePos[1] + shinVec[1]]
  const heelVec = rotate([-5, 6], -pitch)
  const toeVec = rotate([18, 6], -pitch)
  return {
    hip,
    knee,
    pitch,
    ankle,
    heel: [ankle[0] + heelVec[0], ankle[1] + heelVec[1]],
    toe: [ankle[0] + toeVec[0], ankle[1] + toeVec[1]],
  }
}

export { wrap }
