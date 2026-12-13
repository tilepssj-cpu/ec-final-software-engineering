// Сцена на первом экране: студент с учебником идёт к колледжу,
// над ним летит самолёт с баннером. Нарисовано на SVG — без картинок.
// Здание нарисовано линиями, как инженерный чертёж: студенты сами «строят» своё будущее.
function HeroScene() {
  return (
    <svg
      className="scene"
      viewBox="0 0 1200 420"
      preserveAspectRatio="xMaxYMax slice"
      role="img"
      aria-label="Студент с учебником идёт к зданию Инженерного колледжа, над ним летит самолёт с баннером «Инженерный колледж»"
    >
      {/* Облака */}
      <g className="scene__clouds">
        <ellipse cx="180" cy="90" rx="70" ry="18" />
        <ellipse cx="230" cy="78" rx="44" ry="20" />
        <ellipse cx="640" cy="120" rx="80" ry="16" />
        <ellipse cx="1000" cy="70" rx="60" ry="15" />
      </g>

      {/* Самолёт с баннером */}
      <g className="scene__plane">
        <line x1="0" y1="0" x2="-40" y2="6" className="scene__rope" />
        <rect x="-300" y="-12" width="260" height="36" rx="4" className="scene__banner" />
        <text x="-170" y="12" textAnchor="middle" className="scene__banner-text">ENGINEERING COLLEGE</text>
        <path d="M0 0 h70 q16 0 16 8 q0 8 -16 8 h-70 z" className="scene__plane-body" />
        <path d="M30 9 l-16 22 h14 l20 -22 z" className="scene__plane-wing" />
        <path d="M4 2 l-8 -16 h10 l10 14 z" className="scene__plane-wing" />
        <circle cx="68" cy="6" r="3" className="scene__plane-window" />
      </g>

      {/* Земля и дорога к колледжу */}
      <line x1="0" y1="380" x2="1200" y2="380" className="scene__ground" />
      <line x1="40" y1="394" x2="830" y2="394" className="scene__road" />

      {/* Здание колледжа — «чертёж» */}
      <g className="scene__building">
        <path d="M820 380 V200 H1140 V380" />
        <path d="M800 200 L980 120 L1160 200 Z" />
        <path d="M850 380 V220 M900 380 V220 M1060 380 V220 M1110 380 V220" />
        <path d="M950 380 V300 H1010 V380" />
        <path d="M940 240 h80 v40 h-80 z" />
        <path d="M980 120 V70" />
        <path d="M980 70 h44 v24 h-44" className="scene__flag" />
        <circle cx="980" cy="168" r="18" />
      </g>
      <text x="980" y="216" textAnchor="middle" className="scene__sign">ENGINEERING COLLEGE</text>

      {/* Студент с учебником */}
      <g className="scene__student">
        <g className="scene__walker">
          <path d="M-5 -4 L-5 44" className="scene__leg scene__leg--back" />
          <path d="M5 -4 L5 44" className="scene__leg scene__leg--front" />
          <rect x="-24" y="-58" width="14" height="32" rx="5" className="scene__backpack" />
          <rect x="-12" y="-62" width="24" height="60" rx="9" className="scene__jacket" />
          <path d="M6 -52 Q18 -40 22 -30" className="scene__arm" />
          <rect x="16" y="-46" width="18" height="24" rx="2" className="scene__book" />
          <line x1="19" y1="-46" x2="19" y2="-22" className="scene__book-spine" />
          <circle cx="0" cy="-76" r="13" className="scene__head" />
          <path d="M-13 -78 Q-12 -92 0 -91 Q12 -92 13 -80 Z" className="scene__hair" />
        </g>
      </g>
    </svg>
  )
}

export default HeroScene
