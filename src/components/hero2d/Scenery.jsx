// Декорации сцены: город вдали, современный колледж, деревья, дорожка.
// Координаты — финальный кадр (когда студент дошёл до входа).

// Детерминированный «случайный» генератор: картинка одинаковая при каждой загрузке
function random(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

// Дерево: ствол с ветками и крона из множества листовых «облаков» в четырёх тонах.
// Свет падает справа сверху — там листья светлее
export function Tree({ x, base, height, seed, crown = 1 }) {
  const r = random(seed)
  const w = height * 0.62 * crown
  const cy = base - height * 0.66
  const blobs = []
  for (let i = 0; i < 320; i++) {
    const a = r() * Math.PI * 2
    const d = Math.sqrt(r())
    const bx = x + Math.cos(a) * d * w * 0.5 * (1 + 0.15 * Math.sin(a * 4 + seed))
    // Крона неровная: несколько «шапок» листвы разного размера
    const lobe = 1 + 0.18 * Math.sin(a * 3 + seed) + 0.1 * Math.sin(a * 5 + seed * 2)
    const by = cy + Math.sin(a) * d * height * 0.32 * lobe
    const size = height * (0.022 + r() * 0.03)
    // Чем правее и выше лист, тем он светлее
    const light = (bx - x) / w + (cy - by) / height + r() * 0.5
    const fill = light > 0.75 ? '#8fbf64' : light > 0.35 ? '#5f9a4c' : light > -0.05 ? '#3f7a3f' : '#2c5a33'
    blobs.push({ bx, by, size, fill, light })
  }
  blobs.sort((a, b) => a.light - b.light)
  const trunk = height * 0.045
  return (
    <g>
      <path
        d={`M${x - trunk},${base} C${x - trunk * 0.8},${base - height * 0.3} ${x - trunk * 0.5},${cy} ${x - trunk * 0.3},${cy - height * 0.1}
            L${x + trunk * 0.3},${cy - height * 0.1} C${x + trunk * 0.5},${cy} ${x + trunk * 0.8},${base - height * 0.3} ${x + trunk},${base} Z`}
        fill="#5b4334"
      />
      <path d={`M${x},${cy + height * 0.12} Q${x - w * 0.2},${cy} ${x - w * 0.3},${cy - height * 0.05}`} stroke="#5b4334" strokeWidth={trunk * 0.7} fill="none" strokeLinecap="round" />
      <path d={`M${x},${cy + height * 0.06} Q${x + w * 0.18},${cy - height * 0.02} ${x + w * 0.28},${cy - height * 0.1}`} stroke="#5b4334" strokeWidth={trunk * 0.6} fill="none" strokeLinecap="round" />
      {blobs.map((b, i) => (
        <circle key={i} cx={b.bx.toFixed(1)} cy={b.by.toFixed(1)} r={b.size.toFixed(1)} fill={b.fill} />
      ))}
      {/* Тень под деревом */}
      <ellipse cx={x} cy={base + 2} rx={w * 0.45} ry="4" fill="#1d3a22" opacity=".35" />
    </g>
  )
}

// Город вдали — мягкие силуэты в вечерней дымке
export function Skyline() {
  const r = random(3)
  const blocks = []
  let x = -620
  while (x < 1100) {
    const w = 40 + r() * 70
    const h = 60 + r() * 150
    blocks.push({ x, w, h })
    x += w + 6 + r() * 20
  }
  return (
    <g fill="#8d83d6" opacity=".55">
      {blocks.map((b, i) => (
        <rect key={i} x={b.x.toFixed(0)} y={(600 - b.h).toFixed(0)} width={b.w.toFixed(0)} height={b.h.toFixed(0)} />
      ))}
    </g>
  )
}

// Стеклянная полоса этажа: отражение неба, свет из комнат, стойки
function GlassBand({ x, y, width, height, step = 30, seed }) {
  const r = random(seed)
  const panels = []
  for (let px = x; px < x + width - 1; px += step) {
    panels.push({ px, lit: r() > 0.35, blind: r() > 0.72, h: 8 + r() * 16 })
  }
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} fill="url(#glass)" />
      {panels.map((p, i) => (
        <g key={i}>
          {p.lit && <rect x={p.px + 3} y={y + height * 0.3} width={step - 6} height={height * 0.7} fill="url(#room)" opacity=".75" />}
          {p.blind && <rect x={p.px + 2} y={y} width={step - 4} height={p.h} fill="#e8e2d6" opacity=".7" />}
        </g>
      ))}
      {/* Блики на стекле */}
      <path d={`M${x + width * 0.12},${y + height} L${x + width * 0.22},${y} L${x + width * 0.27},${y} L${x + width * 0.17},${y + height} Z`} fill="#fff" opacity=".16" />
      <path d={`M${x + width * 0.55},${y + height} L${x + width * 0.62},${y} L${x + width * 0.64},${y} L${x + width * 0.57},${y + height} Z`} fill="#fff" opacity=".12" />
      {panels.map((p, i) => (
        <rect key={'m' + i} x={p.px - 1} y={y} width="2" height={height} fill="#39405a" />
      ))}
      <rect x={x + width - 1} y={y} width="2" height={height} fill="#39405a" />
    </g>
  )
}

// Современный колледж: панорамное остекление, белые плиты перекрытий,
// верхние этажи нависают над стеклянным вестибюлем, рядом — высокий корпус
export function College() {
  return (
    <g>
      {/* Высокий корпус справа */}
      <rect x="860" y="232" width="190" height="368" fill="#3a4160" />
      {[0, 1, 2, 3, 4].map((i) => (
        <GlassBand key={i} x={872} y={246 + i * 70} width={166} height={58} step={24} seed={40 + i} />
      ))}
      <rect x="856" y="226" width="198" height="10" fill="#e8e6e1" />

      {/* Главный корпус: два верхних этажа на консоли */}
      <rect x="440" y="366" width="440" height="156" fill="#eceae5" />
      <GlassBand x={452} y={378} width={416} height={60} seed={7} />
      <GlassBand x={452} y={452} width={416} height={60} seed={11} />
      <rect x="436" y="358" width="448" height="12" fill="#f4f2ee" />
      <rect x="436" y="440" width="448" height="10" fill="#f4f2ee" />
      <rect x="436" y="512" width="448" height="12" fill="#f4f2ee" />
      <rect x="436" y="522" width="448" height="4" fill="#c9c4b8" />

      {/* Первый этаж: стеклянный вестибюль в глубине, колонны */}
      <rect x="470" y="526" width="390" height="74" fill="#59627e" />
      <GlassBand x={470} y={526} width={390} height={74} step={39} seed={19} />
      {[500, 600, 700, 800].map((cx) => (
        <rect key={cx} x={cx - 4} y="526" width="8" height="74" fill="#e4e1da" />
      ))}

      {/* Вход: стеклянные двери, тёплый свет вестибюля, козырёк */}
      <rect x="612" y="548" width="58" height="52" fill="#f0c58e" />
      <rect x="612" y="548" width="58" height="52" fill="url(#glass)" opacity=".35" />
      <rect x="610" y="546" width="62" height="3" fill="#2b2f3f" />
      <rect x="640" y="548" width="2" height="52" fill="#2b2f3f" />
      <rect x="610" y="548" width="2" height="52" fill="#2b2f3f" />
      <rect x="670" y="548" width="2" height="52" fill="#2b2f3f" />
      <rect x="600" y="540" width="82" height="5" fill="#2b2f3f" />

      {/* Вывеска на крыше — отдельные белые буквы */}
      <rect x="520" y="354" width="300" height="3" fill="#2b2f3f" />
      <text x="670" y="346" textAnchor="middle" className="scene2d__sign">ENGINEERING COLLEGE</text>

      {/* Живая изгородь вдоль фасада */}
      <path d="M430,600 Q430,586 444,586 L590,586 Q600,586 600,600 Z" fill="#3f7a3f" />
      <path d="M690,600 Q690,586 704,586 L870,586 Q884,586 884,600 Z" fill="#3f7a3f" />
      <path d="M436,592 Q470,584 520,588" stroke="#5f9a4c" strokeWidth="3" fill="none" />
      <path d="M700,592 Q760,584 840,588" stroke="#5f9a4c" strokeWidth="3" fill="none" />
    </g>
  )
}
