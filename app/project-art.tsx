import type { ProjectID } from './data'
import {
  CalendarDays,
  Check,
  Heart,
  House,
  ArrowUpRight,
  Dumbbell,
  Wallet,
  CircleUserRound,
  Settings,
  Bell,
  Menu,
  GraduationCap,
  BookOpen,
  PanelsTopLeft,
} from 'lucide-react'

function Hub() {
  return (
    <g>
      <rect x="48" y="45" width="504" height="352" rx="14" fill="#f7f7f5" />
      <path d="M62 45h110v336H48V59a14 14 0 0 1 14-14" fill="#222121" />
      <g fill="#fc8149">
        <rect x="65" y="68" width="7" height="7" rx="2" />
        <rect x="74" y="68" width="7" height="7" rx="2" />
        <rect x="65" y="77" width="7" height="7" rx="2" />
        <circle cx="77.5" cy="80.5" r="3.5" />
      </g>
      <text x="87" y="80.5" fontSize="11" fontWeight="620" fill="white">
        Alfredo Hub
      </text>
      <rect x="58" y="105" width="104" height="28" rx="6" fill="#42403e" />
      {[House, Heart, Dumbbell, Wallet, CalendarDays, Settings].map(
        (Icon, i) => (
          <g
            key={i}
            transform={`translate(68 ${113 + i * 34})`}
            color={i === 0 ? '#fff' : '#c7c5c0'}
          >
            <Icon size={12} strokeWidth={1.8} />
            <text x="20" y="9" fill="currentColor" fontSize="9">
              {
                ['Home', 'Health', 'Fitness', 'Money', 'Calendar', 'Settings'][
                  i
                ]
              }
            </text>
          </g>
        ),
      )}
      <g fill="#262423">
        <text x="193" y="79" fontSize="9" fill="#777371">
          Monday, June 8
        </text>
        <text
          x="193"
          y="106"
          fontSize="22"
          fontWeight="600"
          letterSpacing="-.9"
        >
          Good morning, Alfredo
        </text>
        <Bell x="474" y="78" size={15} stroke="#555" fill="none" />
        <circle cx="512" cy="85" r="12" fill="#ffceab" />
        <text x="512" y="88" fontSize="8" fontWeight="650" textAnchor="middle">
          AZ
        </text>
        <rect
          x="193"
          y="129"
          width="201"
          height="114"
          rx="9"
          fill="#fff"
          stroke="#e8e6e4"
        />
        <text x="206" y="150" fontSize="10" fontWeight="600">
          Daily activity
        </text>
        <text x="206" y="182" fontSize="20" fontWeight="660">
          7,840
        </text>
        <text x="206" y="196" fontSize="9" fill="#86817f">
          steps today
        </text>
        <text x="206" y="225" fontSize="9" fill="#6f7273">
          Goal of 10,000 steps
        </text>
        {[32, 24, 16].map((r, i) => (
          <g key={r} fill="none" strokeWidth="6">
            <circle cx="343" cy="186" r={r} stroke="#f0eeed" />
            <circle
              cx="343"
              cy="186"
              r={r}
              stroke={['#f76f37', '#ffc15e', '#468a81'][i]}
              transform="rotate(-90 343 186)"
              strokeDasharray={`${r * (4.9 - i * 0.81)} 250`}
              strokeLinecap="round"
            />
          </g>
        ))}
        <rect
          x="405"
          y="129"
          width="125"
          height="114"
          rx="9"
          fill="#fff"
          stroke="#e8e6e4"
        />
        <text x="418" y="150" fontSize="10" fontWeight="600">
          This week
        </text>
        {[23, 34, 26, 39, 18, 48, 34].map((h, i) => (
          <g key={i}>
            <rect
              x={419 + i * 14.6}
              y={209 - h}
              width="9"
              height={h}
              rx="3"
              fill={i === 6 ? '#fc7945' : '#ffcfaa'}
            />
            <text
              x={423 + i * 14.6}
              y="226"
              fontSize="7"
              fill="#867871"
              textAnchor="middle"
            >
              {'TWTFSSM'[i]}
            </text>
          </g>
        ))}
        <rect
          x="193"
          y="255"
          width="337"
          height="119"
          rx="9"
          fill="white"
          stroke="#e8e6e4"
        />
        <text x="206" y="278" fontSize="11" fontWeight="600">
          Today’s plan
        </text>
        {['Morning walk', 'Review weekly budget', 'Strength training'].map(
          (s, i) => (
            <g key={s} transform={`translate(213 ${299 + i * 24})`}>
              <circle
                r="6"
                fill={i ? 'none' : '#418681'}
                stroke={i ? '#d7d3d1' : 'none'}
              />
              {!i && (
                <Check x="-4" y="-4" size={8} stroke="white" strokeWidth={3} />
              )}
              <text
                x="13"
                y="3"
                fontSize="9.5"
                fill={i ? '#484444' : '#878181'}
              >
                {s}
              </text>
              <text x="301" y="3" textAnchor="end" fontSize="8" fill="#827f7d">
                {['8:00 AM', '12:30 PM', '5:00 PM'][i]}
              </text>
            </g>
          ),
        )}
      </g>
    </g>
  )
}

function Memory() {
  return (
    <g>
      <defs>
        <linearGradient id="edge">
          <stop stopColor="#6151b3" />
          <stop offset=".07" stopColor="#aea0ff" />
          <stop offset=".49" stopColor="#6852d2" />
          <stop offset=".5" stopColor="#d5cbff" />
          <stop offset=".54" stopColor="#6851c4" />
          <stop offset=".94" stopColor="#49318e" />
          <stop offset="1" stopColor="#b3a2ff" />
        </linearGradient>
        <linearGradient id="surface" x2="1" y2=".75">
          <stop stopColor="#ede7ff" />
          <stop offset=".44" stopColor="#b9a6ff" />
          <stop offset=".8" stopColor="#9580ff" />
          <stop offset="1" stopColor="#c2a5ff" />
        </linearGradient>
        <linearGradient id="glass" x2="1" y2=".6">
          <stop stopColor="#9e81ff" />
          <stop offset=".34" stopColor="#5840bc" />
          <stop offset=".63" stopColor="#281a6b" />
          <stop offset="1" stopColor="#8261ff" />
        </linearGradient>
        <path
          id="plane"
          d="M-133 -8 -17 -68 Q0 -77 17 -68L133 -8Q149 0 133 8L17 68Q0 77 -17 68L-133 8Q-149 0 -133 -8Z"
        />
        <filter id="blur">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <pattern
          id="iso"
          width="96"
          height="50"
          patternUnits="userSpaceOnUse"
          x="12"
          y="5"
        >
          <path
            d="M0 25 48 0 96 25 48 50Z"
            stroke="#b6a3ff"
            strokeWidth=".6"
            opacity=".18"
            fill="none"
          />
        </pattern>
      </defs>
      <path fill="url(#iso)" d="M0 0H600V350H0Z" />
      {[
        [300, 175],
        [-300, 175],
      ].map(([x, y], j) => (
        <g key={j} transform={`translate(300 ${y}) scale(${Math.sign(x)} 1)`}>
          {[-1, 1].map((k) => (
            <g key={k} transform={`scale(1 ${k})`} fill="none">
              <path
                d="M86 38 160 77Q168 81 177 76L218 55Q226 51 234 55L329 105M47 63 132 108 132 145 220 191"
                stroke="#ccbcff"
                opacity=".55"
                strokeWidth="1.25"
              />
              <circle
                cx="219"
                cy="55"
                r="9"
                fill="#9878ff"
                filter="url(#blur)"
              />
              <circle cx="219" cy="55" r="3.7" fill="#efe9ff" />
              <circle cx="132" cy="108" r="2.6" fill="#c6a4ff" />
            </g>
          ))}
        </g>
      ))}
      <g transform="translate(300 121)">
        {[102, 51, 0].map((y) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <use
              href="#plane"
              fill="#9675ff"
              transform="translate(0 19)"
              filter="url(#blur)"
              opacity=".6"
            />
            <path
              d="M-141 0V14Q-141 19 -133 23L-17 83Q0 92 17 83L133 23Q141 19 141 14V0L0 50Z"
              fill="url(#edge)"
              stroke="#d3bcff"
            />
            <use
              href="#plane"
              fill={y ? 'url(#glass)' : 'url(#surface)'}
              stroke="#ece2ff"
              strokeWidth="1.8"
            />
            <use
              href="#plane"
              transform="scale(.92)"
              fill="none"
              stroke="#f0ecff"
              opacity=".56"
            />
          </g>
        ))}
        <g
          transform="scale(1 .59) rotate(-30)"
          stroke="#342571"
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
        >
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <path
              key={a}
              transform={`rotate(${a})`}
              d="M-6 -15 Q-32 -73 0 -60Q17 -52 13 -31L9 -15"
            />
          ))}
        </g>
      </g>
    </g>
  )
}

function Study() {
  return (
    <g color="#183d36" fill="#183d36">
      <rect x="52" y="46" width="496" height="361" rx="14" fill="#fffefa" />
      <g color="#287264">
        <GraduationCap x={74} y={63} size={23} fill="none" />
      </g>
      <text x="105" y="80" fontSize="15" fontWeight="650">
        Study Board
      </text>
      <Menu size={16} x="506" y="67" fill="none" />
      <path d="M52 100H548" stroke="#d8e2df" />
      <text x="74" y="139" fontSize="24" fontWeight="600" letterSpacing="-1">
        This week
      </text>
      <text x="524" y="137" fontSize="11" fill="#5e7871" textAnchor="end">
        October 12 – 18
      </text>
      {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((day, i) => (
        <g key={day} transform={`translate(${74 + i * 66} 158)`}>
          <rect
            width="56"
            height="60"
            fill={i === 2 ? '#165b49' : '#f0f4ef'}
            rx="9"
          />
          <g textAnchor="middle" fill={i === 2 ? '#fff' : '#365549'}>
            <text x="28" y="19" fontSize="9">
              {day}
            </text>
            <text x="28" y="42" fontSize="17" fontWeight="600">
              {12 + i}
            </text>
          </g>
        </g>
      ))}
      <text x="74" y="250" fontSize="13" fontWeight="600">
        Coming up
      </text>
      {['Database systems exam', 'Design patterns assignment'].map(
        (name, i) => (
          <g key={name} transform={`translate(74 ${262 + i * 51})`}>
            <rect width="451" height="44" rx="8" fill="none" stroke="#dee3df" />
            <BookOpen x="15" y="15" size={15} fill="none" />
            <text x="42" y="26" fontSize="12">
              {name}
            </text>
            <text x="435" y="26" fontSize="10" textAnchor="end">
              {i ? 'Fri, Oct 16' : 'Today, 2 PM'}
            </text>
          </g>
        ),
      )}
    </g>
  )
}

function Stocks() {
  const line =
    'M80 251 91 243 99 246 111 231 120 235 135 216 147 221 155 211 170 226 180 212 191 223 211 213 220 224 231 207 241 213 248 201 268 198 281 183 296 195 313 173 331 171 340 156 349 164 365 153 378 160 390 152 401 178 410 171 425 181 442 155 460 160 478 147 485 158 495 140 507 142 520 123'
  return (
    <g fill="#f9faff">
      <defs>
        <linearGradient id="chart" x2="0" y2="1">
          <stop stopColor="#5e9bff" stopOpacity=".47" />
          <stop offset="1" stopColor="#5e9bff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="52" y="46" rx="14" width="496" height="350" fill="#101a2b" />
      <PanelsTopLeft x="78" y="68" size={16} color="#99bfff" fill="none" />
      <text x="101" y="81" fontSize="14" fontWeight="600">
        Stockfolio
      </text>
      <CircleUserRound x="502" y="65" size={22} color="#c3d5ef" fill="none" />
      <text x="78" y="121" fontSize="11" fill="#b0c6de">
        Orbit Systems
      </text>
      <text x="78" y="151" fontSize="24" fontWeight="550">
        $148.16
      </text>
      <ArrowUpRight x="178" y="137" color="#75dfb9" size={13} fill="none" />
      <text x="193" y="148" fontSize="12" fill="#75dfb9">
        12.42%
      </text>
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M80 ${174 + i * 29}H520`}
          stroke="#23324b"
          strokeDasharray="4 3"
        />
      ))}
      <path d={line + 'V266H80Z'} fill="url(#chart)" />
      <path
        d={line}
        fill="none"
        stroke="#7baeff"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="520" cy="123" r="4" fill="#9fc9ff" />
      {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((m, i) => (
        <text key={m} x={80 + i * 84} y="284" fontSize="10" fill="#9aadc7">
          {m}
        </text>
      ))}
      <text x="78" y="330" fontWeight="550" fontSize="15">
        Research notes
      </text>
    </g>
  )
}

const illustrations = {
  'alfredo-hub': Hub,
  'ai-memory': Memory,
  'study-board': Study,
  stockfolio: Stocks,
}
export function ProjectArt({ id }: { id: ProjectID }) {
  const Art = illustrations[id]
  return (
    <div aria-hidden="true" className={`art ${id}`}>
      <svg viewBox="0 0 600 350" fill="none">
        <Art />
      </svg>
    </div>
  )
}
