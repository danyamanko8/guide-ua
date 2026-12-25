import { memo, useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent as RPointerEvent } from 'react'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import Paper from '@mui/material/Paper'
import AddRounded from '@mui/icons-material/AddRounded'
import MyLocationRounded from '@mui/icons-material/MyLocationRounded'
import RemoveRounded from '@mui/icons-material/RemoveRounded'
import ShieldRounded from '@mui/icons-material/ShieldRounded'
import { PLACES, SHELTERS, type Point } from '../data'
import { SCENE_ICON } from './icons'

interface View { x: number; y: number; k: number }
export interface Focus { key: string; points: Point[]; keepZoom?: boolean }
interface Props {
  me: Point; focus: Focus; line?: Point[]; alertLine?: Point[]; order?: number[]
  selected?: number | null; shelters?: boolean; onPick?: (id: number) => void
  interactive?: boolean; padding?: { top: number; bottom: number; side: number }; controls?: boolean; only?: number[]
}

const BOUNDS = { x0: -170, x1: 470, y0: -170, y1: 430 }
const MAX = 7
const SMOTRYCH = 'M64-190C52-120 70-40 40-2 20 24 6 34 4 62 2 92 14 104 36 104 56 104 60 92 58 76 56 58 66 46 84 38 108 28 132 44 134 78 136 116 116 150 120 190 122 212 118 228 112 244'
const DNISTER = 'M-190 306C-120 236-60 262 0 258 60 254 80 236 124 238 176 240 200 244 236 232 276 218 292 208 312 188 338 160 372 148 410 158 440 166 470 190 500 188'
const BAKOTA = 'M232 236C252 214 276 212 288 196 296 184 306 184 318 178 336 186 338 208 322 222 300 240 262 250 232 244z'
const ROAD = 'M22 82C34 74 52 72 75 78 100 86 112 96 128 112 146 130 164 140 200 150 214 154 218 164 225 173 234 184 244 190 255 193'
const MINOR = ['M40 50C38 62 36 74 35 85M40 50C20 30-20 20-60-40', 'M75 80C80 60 84 52 90 34 104 6 150-20 210-60', 'M200 150C216 146 232 136 245 122 262 104 330 80 420 60', 'M170 185C172 172 184 160 200 150M170 185C150 200 60 196-20 190-80 186-130 150-190 160', 'M22 82C0 96-40 100-90 80']
const FIELDS: [string, string][] = [['M-150-120L-60-150-20-80-90-40z', 'field2'], ['M150-150L270-130 250-50 140-40z', 'field'], ['M290-40L400-60 440 20 330 50z', 'field2'], ['M-160 10L-60 0-40 60-150 90z', 'field'], ['M140 10L230-10 260 50 170 84z', 'field2'], ['M-130 120L-30 130-20 200-120 210z', 'field2'], ['M30 160L110 150 104 214 26 220z', 'field'], ['M20 290L150 270 170 370 40 390z', 'field2'], ['M240 280L380 250 420 350 270 380z', 'field'], ['M-150 330L-30 300-10 390-140 410z', 'field'], ['M380 90L460 80 460 140 390 134z', 'field'], ['M4 124L30 126 28 146 2 144z', 'field'], ['M66 134L104 132 106 160 68 164z', 'field2'], ['M36 128L62 130 64 156 34 152z', 'field2'], ['M136 54L170 50 172 78 142 80z', 'field'], ['M146 92L176 96 172 118 148 116z', 'field2'], ['M8 150L60 160 58 190 0 186z', 'field'], ['M-34 96L0 112-4 140-40 134z', 'field2']]
const ORCHARDS = [[8, 128, 5, 4], [28, 132, 6, 5], [74, 140, 5, 6], [142, 62, 6, 4], [150, 98, 4, 5], [186, 128, 6, 3], [214, 190, 5, 3], [262, 146, 4, 5]].flatMap(([x, y, c, r]) => Array.from({ length: c * r }, (_, i) => ({ x: x + (i % c) * 3.4 + (Math.floor(i / c) % 2) * 1.2, y: y + Math.floor(i / c) * 3.2 })))
const WOODS = ['M-70-30c30-26 70-10 66 16s-50 40-76 26-16-24 10-42z', 'M236 78c24-22 66-18 72 8s-16 40-44 42-54-26-28-50z', 'M130 206c20-14 50-10 52 6s-30 20-48 16-18-14-4-22z', 'M-60 214c26-16 60-6 58 14s-40 22-62 14-16-20 4-28z', 'M330 260c30-20 70 0 60 26s-60 24-76 6-4-22 16-32z', 'M180 300c26-14 52 2 46 20s-44 20-58 6-6-18 12-26z', 'M300 110c18-10 40 2 36 18s-34 18-44 6-6-18 8-24z']
const CONTOURS = ['M206 118c4-24 34-34 56-24s28 34 10 46-70 8-66-22z', 'M218 118c4-16 24-22 40-16s18 24 6 32-50 6-46-16z', 'M230 118c2-9 14-12 23-9s10 14 3 18-28 4-26-9z', 'M-120-90c60-30 120 10 180-10s100-50 180-30', 'M-150 150c50-24 90 10 130 0s50-26 80-10', 'M330 10c30 20 60 10 100 30M320 24c30 20 60 10 100 30']
const seeded = (n: number) => { const v = Math.sin(n * 127.1) * 43758.5; return v - Math.floor(v) }
const cluster = (cx: number, cy: number, rx: number, ry: number, n: number, seed: number) => Array.from({ length: n }, (_, i) => {
  const a = seeded(seed + i) * Math.PI * 2, r = Math.sqrt(seeded(seed + i + 50))
  return { x: cx + Math.cos(a) * r * rx, y: cy + Math.sin(a) * r * ry, w: 1.6 + seeded(seed + i + 90) * 2.4, h: 1.4 + seeded(seed + i + 130) * 1.8, a: Math.round(seeded(seed + i + 170) * 50 - 25) }
})
const HOUSES = [...cluster(32, 70, 20, 27, 60, 1), ...cluster(112, 66, 14, 26, 42, 300), ...cluster(86, 112, 18, 9, 22, 500), ...cluster(200, 156, 15, 7, 20, 700), ...cluster(226, 168, 9, 6, 12, 900), ...cluster(172, 178, 8, 6, 9, 1100)]

const Terrain = memo(() => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect x={-400} y={-400} width={1200} height={1200} fill="var(--land)" />
    {FIELDS.map(([d, c]) => <path key={d} d={d} fill={`var(--${c})`} />)}
    {CONTOURS.map(d => <path key={d} d={d} stroke="var(--contour)" strokeWidth=".9" />)}
    {WOODS.map(d => <path key={d} d={d} fill="var(--wood)" />)}
    {ORCHARDS.map((t, i) => <circle key={i} cx={t.x} cy={t.y} r="1.05" fill="var(--tree)" />)}
    <path d={SMOTRYCH} stroke="var(--cliff-line)" strokeWidth="12.200" /><path d={SMOTRYCH} stroke="var(--cliff)" strokeWidth="11" />
    <path d={DNISTER} stroke="var(--cliff-line)" strokeWidth="31" /><path d={BAKOTA} stroke="var(--cliff-line)" strokeWidth="11" />
    <path d={DNISTER} stroke="var(--cliff)" strokeWidth="29" /><path d={BAKOTA} stroke="var(--cliff)" strokeWidth="9" />
    <path d={SMOTRYCH} stroke="var(--water)" strokeWidth="4.500" /><path d={DNISTER} stroke="var(--water)" strokeWidth="19" /><path d={BAKOTA} fill="var(--water)" />
    <path d="M262 232C284 226 300 214 314 198" stroke="var(--water-deep)" strokeWidth="1.200" /><path d="M20 256C60 252 90 238 130 240" stroke="var(--water-deep)" strokeWidth="1.200" />
    {MINOR.map(d => <g key={d}><path d={d} stroke="var(--road-case)" strokeWidth="3" /><path d={d} stroke="var(--road)" strokeWidth="2" /></g>)}
    <path d={ROAD} stroke="var(--road-case)" strokeWidth="5" /><path d={ROAD} stroke="var(--road)" strokeWidth="3.600" />
    {HOUSES.map((h, i) => <rect key={i} x={-h.w / 2} y={-h.h / 2} width={h.w} height={h.h} rx=".3" fill="var(--house)" transform={`translate(${h.x} ${h.y}) rotate(${h.a})`} />)}
  </g>
))

const LABELS: { text: string; x: number; y: number; min: number; max: number; water?: boolean; rotate?: number }[] = [
  { text: 'Кам’янець-Подільський', x: 62, y: 17, min: 0, max: 2.6 },
  { text: 'Гораївка — Бакота', x: 222, y: 98, min: 0, max: 2.6 },
  { text: 'Смотрич', x: 126, y: 134, min: 2.6, max: 9, water: true, rotate: 84 },
  { text: 'Дністер', x: 62, y: 250, min: 0, max: 9, water: true, rotate: -8 },
  { text: 'Бакотська затока', x: 292, y: 219, min: 1.8, max: 9, water: true, rotate: -30 },
]

const path = (pts: Point[]) => pts.map((p, i) => {
  if (!i) return `M${p.x} ${p.y}`
  const a = pts[i - 1], bend = i % 2 ? .12 : -.12
  return `Q${(a.x + p.x) / 2 - (p.y - a.y) * bend} ${(a.y + p.y) / 2 + (p.x - a.x) * bend} ${p.x} ${p.y}`
}).join('')

export function MapView({ me, focus, line, alertLine, order = [], selected, shelters, onPick, interactive = false, padding = { top: 40, bottom: 30, side: 34 }, controls = true, only }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<{ w: number; h: number } | null>(null)
  const [view, setView] = useState<View>({ x: 70, y: 80, k: 3 })
  const [glide, setGlide] = useState(false)
  const fingers = useRef(new Map<number, Point>())
  const moved = useRef(false)

  const clamp = useCallback((v: View): View => {
    if (!size) return v
    const k = Math.min(MAX, Math.max(size.w / (BOUNDS.x1 - BOUNDS.x0), size.h / (BOUNDS.y1 - BOUNDS.y0), v.k))
    const hw = size.w / 2 / k, hh = size.h / 2 / k
    return { k, x: Math.min(BOUNDS.x1 - hw, Math.max(BOUNDS.x0 + hw, v.x)), y: Math.min(BOUNDS.y1 - hh, Math.max(BOUNDS.y0 + hh, v.y)) }
  }, [size])

  useLayoutEffect(() => {
    const el = box.current!
    const measure = () => setSize({ w: el.clientWidth, h: el.clientHeight })
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const ready = useRef(false)
  useLayoutEffect(() => {
    if (!size) return
    const xs = focus.points.map(p => p.x), ys = focus.points.map(p => p.y)
    const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
    setGlide(ready.current)
    ready.current = true
    setView(v => {
      const fit = Math.min((size.w - padding.side * 2) / Math.max(x1 - x0, 1), (size.h - padding.top - padding.bottom) / Math.max(y1 - y0, 1), 5)
      const k = focus.keepZoom ? Math.max(v.k, 2.4) : fit
      return clamp({ k, x: (x0 + x1) / 2, y: (y0 + y1) / 2 + (padding.bottom - padding.top) / 2 / k })
    })
    // Refits only when the subject or the size changes, so a user's own panning is kept.
  }, [focus.key, size])

  const zoom = useCallback((f: number, at?: Point) => setView(v => {
    if (!size) return v
    const next = clamp({ ...v, k: v.k * f })
    if (!at) return next
    const dx = at.x - size.w / 2, dy = at.y - size.h / 2
    return clamp({ k: next.k, x: v.x + dx / v.k - dx / next.k, y: v.y + dy / v.k - dy / next.k })
  }), [clamp, size])

  useEffect(() => {
    const el = box.current!
    if (!interactive) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const r = el.getBoundingClientRect(), s = r.width / el.clientWidth
      setGlide(false)
      zoom(Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0022)), { x: (e.clientX - r.left) / s, y: (e.clientY - r.top) / s })
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [interactive, zoom])

  const down = (e: RPointerEvent) => {
    if (!interactive) return
    fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    moved.current = false
  }
  const move = (e: RPointerEvent) => {
    const prev = fingers.current.get(e.pointerId)
    if (!prev) return
    const dx = e.clientX - prev.x, dy = e.clientY - prev.y
    if (!moved.current && Math.hypot(dx, dy) < 4) return
    if (!moved.current) { moved.current = true; box.current!.setPointerCapture(e.pointerId) }
    setGlide(false)
    const other = [...fingers.current.entries()].find(([id]) => id !== e.pointerId)?.[1]
    fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (other) {
      const f = Math.hypot(e.clientX - other.x, e.clientY - other.y) / Math.max(1, Math.hypot(prev.x - other.x, prev.y - other.y))
      const r = box.current!.getBoundingClientRect()
      zoom(f, { x: (e.clientX + other.x) / 2 - r.left, y: (e.clientY + other.y) / 2 - r.top })
    } else setView(v => clamp({ ...v, x: v.x - dx / v.k, y: v.y - dy / v.k }))
  }
  const up = (e: RPointerEvent) => { fingers.current.delete(e.pointerId) }

  const w = size?.w ?? 0, h = size?.h ?? 0
  const sx = (p: Point) => (p.x - view.x) * view.k + w / 2
  const sy = (p: Point) => (p.y - view.y) * view.k + h / 2
  const ease = glide ? 'transform .55s cubic-bezier(.3,.7,.2,1)' : 'none'
  const at = (p: Point) => ({ position: 'absolute' as const, left: 0, top: 0, transform: `translate(${sx(p)}px, ${sy(p)}px)`, transition: ease })
  const inside = (l: { x: number; y: number }) => sx(l) > 84 && sx(l) < w - 84 && sy(l) > 16 && sy(l) < h - 16

  return (
    <Box ref={box} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
      sx={{ position: 'absolute', inset: 0, overflow: 'hidden', bgcolor: 'var(--land)', userSelect: 'none', touchAction: interactive ? 'none' : 'auto', cursor: interactive ? 'grab' : 'default', '&:active': { cursor: interactive ? 'grabbing' : 'default' } }}>
      {size && <>
        <svg width={w} height={h} style={{ position: 'absolute', inset: 0 }} aria-hidden>
          <g style={{ transform: `translate(${w / 2 - view.x * view.k}px, ${h / 2 - view.y * view.k}px) scale(${view.k})`, transition: ease, transformOrigin: '0 0' }}>
            <Terrain />
            {line && line.length > 1 && <Box component="g" key={path(line)} sx={{ color: 'primary.main' }}>
              <path d={path(line)} fill="none" stroke="var(--road)" strokeWidth={8 / view.k} strokeLinecap="round" strokeLinejoin="round" />
              <path d={path(line)} pathLength={1} strokeDasharray="1" fill="none" stroke="currentColor" strokeWidth={4.5 / view.k} strokeLinecap="round" strokeLinejoin="round" style={{ animation: 'draw 1.1s ease-out both' }} />
            </Box>}
            {alertLine && <Box component="g" sx={{ color: 'error.main' }}>
              <path d={path(alertLine)} fill="none" stroke="var(--road)" strokeWidth={8 / view.k} strokeLinecap="round" />
              <path d={path(alertLine)} fill="none" stroke="currentColor" strokeWidth={4.5 / view.k} strokeDasharray={`${.1 / view.k} ${8 / view.k}`} strokeLinecap="round" />
            </Box>}
          </g>
        </svg>
        {LABELS.filter(l => view.k >= l.min && view.k < l.max && (interactive || inside(l))).map(l => (
          <Box key={l.text} aria-hidden sx={{ pointerEvents: 'none' }} style={at(l)}>
            <Box sx={{ transform: `translate(-50%,-50%) rotate(${l.rotate ?? 0}deg)`, width: 'max-content', fontSize: l.water ? 11 : 13, fontWeight: l.water ? 500 : 650, fontStyle: l.water ? 'italic' : 'normal', color: l.water ? 'primary.main' : 'text.primary', textShadow: l.water ? 'none' : '0 0 3px var(--land), 0 0 3px var(--land), 0 0 5px var(--land)' }}>{l.text}</Box>
          </Box>
        ))}
        {shelters && SHELTERS.map(s => (
          <Box key={s.name} style={at(s)} role="img" aria-label={`Укриття: ${s.name}`}>
            <Box sx={{ transform: 'translate(-50%,-50%)', width: 30, height: 30, borderRadius: '9px', bgcolor: 'error.main', color: 'error.contrastText', display: 'grid', placeItems: 'center', border: '2px solid', borderColor: 'background.paper', boxShadow: 2 }}><ShieldRounded sx={{ fontSize: 17 }} /></Box>
          </Box>
        ))}
        <Box style={at(me)} role="img" aria-label="Ви тут" sx={{ pointerEvents: 'none' }}>
          <Box sx={{ position: 'absolute', width: 18, height: 18, m: '-9px', borderRadius: '50%', bgcolor: '#1F6FEB', animation: 'pulse 2.4s ease-out infinite' }} />
          <Box sx={{ position: 'absolute', width: 18, height: 18, m: '-9px', borderRadius: '50%', bgcolor: '#1F6FEB', border: '3px solid #fff', boxShadow: 2 }} />
        </Box>
        {PLACES.filter(p => !only || only.includes(p.id)).map(p => {
          const n = order.indexOf(p.id), on = selected === p.id, Icon = SCENE_ICON[p.scene]!
          const dim = view.k < 1.7 && !on && n < 0
          const d = on ? 44 : dim ? 22 : n >= 0 ? 32 : 34
          return (
            <Box key={p.id} style={{ ...at(p), zIndex: on ? 3 : n >= 0 ? 2 : 1 }}>
              <Box component="button" type="button" aria-label={p.name} aria-pressed={on} disabled={!onPick}
                onClick={() => { if (!moved.current) onPick?.(p.id) }}
                sx={{
                  all: 'unset', boxSizing: 'border-box', position: 'absolute', transform: 'translate(-50%,-50%)', width: d, height: d, borderRadius: '50%', display: 'grid', placeItems: 'center', cursor: onPick ? 'pointer' : 'inherit',
                  bgcolor: on || n >= 0 ? 'primary.main' : 'background.paper', color: on || n >= 0 ? 'primary.contrastText' : p.partner ? 'secondary.main' : 'primary.main',
                  border: '2px solid', borderColor: on || n >= 0 ? 'background.paper' : p.partner ? 'secondary.main' : 'primary.main', boxShadow: on ? 6 : 2, transition: 'width .2s, height .2s, background-color .2s',
                  '&:focus-visible': { outline: '3px solid', outlineColor: 'primary.main', outlineOffset: 2 },
                }}>
                {n >= 0 ? <Box component="span" sx={{ fontWeight: 700, fontSize: 14 }}>{n + 1}</Box> : <Icon sx={{ fontSize: on ? 24 : dim ? 12 : 18 }} />}
              </Box>
              {(on || n >= 0) && <Box aria-hidden sx={{ position: 'absolute', top: d / 2 + 3, transform: 'translateX(-50%)', whiteSpace: 'nowrap', fontSize: 12, fontWeight: 650, color: 'text.primary', pointerEvents: 'none', textShadow: '0 0 3px var(--land), 0 0 3px var(--land), 0 0 3px var(--land), 0 0 5px var(--land)' }}>{p.short}</Box>}
            </Box>
          )
        })}
        {interactive && controls && <Paper elevation={2} sx={{ position: 'absolute', right: 12, bottom: 78, borderRadius: '14px', display: 'flex', flexDirection: 'column', overflow: 'hidden', zIndex: 4, cursor: 'default' }} onPointerDown={e => e.stopPropagation()}>
          <IconButton size="small" aria-label="Наблизити" sx={{ borderRadius: 0, p: 1 }} onClick={() => { setGlide(true); zoom(1.5) }}><AddRounded fontSize="small" /></IconButton>
          <IconButton size="small" aria-label="Віддалити" sx={{ borderRadius: 0, p: 1 }} onClick={() => { setGlide(true); zoom(1 / 1.5) }}><RemoveRounded fontSize="small" /></IconButton>
          <IconButton size="small" aria-label="Моє місце" color="primary" sx={{ borderRadius: 0, p: 1 }} onClick={() => { setGlide(true); setView(v => { const k = Math.max(v.k, 3); return clamp({ k, x: me.x, y: me.y + (padding.bottom - padding.top) / 2 / k }) }) }}><MyLocationRounded fontSize="small" /></IconButton>
        </Paper>}
      </>}
    </Box>
  )
}
