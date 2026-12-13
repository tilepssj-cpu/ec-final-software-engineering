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
        d="M-6.5,-2.5 Q-6.5,-5.5 -1,-5.5 L6,-4.5 Q13,-2 18.5,2.5 Q20,4 19.5,6 L-7,6 Q-7.5,2 -6.5,-2.5 Z"
        fill={far ? '#d9d6cf' : SHOE}
      />
      <path d="M-7,6 L19.5,6 L19.5,7.6 Q6,8.4 -7,7.6 Z" fill={SOLE} />
      <path d="M2,-4.6 L9,-2.2" stroke={far ? '#b9b5ad' : '#c9c4bb'} strokeWidth="1.2" />
    </g>
  )
}

// Нога: бедро → колено → голень → стопа
function Leg({ bind, side, far }) {
  const color = far ? JEANS_FAR : JEANS
  return (
    <g ref={bind(side + 'Thigh')}>
      <line x1="0" y1="0" x2="0" y2="36" stroke={color} strokeWidth="14.5" strokeLinecap="round" />
      <g ref={bind(side + 'Knee')} transform="translate(0 36)">
        <line x1="0" y1="0" x2="0" y2="30" stroke={color} strokeWidth="11" strokeLinecap="round" />
        {/* подвёрнутый край джинсов */}
        <line x1="-5.6" y1="29" x2="5.6" y2="29" stroke={far ? '#1c2640' : '#283862'} strokeWidth="4" />
        <g ref={bind(side + 'Foot')} transform="translate(0 33)">
          <Shoe far={far} />
        </g>
      </g>
    </g>
  )
}

// Рука: плечо → локоть → кисть. В ближней руке — учебник
function Arm({ bind, side, far }) {
  const color = far ? JACKET_FAR : JACKET
  return (
    <g ref={bind(side + 'Arm')} transform="translate(-1 -43)">
      <line x1="0" y1="0" x2="0" y2="25" stroke={color} strokeWidth="10.5" strokeLinecap="round" />
      <g ref={bind(side + 'Elbow')} transform="translate(0 25)">
        <line x1="0" y1="0" x2="0" y2="21" stroke={color} strokeWidth="9" strokeLinecap="round" />
        <line x1="-4" y1="20" x2="4" y2="20" stroke={far ? '#aea691' : JACKET_SHADE} strokeWidth="3" />
        {!far && (
          // Учебник: синяя обложка с жёлтой полосой, видны страницы
          <g transform="translate(1 25) rotate(-8)">
            <rect x="-9" y="-6" width="22" height="29" rx="1.6" fill="#2b2fd9" />
            <rect x="11.5" y="-5" width="2.4" height="27" fill="#f2ede0" />
            <rect x="-9" y="2" width="22" height="4" fill="#ffc53d" />
            <rect x="-9" y="-6" width="3" height="29" fill="#1d1fa3" />
          </g>
        )}
        <circle cx="0" cy="25" r="4.4" fill={far ? SKIN_SHADE : SKIN} />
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
        {/* Молния и карман */}
        <path d="M9.6,-44 L9.2,7" stroke="#b9b1a0" strokeWidth="1" />
        <path d="M0,-6 L8,-6" stroke="#b9b1a0" strokeWidth="1.2" strokeLinecap="round" />
        {/* Лямка рюкзака */}
        <path d="M-9,-45 Q2,-40 4,-20" stroke="#1d1fa3" strokeWidth="3.4" fill="none" strokeLinecap="round" />
        {/* Шея и голова */}
        <path d="M0,-47 L1.5,-56 L7.5,-56 L7,-46 Z" fill={SKIN_SHADE} />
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
        <Arm bind={bind} side="near" />
      </g>
    </g>
  )
}

export default Student2D
