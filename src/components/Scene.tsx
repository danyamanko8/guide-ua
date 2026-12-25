import { useId, type ReactNode } from 'react'
import type { SceneName } from '../data'

const Pine = ({ x, y, s = 1, c }: { x: number; y: number; s?: number; c: string }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0-44 9-26H5L13-11H8L17 5H3v8h-6V5h-14l9-16h-5l8-15h-4z" fill={c} />
)
const Bush = ({ x, y, r, c }: { x: number; y: number; r: number; c: string }) => (
  <path d={`M${x - r * 1.5} ${y}a${r * .8} ${r * .8} 0 0 1 ${r * .7}-${r * .9}a${r} ${r} 0 0 1 ${r * 1.7}-${r * .1}a${r * .75} ${r * .75} 0 0 1 ${r * .7} ${r}z`} fill={c} />
)
const Tower = ({ x, w, top, base, roof, wall = '#EAD9B8', shade = '#CDB78D', tip = '#A6442A' }: { x: number; w: number; top: number; base: number; roof: number; wall?: string; shade?: string; tip?: string }) => (
  <g>
    <rect x={x} y={top} width={w} height={base - top} fill={wall} />
    <rect x={x + w * .62} y={top} width={w * .38} height={base - top} fill={shade} />
    <path d={`M${x - 5} ${top + 2}L${x + w / 2} ${top - roof}L${x + w + 5} ${top + 2}z`} fill={tip} />
    <path d={`M${x + w / 2} ${top - roof}L${x + w + 5} ${top + 2}H${x + w * .6}z`} fill="#000" opacity=".16" />
    <rect x={x + w * .38} y={top + 16} width={w * .18} height="13" rx={w * .09} fill="#5B4632" />
  </g>
)
const House = ({ x, y, w, h, wall, roof, windows = '#4E6470', n = 2 }: { x: number; y: number; w: number; h: number; wall: string; roof: string; windows?: string; n?: number }) => (
  <g>
    <rect x={x} y={y - h} width={w} height={h} fill={wall} />
    <path d={`M${x - 6} ${y - h}L${x + w * .16} ${y - h - w * .34}H${x + w * .84}L${x + w + 6} ${y - h}z`} fill={roof} />
    {Array.from({ length: n }, (_, i) => <rect key={i} x={x + (w / (n + 1)) * (i + 1) - 6} y={y - h + h * .28} width="12" height="15" rx="1.5" fill={windows} />)}
  </g>
)
const Flower = ({ x, y, c, s = 1 }: { x: number; y: number; c: string; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 72, 144, 216, 288].map(a => <ellipse key={a} cx="0" cy="-5" rx="3.2" ry="4.8" fill={c} transform={`rotate(${a})`} />)}
    <circle r="2.6" fill="#F4C65A" />
  </g>
)

const SCENES: Record<SceneName, { sky: [string, string]; sun?: [number, number, number, string]; art: ReactNode }> = {
  castle: {
    sky: ['#F6C58B', '#FBE8C9'], sun: [292, 74, 26, '#FFF3D6'],
    art: <>
      <path d="M0 150C60 128 120 140 190 130S330 118 400 142V260H0z" fill="#C9C48E" />
      <path d="M40 190L70 172H330L364 192L400 200V260H0V206z" fill="#B49C6B" />
      <path d="M96 128H304V184H96z" fill="#E2CFA6" /><path d="M96 128h12v-8h10v8h12v-8h10v8h12v-8h10v8h12v-8h10v8h12v-8h10v8h12v-8h10v8h12v-8h10v8h12v-8h10v8h12v-8h10v8h12v-8h8v64H96z" fill="#E2CFA6" />
      <path d="M96 166H304V184H96z" fill="#000" opacity=".07" />
      <Tower x={80} w={30} top={104} base={186} roof={42} /><Tower x={138} w={26} top={92} base={172} roof={40} wall="#E4D1A9" />
      <Tower x={184} w={36} top={78} base={186} roof={50} /><Tower x={240} w={26} top={98} base={172} roof={38} wall="#E4D1A9" /><Tower x={290} w={32} top={108} base={188} roof={44} />
      <path d="M190 186v-22a12 12 0 0 1 24 0v22z" fill="#5B4632" />
      <path d="M0 214C70 196 110 214 180 206S330 200 400 216V260H0z" fill="#6F8A55" /><path d="M0 236C90 222 200 240 400 230V260H0z" fill="#4E6E46" />
      <Bush x={52} y={222} r={13} c="#3F5E3C" /><Bush x={342} y={222} r={15} c="#3F5E3C" />
    </>,
  },
  townhall: {
    sky: ['#A9D3DF', '#E9F1E6'],
    art: <>
      <path d="M0 160C100 140 300 140 400 160V260H0z" fill="#BFCFAE" />
      <rect x="24" y="128" width="58" height="92" fill="#D9825B" /><path d="M20 128l33-24 33 24z" fill="#7E3A28" />
      <rect x="82" y="112" width="62" height="108" fill="#F1DDA8" /><path d="M78 112h70l-12-20H90z" fill="#8F4A32" />
      <rect x="256" y="118" width="60" height="102" fill="#BFD4C5" /><path d="M252 118h68l-12-20h-44z" fill="#6B4A3C" />
      <rect x="316" y="134" width="60" height="86" fill="#E9B98C" /><path d="M312 134l34-24 34 24z" fill="#7E3A28" />
      {[36, 60, 96, 122, 268, 292, 328, 352].map((x, i) => <g key={x} fill="#4B5C63"><rect x={x} y={146 + (i % 3) * 3} width="11" height="17" /><rect x={x} y={180 + (i % 3) * 3} width="11" height="17" /></g>)}
      <rect x="136" y="136" width="128" height="84" fill="#F6EBD2" /><path d="M128 136h144l-18-18H146z" fill="#A34D33" />
      {[150, 176, 214, 240].map(x => <path key={x} d={`M${x - 3} 190v-20a7.500 7.500 0 0 1 15 0v20z`} fill="#4B5C63" />)}
      <rect x="180" y="58" width="40" height="162" fill="#FBF3DF" /><rect x="206" y="58" width="14" height="162" fill="#E3D5B4" />
      <path d="M174 58h52l-8-12h-36z" fill="#A34D33" /><rect x="188" y="30" width="24" height="16" fill="#F1E3C2" /><path d="M184 30c4-14 12-14 16-28 4 14 12 14 16 28z" fill="#3F7467" />
      <circle cx="200" cy="80" r="13" fill="#fff" stroke="#8A6A45" strokeWidth="2.500" /><path d="M200 72v8l6 4" stroke="#3A2C1E" strokeWidth="2" fill="none" />
      <path d="M190 220v-22a10 10 0 0 1 20 0v22z" fill="#5B4632" />
      <path d="M0 220H400V260H0z" fill="#CDBF9F" /><path d="M0 232H400M0 246H400M40 220l-20 40M120 220l-12 40M200 220v40M280 220l12 40M360 220l20 40" stroke="#B7A783" strokeWidth="1.500" />
    </>,
  },
  canyon: {
    sky: ['#9CCBDD', '#EFF3E4'], sun: [96, 58, 20, '#FFF7DD'],
    art: <>
      <path d="M0 104C80 86 150 104 220 94S340 86 400 100V260H0z" fill="#AFC59A" />
      <path d="M0 116L84 112 124 128 150 166 158 210 120 260H0z" fill="#D9C08C" /><path d="M0 142L98 138 134 156M0 170L122 166 152 184M0 200L130 198 156 206" stroke="#B9995F" strokeWidth="4" fill="none" />
      <path d="M400 108L300 110 262 128 244 160 236 196 270 260H400z" fill="#CDB078" /><path d="M400 136L276 140 250 156M400 166L262 168 240 180M400 198L250 198" stroke="#A98A52" strokeWidth="4" fill="none" />
      <path d="M0 116L84 112 124 128 118 134 80 121H0zM400 108L300 110 262 128 268 134 304 119H400z" fill="#6E8F55" />
      <path d="M198 128C172 142 236 156 214 176S130 214 128 260H298C286 226 238 214 240 188S214 142 206 128z" fill="#4F9CB4" /><path d="M208 188C186 206 172 226 172 252M222 196C214 216 232 232 236 252" stroke="#9FD0DD" strokeWidth="3" strokeLinecap="round" fill="none" />
      <Pine x={40} y={112} s={.8} c="#3F6B48" /><Pine x={62} y={114} s={.6} c="#4C7A50" /><Pine x={346} y={108} s={.9} c="#3F6B48" /><Pine x={320} y={110} s={.6} c="#4C7A50" />
      <Bush x={106} y={250} r={14} c="#54794A" /><Bush x={308} y={252} r={16} c="#54794A" />
    </>,
  },
  oldtown: {
    sky: ['#F3B79A', '#FBE6CF'], sun: [88, 72, 24, '#FFF1DB'],
    art: <>
      <path d="M0 150C90 128 160 150 250 136S360 134 400 144V260H0z" fill="#B9B486" />
      <path d="M58 260L74 196 104 176H302L330 198 348 260z" fill="#C7AB74" /><path d="M74 204H336M66 228H342" stroke="#A58850" strokeWidth="4" />
      <House x={96} y={180} w={46} h={36} wall="#F3DFB2" roof="#A6482E" /><House x={140} y={178} w={40} h={50} wall="#D98A63" roof="#7F3826" /><House x={228} y={178} w={42} h={44} wall="#EBD3A0" roof="#A6482E" /><House x={268} y={180} w={46} h={34} wall="#C6D3C0" roof="#8D3F2A" />
      <rect x="180" y="96" width="44" height="84" fill="#F8EFDC" /><path d="M174 96L202 62 230 96z" fill="#8D3F2A" /><path d="M196 180v-24a7 7 0 0 1 14 0v24z" fill="#5B4632" /><circle cx="202" cy="118" r="7" fill="#5B4632" />
      <rect x="164" y="86" width="16" height="94" fill="#F1E2C0" /><path d="M160 86c2-14 8-16 12-30 4 14 10 16 12 30z" fill="#3F7467" />
      <rect x="224" y="86" width="16" height="94" fill="#E5D3AB" /><path d="M220 86c2-14 8-16 12-30 4 14 10 16 12 30z" fill="#356357" />
      <path d="M0 240C60 214 100 236 160 232S330 220 400 240V260H0z" fill="#5E8055" /><Bush x={96} y={238} r={13} c="#46683F" /><Bush x={316} y={236} r={14} c="#46683F" />
    </>,
  },
  cafe: {
    sky: ['#F2D9B1', '#F8EBD2'],
    art: <>
      <rect x="40" y="22" width="320" height="206" fill="#C9714A" /><path d="M40 60H360M40 206H360" stroke="#B05D39" strokeWidth="3" />
      <rect x="70" y="92" width="150" height="100" rx="4" fill="#3E2A20" /><rect x="78" y="100" width="134" height="84" fill="#FFD98F" /><path d="M145 100v84M78 142h134" stroke="#3E2A20" strokeWidth="5" />
      <rect x="248" y="92" width="76" height="136" rx="4" fill="#2F5E55" /><rect x="260" y="104" width="52" height="56" fill="#FFD98F" /><circle cx="258" cy="176" r="4" fill="#F4C65A" />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${56 + i * 36} 64h36v26a18 14 0 0 1-36 0z`} fill={i % 2 ? '#FBF1DD' : '#2F7A6D'} />)}
      <path d="M0 228H400V260H0z" fill="#B9A480" />
      <ellipse cx="156" cy="206" rx="60" ry="9" fill="#5B3B28" /><path d="M150 212h12v36h-12z" fill="#4A2F20" />
      <path d="M130 166h46v18a18 18 0 0 1-18 18h-10a18 18 0 0 1-18-18z" fill="#fff" /><path d="M176 172a10 10 0 0 1 0 18" stroke="#fff" strokeWidth="5" fill="none" /><ellipse cx="153" cy="167" rx="23" ry="4" fill="#6A4025" />
      <path d="M144 156c-6-8 6-10 0-20M160 156c-6-8 6-10 0-20" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".75" fill="none" />
    </>,
  },
  artvillage: {
    sky: ['#A7D6DA', '#F6EFD6'], sun: [310, 58, 20, '#FFF4CF'],
    art: <>
      <path d="M0 132C70 96 140 122 210 108S330 92 400 122V260H0z" fill="#A9C28C" /><path d="M0 162C90 138 170 164 260 150S360 148 400 156V260H0z" fill="#86AA6E" />
      <House x={128} y={204} w={144} h={62} wall="#FDF8EA" roof="#C98F3C" windows="#2E6F9E" n={3} />
      <path d="M128 196H272V204H128z" fill="#2E6F9E" /><rect x="190" y="164" width="20" height="40" fill="#2F7A6D" />
      <Flower x={146} y={186} c="#D2452F" /><Flower x={176} y={184} c="#E88A2A" s={.8} /><Flower x={226} y={184} c="#D2452F" s={.9} /><Flower x={254} y={186} c="#2E6F9E" />
      <House x={40} y={190} w={62} h={34} wall="#F6D9C4" roof="#9A5030" /><House x={300} y={188} w={60} h={34} wall="#D7E4E2" roof="#9A5030" />
      <path d="M0 212C100 200 260 218 400 204V260H0z" fill="#6A9459" /><path d="M176 260C184 236 194 222 196 204H208C214 226 236 240 248 260z" fill="#E7D5A7" />
      <g transform="translate(300 252)"><path d="M-22 0L-4-54M22 0L4-54M0-54V-8" stroke="#6B4630" strokeWidth="4" /><rect x="-24" y="-56" width="48" height="34" fill="#fff" stroke="#6B4630" strokeWidth="2" /><path d="M-22-24v-10l14-10 12 8 10-6 8 6v12z" fill="#4F9CB4" /></g>
      <Bush x={90} y={232} r={12} c="#4D7845" />
    </>,
  },
  painted: {
    sky: ['#F7D79A', '#FCEFD0'], sun: [84, 62, 22, '#FFF8E0'],
    art: <>
      <path d="M0 140C100 116 200 142 400 120V260H0z" fill="#C2C486" />
      <House x={96} y={212} w={208} h={86} wall="#3F86B0" roof="#D9A648" windows="#fff" n={0} />
      {[118, 256].map(x => <g key={x}><rect x={x} y="146" width="28" height="32" fill="#fff" /><rect x={x + 4} y="150" width="20" height="24" fill="#22465C" /><path d={`M${x + 14} 150v24M${x + 4} 162h20`} stroke="#fff" strokeWidth="2.500" /></g>)}
      <rect x="184" y="146" width="34" height="66" fill="#FBF4E2" /><circle cx="211" cy="182" r="2.500" fill="#A6442A" />
      <Flower x={201} y={164} c="#D2452F" s={1.200} /><Flower x={164} y={164} c="#FBF4E2" s={1.500} /><Flower x={238} y={164} c="#FBF4E2" s={1.500} /><Flower x={164} y={194} c="#F2B63C" s={1.200} /><Flower x={238} y={194} c="#F2B63C" s={1.200} /><Flower x={110} y={194} c="#D2452F" s={1.200} /><Flower x={290} y={194} c="#D2452F" s={1.200} />
      <path d="M0 210C120 204 260 216 400 206V260H0z" fill="#7C9C58" />
      {[20, 46, 72, 326, 352, 378].map((x, i) => <g key={x}><path d={`M${x} 252V${214 - (i % 3) * 8}`} stroke="#4F7340" strokeWidth="3" /><Flower x={x} y={210 - (i % 3) * 8} c="#F2B63C" s={2} /></g>)}
      <path d="M0 238H86M314 238H400" stroke="#8A6340" strokeWidth="4" />
    </>,
  },
  bakota: {
    sky: ['#F2A07A', '#FCE0BC'], sun: [212, 92, 26, '#FFF0CE'],
    art: <>
      <path d="M0 118C60 98 120 114 190 108S320 96 400 112V150H0z" fill="#B98F80" />
      <path d="M0 134H400V260H0z" fill="#5FA0AE" /><path d="M182 140h60M170 152h84M186 164h56M176 178h70" stroke="#FCE3BE" strokeWidth="4" strokeLinecap="round" opacity=".8" />
      <path d="M0 126L70 122 118 138 96 150 0 158z" fill="#8D8A5A" /><path d="M400 118L322 124 276 142 316 152 400 156z" fill="#7F8152" />
      <path d="M118 168c14-12 44-12 58 0z" fill="#75804E" /><Pine x={146} y={160} s={.4} c="#48613C" />
      <path d="M0 206L70 190 128 204 176 232 188 260H0z" fill="#CDAE76" /><path d="M0 206L70 190 128 204 122 212 70 200 0 216z" fill="#6A8049" /><path d="M0 236L140 230" stroke="#AE8D55" strokeWidth="4" />
      <path d="M40 200v-22M58 197v-20M36 184l26-3" stroke="#5B4632" strokeWidth="3.500" /><Pine x={98} y={196} s={.9} c="#3F5E3C" />
      <path d="M284 200l34 0-6 9h-22z" fill="#5B3B28" /><path d="M300 198v-30l16 26z" fill="#FFF6E3" />
      <path d="M400 236C360 224 320 240 290 260H400z" fill="#55713F" />
    </>,
  },
  monastery: {
    sky: ['#8FB9C9', '#E6EBDD'],
    art: <>
      <path d="M0 96C90 70 170 90 260 78S360 76 400 88V260H0z" fill="#8FAE82" />
      <path d="M36 260L52 116 116 86 214 76 306 92 352 124 372 260z" fill="#E3D3AF" /><path d="M306 92L352 124 372 260H300L286 160z" fill="#C9B589" />
      <path d="M48 146L290 134M44 184L296 176M42 222L300 218" stroke="#C4AE7F" strokeWidth="4" fill="none" />
      {[[92, 176], [128, 172], [222, 170], [258, 168], [110, 212], [240, 210]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x - 9} ${y}v-14a9 9 0 0 1 18 0v14z`} fill="#4A3A2C" />)}
      <path d="M152 216v-54a24 24 0 0 1 48 0v54z" fill="#FBF6EA" /><path d="M146 164a30 26 0 0 1 60 0z" fill="#3F7467" /><path d="M176 138v-24M168 121h16" stroke="#D9A648" strokeWidth="4" /><path d="M168 216v-26a8 8 0 0 1 16 0v26z" fill="#6B4630" />
      <Pine x={76} y={102} s={.7} c="#3F6B48" /><Pine x={100} y={92} s={.9} c="#335A3D" /><Pine x={282} y={86} s={.8} c="#3F6B48" /><Pine x={304} y={92} s={.6} c="#335A3D" />
      <path d="M0 230C100 212 280 222 400 226V260H0z" fill="#587E50" /><path d="M150 216h50l14 44h-78z" fill="#DCC898" /><Bush x={84} y={236} r={14} c="#416540" /><Bush x={296} y={236} r={15} c="#416540" />
    </>,
  },
  mountain: {
    sky: ['#A5CFE0', '#F3EEDB'], sun: [300, 64, 22, '#FFF7DD'],
    art: <>
      <path d="M0 150C70 112 130 140 190 120S330 104 400 134V260H0z" fill="#B2C9B4" />
      <path d="M40 226C100 190 140 96 196 72 252 90 296 188 364 226z" fill="#7FA36B" /><path d="M196 72C252 90 296 188 364 226H230C250 170 214 120 196 72z" fill="#64895A" />
      <path d="M172 88L196 72 226 90 210 100 196 92 184 102z" fill="#EADFC2" /><path d="M150 226C170 196 210 190 196 160 188 142 206 128 200 104" stroke="#EADBAF" strokeWidth="5" strokeDasharray="9 7" strokeLinecap="round" fill="none" />
      <path d="M0 204C110 180 220 222 400 194V260H0z" fill="#52794C" /><Pine x={72} y={214} s={1.200} c="#345A3C" /><Pine x={104} y={222} s={.9} c="#3F6B48" /><Pine x={306} y={212} s={1.300} c="#345A3C" /><Pine x={340} y={220} c="#3F6B48" /><Pine x={274} y={222} s={.8} c="#3F6B48" />
      <path d="M200 72V48" stroke="#5B4632" strokeWidth="3" /><path d="M200 48l22 7-22 7z" fill="#C24A2E" />
    </>,
  },
  pottery: {
    sky: ['#E9D3AE', '#F3E5C9'],
    art: <>
      <path d="M0 196H400V260H0z" fill="#8A5A3A" /><path d="M0 196H400V204H0z" fill="#A9744C" /><path d="M40 60H360V70H40z" fill="#A9744C" />
      <path d="M72 60c-8-8-8-24 2-30h20c10 6 10 22 2 30zM146 60c-4-12 0-30 6-34h12c6 4 10 22 6 34zM246 60c-10-8-10-20 0-26h28c10 6 10 18 0 26zM320 60V32h20v28z" fill="#B4541A" /><path d="M70 46h28M144 46h28M242 48h36M320 44h20" stroke="#F6E3BE" strokeWidth="4" />
      <ellipse cx="200" cy="200" rx="86" ry="14" fill="#5C3A26" /><ellipse cx="200" cy="195" rx="86" ry="13" fill="#77503A" />
      <path d="M176 104H224C216 118 250 130 250 158S230 196 218 196H182C170 196 150 186 150 158S184 118 176 104z" fill="#C9683A" /><path d="M224 104C216 118 250 130 250 158S230 196 218 196H204C224 176 226 140 208 104z" fill="#A34F28" /><ellipse cx="200" cy="104" rx="24" ry="6" fill="#6B3218" />
      <path d="M154 144C180 154 220 154 246 144M150 160C180 170 220 170 250 160" stroke="#F6E3BE" strokeWidth="4" fill="none" /><path d="M160 156l8-6 8 9 8-6 8 8 8-6 8 6 8-8 8 6 8-9 8 6" stroke="#2F5E55" strokeWidth="3" fill="none" />
      <path d="M48 196v-28c0-10 34-10 34 0v28zM316 196c-12-8-12-30 0-36h30c12 6 12 28 0 36z" fill="#2F7A6D" /><path d="M48 178h34M310 176h42" stroke="#F6E3BE" strokeWidth="4" />
    </>,
  },
  manor: {
    sky: ['#2F4B63', '#C98B6B'], sun: [308, 52, 15, '#FBEBC8'],
    art: <>
      <path d="M0 134C90 104 180 136 260 116S360 112 400 126V260H0z" fill="#3D5A57" />
      <rect x="116" y="124" width="168" height="78" fill="#8C5A38" /><path d="M116 140H284M116 156H284M116 172H284M116 188H284" stroke="#744628" strokeWidth="3" />
      <path d="M100 126L138 74H262L300 126z" fill="#4A2F24" /><rect x="236" y="62" width="16" height="30" fill="#5B3B2C" /><path d="M244 56c-8-10 8-14 0-26" stroke="#E7D7C4" strokeWidth="4" strokeLinecap="round" opacity=".5" fill="none" />
      {[132, 234].map(x => <g key={x}><rect x={x} y="142" width="34" height="32" fill="#FFD27A" /><path d={`M${x + 17} 142v32M${x} 158h34`} stroke="#4A2F24" strokeWidth="3" /></g>)}
      <rect x="184" y="140" width="32" height="62" fill="#4A2F24" /><rect x="190" y="146" width="20" height="22" fill="#FFD27A" />
      <path d="M0 202H400V260H0z" fill="#2F5568" /><path d="M0 196C120 190 280 194 400 200V212C280 206 120 208 0 214z" fill="#2B4538" />
      <path d="M140 220h22M238 220h24M144 232h14M242 232h16M194 226h14" stroke="#FFD27A" strokeWidth="4" strokeLinecap="round" opacity=".7" /><path d="M176 204h48l10 34h-68z" fill="#6E4A33" />
      <Pine x={66} y={196} s={1.500} c="#23402F" /><Pine x={336} y={196} s={1.700} c="#23402F" /><Pine x={92} y={200} c="#2B4F3A" />
    </>,
  },
  quest: {
    sky: ['#1F3F4E', '#5E95A0'], sun: [200, 48, 18, '#F4E7C5'],
    art: <>
      <path d="M0 96C80 80 140 94 200 88S330 80 400 92V120H0z" fill="#2B5561" /><path d="M0 112H400V260H0z" fill="#2F7383" /><path d="M172 118h56M160 128h80M178 138h44" stroke="#F4E7C5" strokeWidth="3.500" strokeLinecap="round" opacity=".65" />
      <g fill="#1B4C5A"><path d="M92 236v-44l28-22 28 22v44zM252 236v-40l26-20 26 20v40z" /><rect x="176" y="164" width="48" height="72" /><path d="M170 166l30-34 30 34z" /></g><path d="M200 132v-20M193 118h14" stroke="#1B4C5A" strokeWidth="5" />
      <g fill="#F4C65A" opacity=".85"><rect x="112" y="202" width="14" height="16" /><rect x="272" y="204" width="12" height="15" /><path d="M192 208v-16a8 8 0 0 1 16 0v16z" /></g>
      <path d="M0 150C60 142 100 158 160 150S300 142 400 152M0 178C80 170 130 186 210 178S330 170 400 180" stroke="#7DB9C3" strokeWidth="3" fill="none" opacity=".5" /><path d="M0 236C100 226 300 230 400 236V260H0z" fill="#123743" />
      <path d="M58 172c8-8 20-8 28 0-8 8-20 8-28 0zm0 0l-10-7v14zM322 156c7-7 17-7 24 0-7 7-17 7-24 0zm24 0l9-6v12z" fill="#A9D3D3" opacity=".8" />
    </>,
  },
}

export function Scene({ name, label }: { name: SceneName; label?: string }) {
  const id = useId()
  const { sky, sun, art } = SCENES[name]
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" style={{ display: 'block' }}
      role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient></defs>
      <rect width="400" height="260" fill={`url(#${id})`} />
      {sun && <><circle cx={sun[0]} cy={sun[1]} r={sun[2] * 1.7} fill={sun[3]} opacity=".35" /><circle cx={sun[0]} cy={sun[1]} r={sun[2]} fill={sun[3]} /></>}
      {art}
    </svg>
  )
}
