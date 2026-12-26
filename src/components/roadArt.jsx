// The drawings along "The road so far". Landmarks stand beside the road, one per step;
// obstacles sit on it. Pick them by name in src/data/roadmap.js.

const INK = '#14181a'
const YELLOW = '#ffc20e'
const PAPER = '#fbfbf8'
const GREEN = '#00663f'
const LEAF = '#2f8f5b'
const EARTH = '#c98b4e'
const CLAY = '#a65f35'
const STRAW = '#e2bd6b'
const BLUE = '#0b4f9c'
const SKY = '#a9cbe8'
const JACARANDA = '#8d6bc0'
const GREY = '#8b9493'

const outline = { stroke: INK, strokeWidth: 3.5, strokeLinejoin: 'round', strokeLinecap: 'round' }

const Ground = ({ colour = '#c4b98f' }) => (
  <ellipse cx="150" cy="186" rx="142" ry="16" fill={colour} {...outline} />
)

const Hut = ({ x, y, size = 1, wall = EARTH }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`} {...outline}>
    <path d="M-36 -44H36V0H-36Z" fill={wall} />
    <path d="M-36 -14l12 -10l12 10l12 -10l12 10l12 -10l12 10" fill="none" stroke={PAPER} />
    <path d="M-11 0V-32H11V0Z" fill={INK} />
    <path d="M-52 -40Q-22 -62 0 -100Q22 -62 52 -40Z" fill={STRAW} />
    <path d="M0 -96V-44M-22 -64L-28 -44M22 -64L28 -44" fill="none" strokeWidth="2" />
  </g>
)

const Jacaranda = ({ x, y, size = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`} {...outline}>
    <path d="M-6 0L-4 -40L-18 -58M4 0L4 -36L18 -56" fill="none" strokeWidth="7" />
    <path d="M-38 -56a19 19 0 0 1 6 -34a26 26 0 0 1 46 -12a22 22 0 0 1 28 28a16 16 0 0 1 -12 24Q0 -40 -38 -56Z" fill={JACARANDA} />
    <path d="M-16 -78h.1M4 -90h.1M20 -70h.1M-2 -64h.1" stroke={PAPER} strokeWidth="5" />
  </g>
)

const landmarks = {
  // Tshiozwi: round huts, a marula tree and the hills behind them
  village: (
    <>
      <circle cx="66" cy="54" r="25" fill={YELLOW} {...outline} />
      <path d="M10 184Q60 84 112 128Q168 60 292 184Z" fill={LEAF} {...outline} />
      <Ground />
      <Hut x={104} y={184} />
      <Hut x={180} y={190} size={0.76} wall={CLAY} />
      <g {...outline}>
        <path d="M246 186L243 128L224 106M249 150L268 114" fill="none" strokeWidth="9" />
        <path d="M194 106Q196 78 226 80Q246 58 268 80Q296 82 294 108Q246 122 194 106Z" fill={GREEN} />
      </g>
    </>
  ),
  school: (
    <>
      <Ground />
      <g {...outline}>
        <path d="M34 98H266V184H34Z" fill={EARTH} />
        <path d="M22 100L46 70H254L278 100Z" fill={CLAY} />
        <path d="M112 184V84L150 52L188 84V184Z" fill={PAPER} />
        <path d="M102 88L150 46L198 88" fill="none" strokeWidth="6" />
        <circle cx="150" cy="98" r="14" fill={YELLOW} />
        <path d="M150 90V98H156" fill="none" strokeWidth="2.5" />
        <path d="M134 184V132H166V184M150 132V184" fill={GREEN} />
        {[50, 80, 202, 232].map((x) => (
          <path key={x} d={`M${x} 120h20v30h-20zM${x} 135h20`} fill={SKY} />
        ))}
        <path d="M150 46V8" fill="none" />
        <path d="M150 9L186 17L150 29Z" fill={GREEN} />
      </g>
    </>
  ),
  // a loaded minibus taxi heading south on the N1
  taxi: (
    <>
      <Ground />
      <g {...outline}>
        <path d="M262 186V108" fill="none" strokeWidth="7" />
        <path d="M226 48H292V110H226Z" fill={GREEN} />
      </g>
      <text x="259" y="76" textAnchor="middle" fill={PAPER} fontSize="24" fontWeight="800" fontFamily="Barlow Condensed, sans-serif">N1</text>
      <path d="M259 84V101M252 95L259 102L266 95" fill="none" stroke={YELLOW} strokeWidth="4" />
      <g {...outline}>
        <path d="M46 62H86V86H46ZM90 50H134V86H90Z" fill={CLAY} />
        <path d="M100 50V40H124V50" fill="none" />
        <path d="M138 66H166V86H138Z" fill={BLUE} />
        <path d="M36 88H176" fill="none" strokeWidth="5" />
        <path d="M20 170V104Q20 92 34 92H160Q174 92 182 106L196 130Q210 134 210 148V170Z" fill={PAPER} />
        <path d="M20 146H210V158H20Z" fill={YELLOW} />
        <path d="M32 104H70V130H32ZM78 104H116V130H78ZM124 104H158L176 130H124Z" fill={SKY} />
        <path d="M120 134V168" fill="none" strokeWidth="2.5" />
        <circle cx="62" cy="172" r="17" fill={INK} />
        <circle cx="168" cy="172" r="17" fill={INK} />
        <circle cx="62" cy="172" r="6" fill={GREY} />
        <circle cx="168" cy="172" r="6" fill={GREY} />
      </g>
    </>
  ),
  // Pretoria: the campus between jacarandas
  campus: (
    <>
      <Ground colour="#b9b2cf" />
      <g {...outline}>
        <path d="M70 184V60H140V184Z" fill={SKY} />
        <path d="M140 184V28H226V184Z" fill={BLUE} />
        {[46, 70, 94, 118].map((y) => (
          <path key={y} d={`M152 ${y}h16v12h-16zM176 ${y}h16v12h-16zM200 ${y}h16v12h-16z`} fill={y === 70 ? YELLOW : PAPER} strokeWidth="2.5" />
        ))}
        {[78, 100, 122].map((y) => (
          <path key={y} d={`M80 ${y}h50`} fill="none" />
        ))}
        <path d="M92 142H208V158H92Z" fill={YELLOW} />
        <path d="M104 158V184M126 158V184M150 158V184M174 158V184M196 158V184" fill="none" strokeWidth="6" />
      </g>
      <Jacaranda x={44} y={188} />
      <Jacaranda x={258} y={190} size={0.86} />
    </>
  ),
  // the first program, up on a roadside billboard
  code: (
    <>
      <Ground />
      <g {...outline}>
        <path d="M84 184V130M216 184V130M84 160L216 136" fill="none" strokeWidth="7" />
        <path d="M30 24H270V140H30Z" fill={INK} />
        <path d="M30 24H270V44H30Z" fill={YELLOW} />
        <path d="M43 34h.1M57 34h.1M71 34h.1" strokeWidth="7" />
      </g>
      <g fill="none" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M72 66L50 88L72 110M112 66L134 88L112 110M99 60L85 116" stroke={YELLOW} />
        <path d="M160 68H242M160 88H222" stroke={PAPER} />
        <path d="M160 108H194" stroke={LEAF} />
        <path d="M210 108H222" stroke={YELLOW} />
      </g>
    </>
  ),
  // databases, and the lock that keeps them safe
  data: (
    <>
      <Ground />
      <g {...outline}>
        <path d="M40 52V164Q40 184 96 184Q152 184 152 164V52Z" fill={GREEN} />
        <path d="M40 90Q40 110 96 110Q152 110 152 90M40 128Q40 148 96 148Q152 148 152 128" fill="none" stroke={PAPER} />
        <ellipse cx="96" cy="52" rx="56" ry="19" fill={LEAF} />
        <path d="M134 78h.1M134 117h.1M134 155h.1" stroke={YELLOW} strokeWidth="9" />
        <path d="M152 130H184" fill="none" strokeWidth="6" strokeDasharray="1 11" />
        <path d="M202 104V82a26 26 0 0 1 52 0V104" fill="none" stroke={INK} strokeWidth="13" />
        <path d="M202 104V82a26 26 0 0 1 52 0V104" fill="none" stroke={GREY} strokeWidth="6" />
        <path d="M184 104H272V182H184Z" fill={YELLOW} />
        <circle cx="228" cy="136" r="9" fill={INK} />
        <path d="M228 138V158" fill="none" strokeWidth="7" />
      </g>
    </>
  ),
}

export function Landmark({ kind, className = '' }) {
  if (!landmarks[kind]) return null
  return (
    <svg viewBox="0 0 300 206" className={className} aria-hidden="true">
      {landmarks[kind]}
    </svg>
  )
}

const Cone = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx="3" cy="1" rx="17" ry="5" fill="#000" opacity="0.35" />
    <path d="M-15 -4H15V1H-15Z" fill="#c9480a" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    <path d="M-10 -4L-3 -34H3L10 -4Z" fill="#ff6a13" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    <path d="M-7.6 -14L-5.4 -23H5.4L7.6 -14Z" fill={PAPER} />
  </g>
)

/**
 * Obstacles. `side` is where it sits across the road: 0 is the middle, -1 the edge of the
 * oncoming lane, 1 the edge of ours. `turns` ones lie flat, so they follow the bend.
 */
export const obstacles = {
  pothole: {
    side: -0.5,
    turns: true,
    size: 'w-7 lg:w-13',
    art: (
      <>
        <path d="M22 24L13 15M62 26L70 20M64 54L72 58M26 60L22 69" fill="none" stroke="#07090a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 42Q10 28 24 24Q34 12 48 20Q64 18 68 34Q76 46 62 56Q52 68 38 62Q18 64 12 42Z" fill="#6d7476" stroke="#07090a" strokeWidth="2" />
        <path d="M20 42Q18 32 30 30Q38 20 48 27Q60 26 61 37Q66 46 56 50Q48 59 38 54Q24 56 20 42Z" fill="#050606" />
        <path d="M30 47Q40 41 52 45Q44 53 30 47Z" fill="#7fa3b8" />
      </>
    ),
  },
  cones: {
    side: -0.55,
    size: 'w-9 lg:w-17',
    art: (
      <>
        <Cone x={20} y={36} />
        <Cone x={56} y={52} />
        <Cone x={28} y={74} />
      </>
    ),
  },
  hump: {
    side: 0,
    turns: true,
    size: 'w-9 lg:w-17.5',
    art: (
      <>
        <rect x="0" y="22" width="80" height="36" rx="3" fill="#33393c" />
        <path d="M0 58L10 22H20L10 58ZM20 58L30 22H40L30 58ZM40 58L50 22H60L50 58ZM60 58L70 22H80V24L70 58Z" fill={YELLOW} />
        <path d="M0 24H80" stroke={PAPER} strokeWidth="3" opacity="0.65" />
        <path d="M0 57H80" stroke="#000" strokeWidth="4" opacity="0.5" />
      </>
    ),
  },
  detour: {
    side: -0.55,
    size: 'w-10 lg:w-19',
    art: (
      <>
        <ellipse cx="42" cy="72" rx="34" ry="5" fill="#000" opacity="0.35" />
        <path d="M18 72V34M62 72V34" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <path d="M18 71V35M62 71V35" stroke={GREY} strokeWidth="3" strokeLinecap="round" />
        <rect x="4" y="8" width="72" height="26" rx="3" fill={YELLOW} stroke={INK} strokeWidth="3" />
        <path d="M62 21H20M30 13L20 21L30 29" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="4" y="42" width="72" height="14" rx="2" fill={PAPER} stroke={INK} strokeWidth="3" />
        <path d="M12 55L20 43H30L22 55ZM34 55L42 43H52L44 55ZM56 55L64 43H74L66 55Z" fill="#d42a1f" />
      </>
    ),
  },
  stop: {
    side: -1.45,
    size: 'w-9 lg:w-17',
    art: (
      <>
        <ellipse cx="42" cy="78" rx="12" ry="3" fill="#000" opacity="0.35" />
        <path d="M40 78V44" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <path d="M40 77V44" stroke={GREY} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M30 2H50L64 16V36L50 50H30L16 36V16Z" fill="#d42a1f" stroke={INK} strokeWidth="3" />
        <path d="M31.5 6H48.5L60 17.5V34.5L48.5 46H31.5L20 34.5V17.5Z" fill="none" stroke={PAPER} strokeWidth="2.5" />
        <text x="40" y="32" textAnchor="middle" fontSize="17" fontWeight="800" fill={PAPER} fontFamily="Barlow Condensed, sans-serif">
          STOP
        </text>
      </>
    ),
  },
}

/** Small things growing or standing at the roadside. Countryside first, city later. */
export const roadside = {
  aloe: (
    <>
      <path d="M40 72Q34 50 14 40Q34 42 40 58Q38 36 26 20Q44 34 42 56Q48 38 62 30Q50 46 44 60Q56 48 72 48Q52 56 46 72Z" fill={LEAF} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M42 44V32" stroke={INK} strokeWidth="3" />
      <path d="M42 4Q50 20 46 34H38Q34 20 42 4Z" fill="#e4572e" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
    </>
  ),
  lamp: (
    <>
      <path d="M30 76V14Q30 6 40 6H54" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <path d="M46 5H68L64 14H50Z" fill={YELLOW} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M22 76H38" stroke={INK} strokeWidth="6" strokeLinecap="round" />
    </>
  ),
}

// Seen from above with its nose pointing down the page, the way the road runs.
export const CarArt = () => (
  <svg viewBox="0 0 44 80" className="block w-full drop-shadow-[0_3px_3px_rgb(0_0_0/0.5)]" aria-hidden="true">
    <path d="M3 14H9V28H3ZM35 14H41V28H35ZM3 54H9V68H3ZM35 54H41V68H35Z" fill="#000" />
    <path d="M12 3H32Q38 3 38 12V64Q38 77 29 77H15Q6 77 6 64V12Q6 3 12 3Z" fill={YELLOW} stroke={INK} strokeWidth="2.5" />
    <path d="M10 50Q22 57 34 50L32 40H12Z" fill="#2b3a44" stroke={INK} strokeWidth="1.5" />
    <path d="M12 20H32L33 12Q22 8 11 12Z" fill="#2b3a44" stroke={INK} strokeWidth="1.5" />
    <path d="M9 22L11 38V20ZM35 22L33 38V20Z" fill="#2b3a44" />
    <path d="M18 22H26V38H18Z" fill={INK} />
    <path d="M10 73h5M29 73h5" stroke={PAPER} strokeWidth="4" strokeLinecap="round" />
    <path d="M10 5h5M29 5h5" stroke="#d42a1f" strokeWidth="3" strokeLinecap="round" />
  </svg>
)
