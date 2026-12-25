import { PLACES, type Place, type Point, type Tag } from './data'

export const dist = (a: Point, b: Point) => Math.round(Math.hypot(a.x - b.x, a.y - b.y)) * 50
export const walk = (m: number) => Math.max(1, Math.round(m / 80))
export const clock = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
export const hours = (m: number) => [Math.floor(m / 60) && `${Math.floor(m / 60)} год`, m % 60 && `${m % 60} хв`].filter(Boolean).join(' ')
export const money = (n: number) => `${String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0')}\u00a0грн`
export const metres = (m: number) => (m < 1000 ? `${m} м` : `${(m / 1000).toFixed(1).replace('.', ',')} км`)
export const plural = (n: number, one: string, few: string, many: string) => {
  const d = n % 10, h = n % 100
  return `${n} ${d === 1 && h !== 11 ? one : d >= 2 && d <= 4 && (h < 12 || h > 14) ? few : many}`
}

export interface Stop { place: Place; at: number; walk: number }
export interface Route { stops: Stop[]; total: number; cost: number; cut: boolean }

function order(me: Point, places: Place[]) {
  const left = [...places], stops: Stop[] = []
  let cur: Point = me, now = 600, total = 0
  while (left.length) {
    left.sort((a, b) => dist(cur, a) - dist(cur, b))
    const place = left.shift()!, w = walk(dist(cur, place))
    now += w
    stops.push({ place, at: now, walk: w })
    now += place.minutes
    total += w + place.minutes
    cur = place
  }
  return { stops, total }
}

export function buildRoute(o: { me: Point; time: number; budget: number; interests: Tag[]; premium: boolean }): Route {
  const limit = o.premium ? 6 : 3
  const ranked = PLACES
    .map(p => ({ p, score: p.tags.filter(t => o.interests.includes(t)).length }))
    .filter(r => r.score && dist(o.me, r.p) <= 5000)
    .sort((a, b) => b.score - a.score || a.p.minutes - b.p.minutes)
  const fits = (list: Place[]) =>
    list.reduce((s, p) => s + p.cost, 0) <= o.budget && order(o.me, list).total <= o.time

  let chosen: Place[] = [], cut = false
  for (const { p } of ranked) {
    if (!fits([...chosen, p])) continue
    if (chosen.length >= limit) { cut = true; break }
    chosen = [...chosen, p]
  }
  return { ...order(o.me, chosen), cost: chosen.reduce((s, p) => s + p.cost, 0), cut }
}
