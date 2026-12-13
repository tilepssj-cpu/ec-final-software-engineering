import { useCallback, useEffect, useRef } from 'react'
import Student2D from './Student2D'
import { College, Skyline, Tree } from './Scenery'
import { BODY, legPose, armAngle, elbowAngle, wrap } from './gait'

// Сцена «студент идёт в колледж» в 2D.
// Камера едет за студентом, колледж приближается, у входа студент останавливается.
// Дальние слои движутся медленнее ближних (параллакс) — получается глубина.

const FEET_Y = 640 // линия дорожки
const START_X = 300 // где студент появляется
const FOCUS_X = 470 // где камера «держит» студента на экране
const CAM_END = 430 // на сколько уедет камера
const STOP_X = CAM_END + 610 // где студент останавливается: в финальном кадре — у входа
const SCALE = 1.3 // студент на переднем плане, поэтому крупнее людей у здания
const CYCLE = 1.05 // секунд на полный цикл шага (два шага)
const PLANE_LOOP = 22 // секунд на один пролёт самолёта

function Plane({ bind }) {
  return (
    <g ref={bind('plane')}>
      {/* Трос и баннер позади (справа) */}
      <path d="M44,2 L78,6" stroke="#f1efe9" strokeWidth="0.8" />
      <g ref={bind('banner')}>
        <path d="M78,-5 L250,-5 L250,17 L78,17 Z" fill="#ffc53d" />
        <text x="164" y="10" textAnchor="middle" className="scene2d__banner">ENGINEERING COLLEGE</text>
      </g>
      {/* Самолёт летит влево: нос слева */}
      <path d="M-2,2 Q-2,-4 6,-5.5 L30,-6 Q38,-6 44,-12 L48,-12 L46,2 Q30,6 6,6 Q-2,6 -2,2 Z" fill="#f4f5f8" />
      <path d="M2,1.5 L44,1.5 L44,3.4 L3,3.4 Z" fill="#2b2fd9" />
      <path d="M8,-5.4 L18,-5.6 L17,-1 L9,-1 Z" fill="#26324a" />
      <rect x="6" y="-9" width="22" height="2.6" rx="1.2" fill="#e5e7ec" />
      <path d="M15,-7 L19,3" stroke="#9aa0ad" strokeWidth="0.9" />
      <path d="M40,-12 L48,-12 L48,-1 L41,-1 Z" fill="#ff6b5b" />
      <ellipse cx="-3" cy="0.5" rx="1.4" ry="8" fill="#20222a" opacity=".35" />
      <circle cx="13" cy="8" r="1.8" fill="#20222a" />
    </g>
  )
}

function Hero2D() {
  const refs = useRef({})
  // Собираем ссылки на SVG-элементы по именам, чтобы двигать их каждый кадр без перерисовки React
  const bind = useCallback((name) => (el) => {
    refs.current[name] = el
  }, [])

  useEffect(() => {
    const r = refs.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Состояние «фильма»
    const s = { phase: 0.02, amount: 1, anchor: START_X, stance: 'near', pelvisX: START_X, stopping: false, done: false, t: 0 }

    const pose = (dt) => {
      s.t += dt
      if (!s.done) s.phase += dt / CYCLE
      if (s.stopping) s.amount = Math.max(0, s.amount - dt * 1.8)
      if (s.stopping && s.amount === 0) s.done = true

      const near = legPose(wrap(s.phase), s.amount)
      const far = legPose(wrap(s.phase + 0.5), s.amount)
      // Опорная нога: та, что последней коснулась земли пяткой
      const stance = wrap(s.phase) < 0.5 ? 'near' : 'far'
      const stanceLeg = stance === 'near' ? near : far
      if (stance !== s.stance) {
        // Новая опора: запоминаем, где стоит её стопа на земле, — дальше стопа не скользит
        s.stance = stance
        s.anchor = s.pelvisX + stanceLeg.ankle[0] * SCALE
        if (s.pelvisX > STOP_X - 30 && !s.stopping) s.stopping = true
      }
      s.pelvisX = s.anchor - stanceLeg.ankle[0] * SCALE
      // Таз на такой высоте, чтобы нижняя точка стоп касалась дорожки
      const lowest = Math.max(near.heel[1], near.toe[1], far.heel[1], far.toe[1])
      const pelvisY = FEET_Y - (lowest + 1.5) * SCALE
      return { near, far, pelvisY }
    }

    const render = ({ near, far, pelvisY }) => {
      const cam = Math.min(Math.max(s.pelvisX - FOCUS_X, 0), CAM_END)
      const left = CAM_END - cam // сколько ещё осталось проехать камере
      r.far.setAttribute('transform', `translate(${(left * 0.2).toFixed(2)} 0)`)
      r.mid.setAttribute('transform', `translate(${(left * 0.6).toFixed(2)} 0)`)
      r.front.setAttribute('transform', `translate(${(-cam).toFixed(2)} 0)`)

      const p = wrap(s.phase)
      // Корпус чуть наклонён вперёд, сильнее — в момент «приседания» после касания пяткой
      const lean = (4 + 1.2 * Math.cos(4 * Math.PI * (p - 0.14))) * s.amount + 1
      r.student.setAttribute('transform', `translate(${s.pelvisX.toFixed(2)} ${pelvisY.toFixed(2)}) scale(${SCALE})`)
      r.shadow.setAttribute('cx', (s.pelvisX + 4).toFixed(2))
      const legs = [['near', near], ['far', far]]
      for (const [side, leg] of legs) {
        r[side + 'Thigh'].setAttribute('transform', `rotate(${(-leg.hip).toFixed(2)})`)
        r[side + 'Knee'].setAttribute('transform', `translate(0 ${BODY.thigh}) rotate(${leg.knee.toFixed(2)})`)
        r[side + 'Foot'].setAttribute('transform', `translate(0 ${BODY.shin}) rotate(${(leg.hip - leg.knee - leg.pitch).toFixed(2)})`)
      }
      const torso = `rotate(${lean.toFixed(2)} 0 0)`
      r.torso.setAttribute('transform', torso)
      r.upper.setAttribute('transform', torso)
      // Ближняя рука держит учебник у груди и чуть покачивается в такт шагу,
      // дальняя свободно машет — противоположно ноге своей стороны
      const hold = 1.6 * Math.sin(p * Math.PI * 4) * s.amount
      r.nearArm.setAttribute('transform', `translate(-1 ${BODY.shoulderY}) rotate(${(-14 + hold).toFixed(2)})`)
      r.nearElbow.setAttribute('transform', `translate(0 23) rotate(${(-122 - hold).toFixed(2)})`)
      const farArm = armAngle(wrap(p + 0.5)) * 1.25 * s.amount
      r.farArm.setAttribute('transform', `translate(-1 ${BODY.shoulderY}) rotate(${(-farArm).toFixed(2)})`)
      r.farElbow.setAttribute('transform', `translate(0 ${BODY.upperArm}) rotate(${(-(elbowAngle(wrap(p + 0.5)) * s.amount + 6)).toFixed(2)})`)
      // Голова слегка покачивается при шаге, у входа студент поднимает взгляд на колледж
      const look = s.done ? -6 : -lean * 0.6 + Math.sin(p * Math.PI * 4) * 0.8
      r.head.setAttribute('transform', `rotate(${look.toFixed(2)} 4 -54)`)

      // Самолёт: пролетает справа налево над колледжем
      const k = (s.t % PLANE_LOOP) / PLANE_LOOP
      const px = 1120 - k * 760
      const py = 118 - k * 26 + Math.sin(s.t * 0.9) * 3
      r.plane.setAttribute('transform', `translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${(-1.5 + Math.sin(s.t * 0.9) * 1.2).toFixed(2)})`)
      r.plane.setAttribute('opacity', Math.min(1, (1 - k) * 8, k * 30).toFixed(2))
      r.banner.setAttribute('transform', `skewY(${(Math.sin(s.t * 5) * 1.6).toFixed(2)})`)
    }

    if (reduced) {
      // «Уменьшить движение»: сразу финальный кадр — студент у входа
      let last
      for (let i = 0; i < 60 * 20 && !s.done; i++) last = pose(1 / 60)
      s.t = PLANE_LOOP * 0.45
      render(last ?? pose(0))
      return undefined
    }

    let frame
    let prev = performance.now()
    const tick = (now) => {
      const dt = Math.min((now - prev) / 1000, 0.05)
      prev = now
      render(pose(dt))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <svg className="scene2d" viewBox="-600 0 1600 700" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="glass" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#c9d4f2" />
          <stop offset=".45" stopColor="#8b9bd0" />
          <stop offset="1" stopColor="#5c6696" />
        </linearGradient>
        <linearGradient id="room" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe9c4" />
          <stop offset="1" stopColor="#d49a63" />
        </linearGradient>
        <radialGradient id="sun">
          <stop offset="0" stopColor="#fff4d6" />
          <stop offset=".18" stopColor="#ffd9a0" stopOpacity=".95" />
          <stop offset=".5" stopColor="#ffb98a" stopOpacity=".35" />
          <stop offset="1" stopColor="#ffb98a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lawn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5d8f4a" />
          <stop offset="1" stopColor="#3e6e38" />
        </linearGradient>
        <pattern id="paving" width="34" height="48" patternUnits="userSpaceOnUse">
          <rect width="34" height="48" fill="#d8d2c8" />
          <path d="M0,0 L0,48 M0,16 L34,16" stroke="#b8b1a5" strokeWidth="1.2" />
        </pattern>
      </defs>

      {/* Солнце садится за колледжем */}
      <circle cx="780" cy="300" r="300" fill="url(#sun)" />

      <g ref={bind('far')}>
        <Skyline />
      </g>

      <Plane bind={bind} />

      <g ref={bind('mid')}>
        <rect x="-700" y="598" width="1900" height="20" fill="#56864a" />
        <Tree x={-260} base={604} height={250} seed={5} />
        <Tree x={345} base={604} height={270} seed={9} />
        <College />
        <Tree x={985} base={606} height={260} seed={13} crown={0.9} />
      </g>

      <g ref={bind('front')}>
        {/* Дорожка из плитки и газон на переднем плане */}
        <rect x="-700" y="612" width="2700" height="40" fill="url(#paving)" />
        <rect x="-700" y="612" width="2700" height="3" fill="#b8b1a5" />
        <rect x="-700" y="652" width="2700" height="5" fill="#c3bcb0" />
        <rect x="-700" y="657" width="2700" height="60" fill="url(#lawn)" />
        <ellipse ref={bind('shadow')} cx={START_X} cy={FEET_Y + 1} rx="34" ry="4.5" fill="#3b3a36" opacity=".28" />
        <Student2D bind={bind} />
      </g>
    </svg>
  )
}

export default Hero2D
