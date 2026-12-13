// Студент в профиль: реальные пропорции (рост ≈ 7,5 голов), джинсы, куртка,
// рюкзак, учебник в руке и белый кыргызский калпак.
// Суставы — вложенные группы <g>: их повороты каждый кадр задаёт Hero2D.
// Ноль координат — тазобедренный сустав, ось Y смотрит вниз.

const SKIN = '#d9a07a'
const SKIN_SHADE = '#c18b67'
const JEANS = '#2f3f6b'
const JEANS_FAR = '#24304f'
const JACKET = '#e9e4d8'
const JACKET_SHADE = '#cfc8b8'
const JACKET_FAR = '#c4bdab'
const SHOE = '#f7f6f2'
const SOLE = '#9b9690'

function Shoe({ far }) {
  return (
    <g>
      <path
        d="M-5.8,-2.6 Q-5.8,-5.4 -1,-5.4 L4.6,-4.6 Q10.6,-2.6 15.2,1.6 Q16.6,3.2 16,5.4 L-6.4,5.4 Q-6.8,1.6 -5.8,-2.6 Z"
        fill={far ? '#d9d6cf' : SHOE}
      />
      <path d="M-6.4,5.4 L16,5.4 L15.8,7 Q5,7.8 -6.4,7 Z" fill={SOLE} />
      <path d="M1.6,-4.4 L7.4,-2.4 M3,-4.8 L3.4,-3 M5.2,-4 L5.8,-2.2" stroke={far ? '#a9a49b' : '#8f8a83'} strokeWidth="0.9" strokeLinecap="round" />
      <path d="M-5.4,1.6 L14,1.6" stroke={far ? '#c4c0b8' : '#dedad2'} strokeWidth="1" />
    </g>
  )
}

// Нога: бедро → колено → голень → стопа.
// Формы с объёмом: бедро сужается к колену, у голени есть икра сзади
function Leg({ bind, side, far }) {
  const color = far ? JEANS_FAR : JEANS
  const fold = far ? '#1c2640' : '#263457'
  return (
    <g ref={bind(side + 'Thigh')}>
      <path d="M-7.8,-3 C-8.6,9 -7.2,24 -5.8,37 L5.8,37 C6.9,26 8.8,12 8,-3 Z" fill={color} />
      <path d="M4.6,8 C5.4,16 5.2,26 4.2,33" stroke={fold} strokeWidth="1" fill="none" opacity=".6" />
      <g ref={bind(side + 'Knee')} transform="translate(0 36)">
        <circle r="5.9" fill={color} />
        <path d="M-5.9,0 C-7.8,7 -6.6,18 -4.4,31 L4.4,31 C4.9,20 5.9,8 5.9,0 Z" fill={color} />
        <path d="M-4.6,4 C-5.6,10 -4.6,17 -3.6,22" stroke={fold} strokeWidth="1" fill="none" opacity=".5" />
        {/* подвёрнутый край джинсов */}
        <path d="M-5,28 L5,28 L5.2,32 L-5.2,32 Z" fill={fold} />
        <g ref={bind(side + 'Foot')} transform="translate(0 33)">
          <Shoe far={far} />
        </g>
      </g>
    </g>
  )
}

// Свободная рука: плечо → локоть → кисть, рукав куртки с манжетой
function Arm({ bind, side, far }) {
  const color = far ? JACKET_FAR : JACKET
  return (
    <g ref={bind(side + 'Arm')} transform="translate(-1 -43)">
      <path d="M-5.4,-3 C-6,9 -5,19 -4.2,26 L4.2,26 C5,19 6,9 5.4,-3 Z" fill={color} />
      <g ref={bind(side + 'Elbow')} transform="translate(0 25)">
        <circle r="4.3" fill={color} />
        <path d="M-4.3,0 C-4.4,9 -3.9,15 -3.4,20 L3.4,20 C3.9,15 4.4,9 4.3,0 Z" fill={color} />
        <path d="M-3.6,18 L3.6,18 L3.4,21.5 L-3.4,21.5 Z" fill={far ? '#aea691' : JACKET_SHADE} />
        {/* кисть: ладонь и большой палец */}
        <path d="M-3,21 C-3.6,25 -2.4,28.6 0.6,28.8 C3.4,29 4,26 3.4,21 Z" fill={far ? SKIN_SHADE : SKIN} />
        <path d="M2.8,22.4 C4.8,23 5.4,25 4.4,26.4" stroke={far ? '#a97657' : SKIN_SHADE} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </g>
    </g>
  )
}

// Ближняя рука прижимает учебник к груди
function BookArm({ bind }) {
  return (
    <g>
      <g transform="translate(13 -27) rotate(-10)">
        <rect x="-4.6" y="-16" width="10" height="31" rx="1.4" fill="#2b2fd9" />
        <rect x="4" y="-15" width="2.6" height="29" fill="#f2ede0" />
        <rect x="-4.6" y="-6" width="10" height="4" fill="#ffc53d" />
      </g>
      <g ref={bind('nearArm')} transform="translate(-1 -43)">
        <path d="M-5.6,-3 C-6.2,9 -5.2,19 -4.4,25 L4.4,25 C5.2,19 6.2,9 5.6,-3 Z" fill={JACKET} />
        <g ref={bind('nearElbow')} transform="translate(0 23)">
          <circle r="4.5" fill={JACKET} />
          <path d="M-4.4,0 C-4.5,9 -4,14 -3.5,19 L3.5,19 C4,14 4.5,9 4.4,0 Z" fill={JACKET} />
          <path d="M-3.7,17 L3.7,17 L3.5,20.5 L-3.5,20.5 Z" fill={JACKET_SHADE} />
          {/* пальцы обхватывают край книги */}
          <path d="M-3.2,20 C-3.8,24 -2.4,27.4 0.8,27.4 C3.4,27.4 4,24.6 3.4,20 Z" fill={SKIN} />
        </g>
      </g>
    </g>
  )
}

function Student2D({ bind }) {
  return (
    <g ref={bind('student')}>
      <g ref={bind('torso')}>
        {/* Дальние рука и нога — темнее, они за телом */}
        <Arm bind={bind} side="far" far />
      </g>
      <Leg bind={bind} side="far" far />
      <Leg bind={bind} side="near" />
      {/* Таз в джинсах — соединяет ноги с корпусом */}
      <path d="M-10.6,-4 C-12.4,4 -9,11 -2,11.4 C4,11.6 9,8 9.4,-4 Z" fill={JEANS} />
      <g ref={bind('upper')}>
        {/* Рюкзак за спиной */}
        <path d="M-25,-41 Q-26,-46 -20,-46 L-11,-46 L-10,-12 L-22,-12 Q-27,-12 -26.5,-17 Z" fill="#2b2fd9" />
        <path d="M-24.5,-30 L-12,-30 L-12,-18 L-22,-18 Q-24.5,-18 -24.5,-21 Z" fill="#1d1fa3" />
        <rect x="-21" y="-35" width="6" height="2" rx="1" fill="#ffc53d" />
        {/* Куртка */}
        <path
          d="M-10,8 C-11,-6 -12,-22 -11,-36 C-10.5,-44 -5,-48 1,-48 C7,-48 11,-44 11.5,-36 C12,-24 11,-8 10.5,8 Q0,10.5 -10,8 Z"
          fill={JACKET}
        />
        <path d="M-10,8 C-11,-6 -12,-22 -11,-36 L-7,-36 C-8,-20 -7,-4 -6,8.6 Z" fill={JACKET_SHADE} />
        {/* Воротник-стойка */}
        <path d="M-6,-46 C-4,-51 3,-51.6 8.6,-47.6 L8,-44.6 C3,-47.6 -2,-47.6 -5,-43.6 Z" fill={JACKET_SHADE} />
        {/* Молния и карман */}
        <path d="M9.6,-44 L9.2,7" stroke="#b9b1a0" strokeWidth="1" />
        <path d="M0,-6 L8,-6" stroke="#b9b1a0" strokeWidth="1.2" strokeLinecap="round" />
        {/* Лямка рюкзака */}
        <path d="M-9,-45 Q2,-40 4,-20" stroke="#1d1fa3" strokeWidth="3.4" fill="none" strokeLinecap="round" />
        {/* Шея и голова */}
        <path d="M0,-47 L1.5,-56 L7.5,-56 L7,-46 Z" fill={SKIN_SHADE} />
        <g transform="translate(4 -54) scale(1.1) translate(-4 54)">
        <g ref={bind('head')}>
          <path
            d="M-4,-59 C-6,-67 -2,-75 6,-75 C13,-75 16.5,-70 16,-65 L18,-61 L16,-60 C16.4,-57.5 15.6,-56.2 14,-56 C14,-53.5 12,-52.5 8.5,-52.8 L4,-52.6 C0,-52.6 -3,-55 -4,-59 Z"
            fill={SKIN}
          />
          {/* Волосы на затылке */}
          <path d="M-4.6,-58 C-6.4,-64 -5,-70 -1,-71.5 L5,-71 C2,-67 0.5,-63 0.8,-58.5 Z" fill="#2a1d17" />
          <ellipse cx="3.6" cy="-62.5" rx="2.3" ry="3.4" fill={SKIN_SHADE} />
          <circle cx="12.2" cy="-64.4" r="1.15" fill="#2a1d17" />
          <path d="M10,-67.6 L14.4,-67.8" stroke="#2a1d17" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M12.4,-56.6 L15,-57" stroke="#a5644c" strokeWidth="1" strokeLinecap="round" />
          {/* Калпак: высокий белый войлок со скруглённой макушкой, узор «кочкор мүйүз»,
              чёрные поля отогнуты вверх, спереди и сзади разрез — края полей приподняты */}
          <path d="M-3.8,-70 C-4.6,-80 -1.6,-91 4.6,-93.6 C10.6,-92 14.8,-82 15.2,-70 Z" fill="#f7f4ec" />
          <path d="M4.6,-93.6 C10.6,-92 14.8,-82 15.2,-70 L11.4,-70 C11.2,-80 9,-89 4.6,-93.6 Z" fill="#dcd6c8" />
          <path
            d="M5.4,-77 L5.4,-85.5 M5.4,-83 C3.4,-84.6 1.6,-83.4 2.2,-81.6 C2.7,-80.4 4,-80.8 3.9,-81.8 M5.4,-83 C7.4,-84.6 9.2,-83.4 8.6,-81.6 C8.1,-80.4 6.8,-80.8 6.9,-81.8"
            stroke="#1b1a22" strokeWidth="0.85" fill="none" strokeLinecap="round"
          />
          <path d="M-5.6,-64.8 L-6.4,-73.8 L-0.5,-71.4 L11,-71.4 L17.4,-74.6 L16.6,-66.4 C10,-67.4 1,-67.2 -5.6,-64.8 Z" fill="#17161d" />
          <path d="M-0.5,-71.4 L11,-71.4" stroke="#3a3946" strokeWidth="0.7" />
        </g>
        </g>
        <BookArm bind={bind} />
      </g>
    </g>
  )
}

export default Student2D
